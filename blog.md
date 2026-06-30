# 微信公众号排版工具的设计与实现

## 从 Markdown 到完美排布的工程实践

微信公众号的编辑器是出了名的难用。它的富文本编辑器功能简陋，不支持 Markdown，代码块格式混乱，数学公式更是无从谈起。更棘手的是，微信公众平台的「读者端」有着自己的一套 CSS 渲染规则——你无法直接引入外部样式表，所有样式必须以内联方式注入到每个 HTML 元素上。

这意味着常见的「写 Markdown → 用 marked.js 转 HTML → 引入一个 CSS 主题文件」的链路在微信公众号这里彻底失效。我们需要一种截然不同的方案。

这篇文章将从工程角度拆解：**一个纯前端的微信公众号排版工具**是如何设计的，以及它解决了哪些具体问题。全文涉及的代码均出自同一个项目——一个仅 900 多行、零依赖的单页 HTML 应用。

---

## 一、微信公众号排版的特殊约束

在动手写代码之前，我们先要理解微信公众平台的排版限制。这关系到整个工具的设计走向。

### 1.1 内联样式是唯一路径

微信公众号的后台编辑器在保存文章时，会**剥离绝大多数 class 和外部样式**。你精心编写的 CSS 类选择器在粘贴过去之后将完全失效。

解决方案只有一个：**每个 HTML 元素都必须携带完整的 `style` 属性**。例如，一个段落不是 `<p class="body-text">`，而是：

```html
<p style="font-size:16px;line-height:26px;color:black;...">
```

这意味着我们的工具在生成 HTML 时，不能像普通网页那样用 `<link rel="stylesheet">` 或 `<style>` 块来控制样式，而是要在渲染阶段就把所有样式拍平到每个元素的内联属性中。

### 1.2 不支持 `<style>` 和 `<link>`

即使你在微信编辑器中插入 `<style>` 标签，它也会被过滤掉。这就排除了「生成带 class 的干净 HTML + 附加样式块」的常见方案。类似 marked.js + highlight.js 的组合在这种场景下几乎无法直接使用——因为 highlight.js 生成的代码块依赖于外部 CSS 来控制颜色。

### 1.3 微信客户端的 WebView 兼容性

微信内置浏览器基于 Chromium 内核，但其版本往往落后于最新稳定版。这意味着我们不能依赖较新的 CSS 特性（如 `:has()` 选择器、`subgrid`、`container queries` 等），必须使用经过验证的兼容写法。

### 1.4 数学公式的支持缺失

微信公众号编辑器完全不支持 LaTeX 数学公式。要在文章中展示公式，必须依赖第三方渲染引擎（如 MathJax）在编辑阶段将 TeX 代码预渲染为 SVG，然后将 SVG 作为 HTML 的一部分嵌入。

---

## 二、整体架构设计

基于以上约束，我们的工具采用了这样的架构：

```
┌─────────────────────────────────────────────────────┐
│                  index.html (单一文件)                │
│  ┌──────────────────────────────────────────────┐   │
│  │  左侧: Markdown 输入 (textarea)               │   │
│  └──────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────┐   │
│  │  右侧: 实时预览 / HTML 源码 (切换 Tab)         │   │
│  └──────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────┐   │
│  │  顶部: 样式选择器 | 自定义按钮 | 复制排版     │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

全部逻辑位于一个 HTML 文件中，零外部依赖（MathJax 除外，它从 CDN 加载）。这不是为了炫技，而是为了**最大化的可移植性**——你可以把这个文件丢到任何静态服务器、本地文件系统、甚至 U 盘里直接打开使用。

数据流是单向的：

```
用户输入 Markdown
    ↓（防抖 350ms）
自定义 Markdown 解析器 → 生成带占位符的 HTML
    ↓
MathJax 将占位符替换为 SVG 公式
    ↓
包裹外层容器样式 → 写入预览区
    ↓（用户点击复制）
Clipboard API（4 层 fallback）→ 系统剪贴板
```

---

## 三、自定义 Markdown 解析器

为什么不直接使用 marked.js 或 markdown-it？原因在于我们需要**对输出 HTML 的完全控制权**。每一个标签都必须携带内联样式，而现有的 Markdown 解析器通常将样式与内容分离。

### 3.1 解析策略：正则 + 逐行扫描

解析器采用两阶段设计：

**第一阶段：前置处理——提取数学公式**

```javascript
var processed = md
  .replace(/\$\$([\s\S]*?)\$\$/g, function(_, t){
    var idx = mathBlockArr.length;
    mathBlockArr.push(t.trim());
    return 'MATH_BLOCK_' + idx + '_END';
  })
  .replace(/\$([^\n$]*?)\$/g, function(_, t){
    var idx = mathInlineArr.length;
    mathInlineArr.push(t.trim());
    return 'MATH_INLINE_' + idx + '_END';
  });
```

在解析任何 Markdown 语法之前，先用正则将 `$$...$$` 和 `$...$` 替换为唯一标记。这样做的好处是双重的：解析器不需要理解数学语法（避免了与 `**`、`_` 等的冲突），并且后期可以独立控制公式的渲染时机。

**第二阶段：逐行扫描——块级元素识别**

解析器按行遍历，每行通过正则匹配判断类型：

```javascript
while (i < lines.length){
  // 标题
  var hm = line.match(/^(#{1,6})\s+(.+)$/);
  // 围栏代码块
  var fm = line.match(/^```(\w*)$/);
  // 引用
  if (line[0] === '>') ...
  // 无序列表
  var um = line.match(/^[-*+]\s+(.+)$/);
  // 有序列表
  var om = line.match(/^\d+\.\s+(.+)$/);
  // 段落（兜底）
  ...
}
```

每个块级元素被识别后，其内部文本会被送入**行内解析器**进一步处理。

### 3.2 行内解析器：四层嵌套

行内语法解析是 Markdown 中最容易出 bug 的部分，因为标记可以嵌套（如 `**加粗中的*斜体***`）。我们实现了四个处理层级：

```
processInline()    ← 入口：处理 ***、**、*、`、数学
  processBoldInner()  ← **bold** 内部：支持 *italic* 和 `code`
    processItalicInner() ← *italic* 内部：支持 `code`
      processLeaf()  ← ***bold italic*** 内部：仅支持 `code`
```

每一层只处理当前上下文中允许的语法，不匹配的标记直接被转义输出。这种层级结构虽然看起来有些冗余，但它精确地控制了嵌套规则——比如在 `**bold**` 内部，`***` 不会被错误地当作粗斜体解析。

值得注意的是，我们的解析器**不**使用递归下降或状态机，而是采用简单的 `while` 循环 + `substr` 匹配。这种实现方式在 ES5 环境下（没有箭头函数、没有 `let/const`）保持了最佳的可读性和可维护性。

### 3.3 样式与内容绑定

每个生成 HTML 的函数都接收一个 `sk`（style key）参数，从 `STYLES[sk]` 中读取对应的 CSS 字符串：

```javascript
function pHtml(text, sk){
  return '<p data-tool="markdown.com.cn编辑器" style="'+getStyle(sk,'p')+'">'+text+'</p>';
}
```

这样，样式和内容在输出时就已经绑定在一起——生成的 HTML 不需要任何外部 CSS 文件就能独立呈现。

---

## 四、样式系统与 8 种主题

### 4.1 数据结构

样式的核心是一个 `STYLES` 对象，每种主题包含约 15 个样式键：

```javascript
var STYLES = {
  style1: {
    container: 'font-size:16px;color:black;line-height:1.6;...',
    p:         'font-size:16px;line-height:26px;color:black;...',
    strong:    'font-weight:bold;color:black',
    em:        'font-style:italic;color:black',
    codespan:  'font-size:14px;color:#1e6bb8;background-color:rgba(...);...',
    codePre:   'margin-top:10px;margin-bottom:10px',
    code:      'overflow-x:auto;padding:16px;color:#333;background:#f8f8f8;...',
    ul:        'margin-top:8px;margin-bottom:8px;padding-left:25px;...',
    ol:        'margin-top:8px;margin-bottom:8px;padding-left:25px;...',
    liSection: 'margin-top:5px;margin-bottom:5px;line-height:26px;...',
    blockquote: 'border-left:3px solid rgba(0,0,0,0.4);...',
    blockquoteP: 'font-size:16px;color:black;line-height:26px;...',
    headings: { h1: '...', h2: '...', h3: '...', h4: '...', h5: '...', h6: '...' },
    suffixHidden: { h1: false, h2: false, h3: true, ... }
  },
  // ... style2 ~ style8
};
```

每个键对应一个完整的 CSS 声明字符串。选择用字符串而非对象（如 `{ fontSize: '16px', color: 'black' }`）的直接原因是：**CSS 属性繁多，很多属性（如 `display: -webkit-box`、`-webkit-overflow-scrolling: touch`）无法简单地映射为对象键值对**。

### 4.2 8 种主题的设计思路

| 主题 | 特色 | 适用场景 |
|------|------|---------|
| 默认经典 | 衬线字体，正式排版 | 一般文章 |
| GitHub 风格 | 类 GitHub README 样式 | 技术文章 |
| 红色强调 | 红色强调色，#fff9f9 背景 | 节日/促销内容 |
| 科技蓝 | 蓝色主调，清爽 | 科技/互联网 |
| 极客黑 | 深色背景，霓虹绿强调 | 编程/极客 |
| 东方红 | 仿宋字体，古风 | 文化/历史 |
| 思考者 | Georgia 衬线，宽松排版 | 深度阅读 |
| 极简白 | 大间距，无装饰 | 极简/设计 |

### 4.3 标题的特殊处理

微信排版中，标题是最重要的视觉元素。我们发现不同主题对标题的处理差异极大——有些需要底部分割线，有些需要背景色块，有些需要居中。为了支持这些差异，标题的生成逻辑比其他元素复杂得多：

```javascript
function headingHtml(level, text, sk){
  var s = STYLES[sk];
  var hs = getStyle(sk, 'headings', 'h' + level);
  var hid = 'h' + level;
  var contentExtra = '';
  var suffixExtra = '';
  if ((sk === 'style3' || sk === 'style6') && level === 2){
    contentExtra = ' style="' + s.h2ContentStyle + '"';
    suffixExtra = s.h2SuffixExtra;
  }
  // ...
  return '<h' + level + ' style="' + hs + '">'
    + '<span class="prefix"' + prefixSty + '></span>'
    + '<span class="content"' + contentExtra + contentSty + '>' + text + '</span>'
    + '<span class="suffix"' + sufSty + '></span>'
    + suffixExtra + '</h' + level + '>';
}
```

每个标题被拆分为 `prefix`、`content`、`suffix` 三个 `<span>`，配合 `h2ContentStyle` 和 `h2SuffixExtra` 实现特殊装饰（如样式3的红色标签 + 三角形尾巴）：

```
┌──────────────────────┐
│  ██████ 标题文本  ▶   │
│  ─────────────────    │
└──────────────────────┘
  content (红色背景)  suffixExtra (三角形)
```

`suffixHidden` 键控制哪些级别的标题不显示后缀 span（通常 h3 及以上隐藏），这是为了减少无意义的空标签。

---

## 五、数学公式渲染

### 5.1 为什么选择 MathJax 3

MathJax 3 相比 2.x 版本有巨大的性能提升，它使用 TypeScript 重写了整个渲染流水线，支持 `input/tex` + `output/svg` 的组合。我们选择 SVG 输出而非 HTML-CSS 输出，原因有二：

1. **SVG 的跨平台兼容性更好**——在微信 WebView 中表现一致
2. **SVG 可以直接嵌入 HTML 字符串**——不需要额外的样式或字体文件

### 5.2 SVG 规范化

MathJax 输出的 SVG 包含一些需要调整的属性：

```javascript
function normalizeMathSvg(svgEl, isBlock){
  // 将 viewBox 改为 viewbox（微信 WebView 兼容性）
  // 将 width/height 转为内联样式
  // 块级公式添加 max-width: 300% 防止在小屏幕溢出
  // 移除 xmlns:xlink（已废弃的属性）
}
```

特别值得注意的是块级公式的处理。MathJax 输出的块级公式默认是固定的像素宽度，在大屏上可能太小，在小屏上可能溢出。我们添加了 `max-width: 300% ！important` 和 `-webkit-overflow-scrolling: touch` 来确保公式在微信内的可滚动性。

### 5.3 异步渲染容错

MathJax 的初始化是异步的。我们的工具处理了这种情况：

```javascript
if (!mathjaxReady){
  pendingRender = finish;
  preview.innerHTML = '<div style="...">MathJax 加载中…</div>';
} else {
  finish();
}
```

当 MathJax 尚未就绪时，渲染函数会保存一个 `pendingRender` 回调，在 MathJax 完成初始化后自动执行。这避免了竞态条件。

---

## 六、剪贴板复制技术

将排版后的 HTML 复制到剪贴板是这个工具中最具挑战性的部分。浏览器的 Clipboard API 支离破碎，我们需要支持 4 层 fallback 来覆盖尽可能多的场景。

### 6.1 为什么需要 `text/html` 格式

简单调用 `navigator.clipboard.writeText()` 只能复制纯文本。但当用户粘贴到微信公众号编辑器时，纯文本会丢失所有样式。我们需要复制 `text/html` 格式，这样微信编辑器才能识别并保留格式。

### 6.2 四层 fallback 策略

```
Method 1: ClipboardItem API
  → navigator.clipboard.write([new ClipboardItem({...})])
  → 支持: Chrome 86+, Safari 13.1+, Edge 86+
  → 失败时降级到 Method 2

Method 2: 拦截 copy 事件
  → 监听 copy 事件，手动设置 clipboardData
  → document.execCommand('copy')
  → 支持: 大多数现代浏览器
  → 失败时降级到 Method 3

Method 3: Range 选择 + execCommand
  → 创建一个 div，将 HTML 放入，用 Range 选中
  → document.execCommand('copy')
  → 支持: 几乎所有浏览器（但可能丢失 text/html）

Method 4: 纯文本 textarea（万不得已）
  → 创建 textarea，写入纯文本
  → select() + execCommand('copy')
  → 至少保证纯文本能复制
```

### 6.3 复制内容的包装

我们不只是复制预览区的 HTML，而是将其包装为完整的 HTML 文档：

```javascript
var fullDoc = '<html><body>' + html + '</body></html>';
```

这是因为某些应用（包括微信）在接收到 `text/html` 格式时，会期望它是一个完整的文档。缺失 `<html>` 标签可能导致部分编辑器忽略样式。

---

## 七、样式自定义系统

### 7.1 设计挑战

用户选择了一个预设主题后，往往想微调几个参数：正文颜色深一点、标题字号大一点、引用边框换个颜色。

最简单的做法是允许用户直接编辑 CSS 字符串——但这要求用户具备 CSS 知识。我们选择了另一种方案：**暴露关键属性作为控件，在渲染时与预设样式合并**。

### 7.2 合并策略

每个可自定义的元素都有一个对应的覆盖对象。渲染时，预设样式（来自 `STYLES[sk]`）与用户覆盖值（来自 `customOverrides`）合并：

```javascript
function getStyle(sk, ek, sk2){
  var base = sk2 ? STYLES[sk][ek][sk2] : STYLES[sk][ek];
  var over = sk2 ? (customOverrides[ek] && customOverrides[ek][sk2]) : customOverrides[ek];
  return mergeStyle(base, over);
}

function mergeStyle(base, over){
  if (!over) return base;
  var parts = [];
  for (var k in over){
    if (over[k]){
      parts.push(CSS_PROP_MAP[k] + ':' + over[k]);
    }
  }
  return parts.length ? base + ';' + parts.join(';') : base;
}
```

这种做法保证了：

- **非侵入性**：用户未修改的属性完全使用预设值
- **可叠加**：可以同时修改正文颜色和标题字号，互不干扰
- **可逆性**：一键重置即可清除所有覆盖

### 7.3 字段配置系统

自定义面板的 UI 由声明式配置驱动：

```javascript
var CUSTOM_SECTIONS = [
  { key: 'container', label: '全局设置', fields: [
    { key: 'fontSize', label: '字号', type: 'number', min: 12, max: 30, step: 1, unit: 'px' },
    { key: 'color', label: '文字颜色', type: 'color' },
    ...
  ]},
  { key: 'headings', label: '标题', nested: [
    { sub: 'h1', label: 'H1', fields: [ ... ] },
    { sub: 'h2', label: 'H2', fields: [ ... ] },
    { sub: 'h3', label: 'H3', fields: [ ... ] },
  ]},
  ...
];
```

控件类型支持 `color`（颜色选择器）、`number`（数值输入，自动附加单位）、`text`（自由文本）。配置与渲染逻辑的分离使得新增一个可自定义的属性非常简单——在配置数组中加一条记录即可。

### 7.4 持久化

所有自定义值通过 `localStorage` 持久化。加载页面时，`loadCustom()` 从 `localStorage` 读取 JSON 并与默认覆盖结构深度合并：

```javascript
function loadCustom(){
  customOverrides = deepClone(DEFAULT_OVERRIDES);
  try {
    var d = localStorage.getItem('mdOver');
    if (d) deepMerge(customOverrides, JSON.parse(d));
  } catch(e) {}
}
```

使用 `deepMerge` 而不是直接覆盖，是为了在将来增加新的可自定义字段时，旧版本保存的数据不会破坏新版本的结构。

---

## 八、一些有意思的实现细节

### 8.1 字数统计

微信公众平台有字数限制（头条约 20000 字）。我们的字数统计使用了一个简洁的实现：

```javascript
wordCount.textContent = (md.replace(/\s/g, '').length) + ' 字';
```

通过 `\s` 正则删除所有空白字符（包括空格、换行、制表符），只统计「可见字符」的数量。对于中文文章来说这通常是更准确的。

### 8.2 防抖渲染

用户在输入时触发 `input` 事件，但我们不会立即重新渲染——因为 MathJax 重新渲染公式的成本较高。使用 350ms 的防抖延迟：

```javascript
function debounceRender(){
  clearTimeout(window._rd);
  window._rd = setTimeout(function(){ render(styleSelect.value); }, 350);
}
```

350ms 是一个平衡值：打字时的正常停顿（约 200-300ms）足够触发渲染，而快速连续的击键只会触发一次。

### 8.3 data-tool 标记

所有生成的 HTML 元素都带有 `data-tool="markdown.com.cn编辑器"` 属性。这个属性有实际的用途——微信公众平台的某些版本会识别该属性并保留相关样式。这是一种与微信编辑器协作的兼容策略。

### 8.4 部分环境的 !important 处理

在分析现有排版的 CSS 时，观察到部分主题（如 style2）大量使用了 `!important`：

```javascript
style2: {
  p: 'line-height:1.6 !important',
  liSection: 'line-height:1.6 !important',
  ...
}
```

这并非冗余——在微信编辑器中，用户手动修改过的内容可能会被包裹额外的内联样式，使用 `!important` 可以确保我们的样式优先级始终高于微信编辑器自动添加的样式。

---

## 九、总结

这个工具的设计过程，本质上是对「微信公众号的排版约束」的回应：

| 约束 | 方案 |
|------|------|
| 不能依赖外部样式表 | 所有样式内联到每个 HTML 元素 |
| 不支持 `<style>` / `<link>` | 生成自包含的 HTML 字符串 |
| 现有 Markdown 解析器输出不可控 | 自研解析器，全程掌控输出 |
| 数学公式不支持 | MathJax 3 预渲染为 SVG |
| Clipboard API 兼容性差 | 4 层 fallback 策略 |
| 用户需要微调主题 | 样式覆盖系统 + localStorage 持久化 |

最终产物是一个 900 多行、零框架依赖、打开即用的 HTML 文件。它不追求大而全，而是在一个极为有限的环境下，用最朴素的技术解决了最实际的问题。

技术选型上，我们没有使用 React/Vue、没有使用 marked.js、没有使用 webpack——因为在这个场景下，**理解约束比追逐潮流更重要**。
