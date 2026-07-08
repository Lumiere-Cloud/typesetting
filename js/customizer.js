var DEFAULT_OVERRIDES = {
  container: { color: '', fontSize: '', lineHeight: '', fontFamily: '' },
  p: { color: '', fontSize: '', lineHeight: '' },
  strong: { color: '' },
  em: { color: '' },
  codespan: { color: '', bgColor: '', fontSize: '' },
  code: { color: '', bgColor: '', fontSize: '' },
  ul: { color: '' },
  ol: { color: '' },
  liSection: { color: '' },
  blockquote: { borderColor: '', bgColor: '' },
  blockquoteP: { color: '', fontSize: '' },
  headings: { h1: { color: '', fontSize: '' }, h2: { color: '', fontSize: '' }, h3: { color: '', fontSize: '' } },
  table: { fontSize: '' },
  th: { color: '', bgColor: '', fontSize: '' },
  td: { color: '', fontSize: '' }
};

var CSS_PROP_MAP = { color:'color', fontSize:'font-size', lineHeight:'line-height', fontFamily:'font-family', bgColor:'background-color', borderColor:'border-left-color' };

var customOverrides;

function deepClone(o){ return JSON.parse(JSON.stringify(o)); }

function deepMerge(t, s){
  for (var k in s){
    if (s[k] && typeof s[k] === 'object' && !Array.isArray(s[k])){
      if (!t[k]) t[k] = {};
      deepMerge(t[k], s[k]);
    } else {
      t[k] = s[k];
    }
  }
}

function loadCustom(){
  customOverrides = deepClone(DEFAULT_OVERRIDES);
  try {
    var d = localStorage.getItem('mdOver');
    if (d) deepMerge(customOverrides, JSON.parse(d));
  } catch(e) {}
}

function saveCustom(){
  try { localStorage.setItem('mdOver', JSON.stringify(customOverrides)); } catch(e) {}
}

function getCssVal(key, val){
  if (!val) return '';
  var p = CSS_PROP_MAP[key] || key.replace(/([A-Z])/g, '-$1').toLowerCase();
  return p + ':' + val;
}

function mergeStyle(base, over){
  if (!over) return base;
  var p = [];
  for (var k in over){
    if (over[k]){
      var v = getCssVal(k, over[k]);
      if (v) p.push(v);
    }
  }
  return p.length ? base + ';' + p.join(';') : base;
}

function getStyle(sk, ek, sk2){
  var base = sk2 ? STYLES[sk][ek][sk2] : STYLES[sk][ek];
  var over = sk2 ? (customOverrides[ek] && customOverrides[ek][sk2]) : customOverrides[ek];
  return mergeStyle(base, over);
}

var CUSTOM_SECTIONS = [
  { key:'container', label:'全局设置', fields:[
    { key:'fontSize', label:'字号', type:'number', min:12, max:30, step:1, unit:'px' },
    { key:'lineHeight', label:'行高', type:'number', min:0.8, max:3, step:0.1, unit:'' },
    { key:'color', label:'文字颜色', type:'color' },
    { key:'fontFamily', label:'字体', type:'text', attrs:{placeholder:'例如: Microsoft YaHei, serif'} }
  ]},
  { key:'p', label:'正文', fields:[
    { key:'color', label:'文字颜色', type:'color' },
    { key:'fontSize', label:'字号', type:'number', min:12, max:30, step:1, unit:'px' },
    { key:'lineHeight', label:'行高', type:'number', min:14, max:48, step:1, unit:'px' }
  ]},
  { key:'headings', label:'标题', nested:[
    { sub:'h1', label:'H1', fields:[
      { key:'color', label:'颜色', type:'color' },
      { key:'fontSize', label:'字号', type:'number', min:14, max:42, step:1, unit:'px' }
    ]},
    { sub:'h2', label:'H2', fields:[
      { key:'color', label:'颜色', type:'color' },
      { key:'fontSize', label:'字号', type:'number', min:14, max:36, step:1, unit:'px' }
    ]},
    { sub:'h3', label:'H3', fields:[
      { key:'color', label:'颜色', type:'color' },
      { key:'fontSize', label:'字号', type:'number', min:14, max:32, step:1, unit:'px' }
    ]}
  ]},
  { key:'strong', label:'加粗', fields:[{ key:'color', label:'颜色', type:'color' }]},
  { key:'em', label:'斜体', fields:[{ key:'color', label:'颜色', type:'color' }]},
  { key:'codespan', label:'行内代码', fields:[
    { key:'color', label:'文字颜色', type:'color' },
    { key:'bgColor', label:'背景色', type:'color' },
    { key:'fontSize', label:'字号', type:'number', min:10, max:24, step:1, unit:'px' }
  ]},
  { key:'code', label:'代码块', fields:[
    { key:'color', label:'文字颜色', type:'color' },
    { key:'bgColor', label:'背景色', type:'color' },
    { key:'fontSize', label:'字号', type:'number', min:10, max:24, step:1, unit:'px' }
  ]},
  { key:'blockquote', label:'引用块', fields:[
    { key:'borderColor', label:'边框颜色', type:'color' },
    { key:'bgColor', label:'背景色', type:'color' }
  ]},
  { key:'blockquoteP', label:'引用文字', fields:[
    { key:'color', label:'文字颜色', type:'color' },
    { key:'fontSize', label:'字号', type:'number', min:12, max:30, step:1, unit:'px' }
  ]},
  { key:'ul', label:'无序列表', fields:[{ key:'color', label:'文字颜色', type:'color' }]},
  { key:'ol', label:'有序列表', fields:[{ key:'color', label:'文字颜色', type:'color' }]},
  { key:'liSection', label:'列表项', fields:[{ key:'color', label:'文字颜色', type:'color' }]},
  { key:'table', label:'表格', fields:[
    { key:'fontSize', label:'字号', type:'number', min:10, max:24, step:1, unit:'px' }
  ]},
  { key:'th', label:'表头', fields:[
    { key:'color', label:'文字颜色', type:'color' },
    { key:'bgColor', label:'背景色', type:'color' },
    { key:'fontSize', label:'字号', type:'number', min:10, max:24, step:1, unit:'px' }
  ]},
  { key:'td', label:'表格单元格', fields:[
    { key:'color', label:'文字颜色', type:'color' },
    { key:'fontSize', label:'字号', type:'number', min:10, max:24, step:1, unit:'px' }
  ]}
];

function getOverride(key, sub) {
  if (sub) return customOverrides[key] && customOverrides[key][sub] || {};
  return customOverrides[key] || {};
}

function setOverride(key, sub, prop, val) {
  if (sub) {
    if (!customOverrides[key]) customOverrides[key] = {};
    if (!customOverrides[key][sub]) customOverrides[key][sub] = {};
    customOverrides[key][sub][prop] = val;
  } else {
    if (!customOverrides[key]) customOverrides[key] = {};
    customOverrides[key][prop] = val;
  }
}

function clearOverrides(){ customOverrides = deepClone(DEFAULT_OVERRIDES); saveCustom(); }
