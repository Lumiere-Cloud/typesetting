var mathjaxReady = false;
var mathjaxState = 'loading';
var pendingRender = null;

var MATHJAX_CDNS = [
  'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-svg.js',
  'https://cdn.bootcdn.net/ajax/libs/mathjax/3.2.2/es5/tex-svg.js',
  'https://cdn.staticfile.net/mathjax/3.2.2/es5/tex-svg.js',
  'https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.js',
  'https://unpkg.com/mathjax@3/es5/tex-svg.js'
];
var MATHJAX_LOAD_TIMEOUT = 8000;
var MATHJAX_STARTUP_TIMEOUT = 5000;
var mathjaxLoadToken = 0;
var mathjaxScriptEl = null;
var mathjaxTimer = null;

function createMathJaxConfig(){
  return {
    tex: { packages: { '[+]': ['ams'] } },
    svg: { fontCache: 'none' },
    options: { enableMenu: false },
    startup: { typeset: false }
  };
}

function clearMathJaxPendingLoad(){
  if (mathjaxTimer) {
    clearTimeout(mathjaxTimer);
    mathjaxTimer = null;
  }
  if (mathjaxScriptEl) {
    mathjaxScriptEl.onload = null;
    mathjaxScriptEl.onerror = null;
    if (mathjaxScriptEl.parentNode) mathjaxScriptEl.parentNode.removeChild(mathjaxScriptEl);
    mathjaxScriptEl = null;
  }
}

function triggerMathJaxUpdate(){
  if (pendingRender) {
    var fn = pendingRender;
    pendingRender = null;
    try { fn(); } catch(e) {}
  }
}

function loadMathJaxFromCdn(idx){
  clearMathJaxPendingLoad();
  if (mathjaxReady) return;

  if (window.MathJax && typeof window.MathJax.tex2svg === 'function') {
    mathjaxReady = true;
    mathjaxState = 'ready';
    triggerMathJaxUpdate();
    return;
  }

  if (idx >= MATHJAX_CDNS.length) {
    mathjaxState = 'error';
    triggerMathJaxUpdate();
    return;
  }

  mathjaxState = 'loading';
  var token = ++mathjaxLoadToken;
  window.MathJax = createMathJaxConfig();

  var script = document.createElement('script');
  script.async = true;
  script.src = MATHJAX_CDNS[idx];
  mathjaxScriptEl = script;

  function failAndNext(){
    if (token !== mathjaxLoadToken || mathjaxReady) return;
    loadMathJaxFromCdn(idx + 1);
  }

  mathjaxTimer = setTimeout(failAndNext, MATHJAX_LOAD_TIMEOUT);

  script.onerror = failAndNext;
  script.onload = function(){
    if (token !== mathjaxLoadToken || mathjaxReady) return;
    if (!window.MathJax || !window.MathJax.startup || !window.MathJax.startup.promise) {
      failAndNext();
      return;
    }
    if (mathjaxTimer) clearTimeout(mathjaxTimer);
    mathjaxTimer = setTimeout(failAndNext, MATHJAX_STARTUP_TIMEOUT);

    window.MathJax.startup.promise.then(function(){
      if (token !== mathjaxLoadToken || mathjaxReady) return;
      if (typeof window.MathJax.tex2svg !== 'function') {
        failAndNext();
        return;
      }
      if (mathjaxTimer) {
        clearTimeout(mathjaxTimer);
        mathjaxTimer = null;
      }
      mathjaxReady = true;
      mathjaxState = 'ready';
      triggerMathJaxUpdate();
    }, function(){
      failAndNext();
    });
  };

  (document.head || document.documentElement).appendChild(script);
}

function retryMathJax(){
  if (mathjaxReady) return;
  mathjaxState = 'loading';
  triggerMathJaxUpdate();
  loadMathJaxFromCdn(0);
}

loadMathJaxFromCdn(0);

function normalizeMathSvg(svgEl, isBlock){
  var svg = svgEl.tagName === 'svg' ? svgEl : svgEl.querySelector('svg');
  if (!svg) return svgEl.outerHTML;
  svg = svg.cloneNode(true);
  svg.setAttribute('aria-hidden','true');
  var vb = svg.getAttribute('viewBox');
  if (vb){ svg.removeAttribute('viewBox'); svg.setAttribute('viewbox', vb); }
  var w = svg.getAttribute('width');
  var h = svg.getAttribute('height');
  if (w) svg.removeAttribute('width');
  if (h) svg.removeAttribute('height');
  var st = svg.getAttribute('style') || '';
  if (w) st += (st ? '; ' : '') + 'width: ' + w;
  if (h) st += (st ? '; ' : '') + 'height: ' + h;
  if (isBlock){
    if (st.indexOf('-webkit-overflow-scrolling') === -1) st = '-webkit-overflow-scrolling: touch; ' + st;
    st += '; max-width: 300% !important';
  }
  svg.setAttribute('style', st);
  svg.removeAttribute('xmlns:xlink');
  return svg.outerHTML;
}

function renderInlineMath(tex, sk){
  try {
    if (!mathjaxReady) {
      if (mathjaxState === 'error') {
        return '<code style="color:#c0392b;background:#fff2f0;padding:1px 4px;border-radius:3px;font-size:0.9em">$'+escapeHtml(tex)+'$</code>';
      }
      return '<span style="color:#999">[\u516C\u5F0F\u52A0\u8F7D\u4E2D\u2026]</span>';
    }
    var container = MathJax.tex2svg(tex, {display:false});
    var svgHtml = normalizeMathSvg(container, false);
    return '<span class="span-inline-equation" style="cursor:pointer"><span class="inline-equation" data-formula="'+attrEsc(tex)+'" data-formula-type="inline-equation" style="position:relative">'+svgHtml+'</span></span>';
  } catch(e) {
    return '<span style="color:red">[\u516C\u5F0F\u9519\u8BEF:'+escapeHtml(tex)+']</span>';
  }
}

function renderBlockMath(tex, sk){
  try {
    if (!mathjaxReady) {
      if (mathjaxState === 'error') {
        return '<div style="text-align:center;color:#c0392b;background:#fff2f0;padding:10px 12px;margin:12px 0;border-radius:4px;font-family:monospace;font-size:13px;overflow-x:auto">$$'+escapeHtml(tex)+'$$</div>';
      }
      return '<div style="text-align:center;color:#999;padding:8px 0">[\u516C\u5F0F\u52A0\u8F7D\u4E2D\u2026]</div>';
    }
    var container = MathJax.tex2svg(tex, {display:true});
    var svgHtml = normalizeMathSvg(container, true);
    return '<span class="span-block-equation" style="cursor:pointer" data-tool="https://gitee.com/cloud-lumiere/typesetting"><section class="block-equation" data-formula="'+attrEsc(tex)+'" data-formula-type="block-equation" style="display:block;text-align:center;display:block;-webkit-overflow-scrolling:touch;position:relative">'+svgHtml+'</section></span>';
  } catch(e) {
    return '<div style="text-align:center;color:red">[\u516C\u5F0F\u9519\u8BEF:'+escapeHtml(tex)+']</div>';
  }
}
