var mathjaxReady = false;
var pendingRender = null;

MathJax.startup.promise.then(function(){
  mathjaxReady = true;
  if (pendingRender) { pendingRender(); pendingRender = null; }
});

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
    if (!mathjaxReady) return '<span style="color:#999">[\u7D2F\u5F97\u4E2D...]</span>';
    var container = MathJax.tex2svg(tex, {display:false});
    var svgHtml = normalizeMathSvg(container, false);
    return '<span class="span-inline-equation" style="cursor:pointer"><span class="inline-equation" data-formula="'+attrEsc(tex)+'" data-formula-type="inline-equation" style="position:relative">'+svgHtml+'</span></span>';
  } catch(e) {
    return '<span style="color:red">[\u516C\u5F0F\u9519\u8BEF:'+escapeHtml(tex)+']</span>';
  }
}

function renderBlockMath(tex, sk){
  try {
    if (!mathjaxReady) return '<div style="text-align:center;color:#999">[\u7D2F\u5F97\u4E2D...]</div>';
    var container = MathJax.tex2svg(tex, {display:true});
    var svgHtml = normalizeMathSvg(container, true);
    return '<span class="span-block-equation" style="cursor:pointer" data-tool="https://gitee.com/cloud-lumiere/typesetting"><section class="block-equation" data-formula="'+attrEsc(tex)+'" data-formula-type="block-equation" style="display:block;text-align:center;display:block;-webkit-overflow-scrolling:touch;position:relative">'+svgHtml+'</section></span>';
  } catch(e) {
    return '<div style="text-align:center;color:red">[\u516C\u5F0F\u9519\u8BEF:'+escapeHtml(tex)+']</div>';
  }
}
