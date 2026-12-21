var mermaidArr = [];
var mermaidReady = false;
var mermaidRenderSeq = 0;
var mermaidIdCounter = 0;

try {
  if (typeof mermaid !== 'undefined') {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      theme: 'base',
      themeVariables: {
        background: '#ffffff',
        primaryColor: '#ffffff',
        primaryBorderColor: '#333333',
        primaryTextColor: '#333333',
        lineColor: '#333333',
        tertiaryColor: '#f5f5f5',
        fontSize: '14px'
      }
    });
    mermaidReady = true;
  }
} catch(e) {}

function normalizeMermaidSvg(svgEl){
  if (!svgEl) return;
  svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  var vb = svgEl.getAttribute('viewBox') || svgEl.getAttribute('viewbox');
  if (vb){
    svgEl.removeAttribute('viewbox');
    svgEl.setAttribute('viewBox', vb);
  }
  var w = svgEl.getAttribute('width');
  var h = svgEl.getAttribute('height');
  if (w) svgEl.removeAttribute('width');
  if (h) svgEl.removeAttribute('height');
  var st = svgEl.getAttribute('style') || '';
  if (st.indexOf('background') === -1) st = 'background-color:transparent;' + st;
  if (vb){
    if (!/(^|;)\s*height\s*:/.test(st)) st = 'height:auto;' + st;
    if (!/(^|;)\s*width\s*:/.test(st)) st = 'width:100%;' + st;
    if (!/(^|;)\s*max-width\s*:/.test(st)) st = 'max-width:100%;' + st;
  } else {
    if (w && !/(^|;)\s*width\s*:/.test(st)) st += (st ? ';' : '') + 'width:' + (/^\d+(\.\d+)?$/.test(w) ? w + 'px' : w);
    if (h && !/(^|;)\s*height\s*:/.test(st)) st += (st ? ';' : '') + 'height:' + (/^\d+(\.\d+)?$/.test(h) ? h + 'px' : h);
  }
  svgEl.setAttribute('style', st);
  svgEl.removeAttribute('xmlns:xlink');

  var styleEl = svgEl.querySelector('style');
  if (styleEl){
    var cssText = styleEl.textContent;
    styleEl.remove();
    var ruleRegex = /([^{]+)\{([^}]+)\}/g;
    var m;
    while ((m = ruleRegex.exec(cssText)) !== null){
      var sel = m[1].trim();
      var decl = m[2].trim();
      try {
        if (svgEl.matches && svgEl.matches(sel)){
          var rootCur = svgEl.getAttribute('style') || '';
          svgEl.setAttribute('style', rootCur + (rootCur ? ';' : '') + decl);
        }
        var els = svgEl.querySelectorAll(sel);
        for (var e=0; e<els.length; e++){
          var cur = els[e].getAttribute('style') || '';
          els[e].setAttribute('style', cur + (cur ? ';' : '') + decl);
        }
      } catch(ex) {}
    }
  }
}

function renderMermaidDiagrams(){
  var wrappers = preview.querySelectorAll('.mermaid-wrapper');
  if (!wrappers.length) return;
  var seq = ++mermaidRenderSeq;
  var total = wrappers.length, done = 0;
  function onDone(){
    if (seq !== mermaidRenderSeq) return;
    done++;
    if (done >= total) htmlOutput.value = preview.innerHTML;
  }
  for (var i=0; i<total; i++){
    (function(w, idx){
      var src = mermaidArr[idx];
      if (!src){ onDone(); return; }
      mermaid.render('mmd-'+(++mermaidIdCounter), src).then(function(r){
        if (seq !== mermaidRenderSeq) return;
        w.innerHTML = r.svg;
        normalizeMermaidSvg(w.querySelector('svg'));
        onDone();
      })['catch'](function(){
        if (seq !== mermaidRenderSeq) return;
        w.innerHTML = '<div style="color:red;text-align:center;padding:20px;font-size:14px">[Mermaid \u6E32\u67D3\u9519\u8BEF\uFF0C\u5DF2\u663E\u793A\u6E90\u7801]</div>' + w.innerHTML;
        onDone();
      });
    })(wrappers[i], i);
  }
}
