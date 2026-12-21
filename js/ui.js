function buildCustomUI(){
  var body = document.getElementById('customBody');
  var html = '';
  for (var si=0; si<CUSTOM_SECTIONS.length; si++){
    var sec = CUSTOM_SECTIONS[si];
    html += '<div class="sec"><div class="sec-h" data-sec="'+sec.key+'"><span>'+sec.label+'</span><span class="arrow">\u25B6</span></div><div class="sec-b" id="secBody-'+sec.key+'">';
    if (sec.nested){
      for (var ni=0; ni<sec.nested.length; ni++){
        var n = sec.nested[ni];
        html += '<div style="width:100%;margin-bottom:8px"><strong style="font-size:13px;color:#888">'+n.label+'</strong><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">';
        for (var fi=0; fi<n.fields.length; fi++){
          var f = n.fields[fi];
          html += buildField(sec.key, n.sub, f);
        }
        html += '</div></div>';
      }
    } else {
      for (var fi=0; fi<sec.fields.length; fi++){
        html += buildField(sec.key, null, sec.fields[fi]);
      }
    }
    html += '</div></div>';
  }
  body.innerHTML = html;

  var secHdrs = body.querySelectorAll('.sec-h');
  for (var i=0; i<secHdrs.length; i++){
    secHdrs[i].addEventListener('click', function(){
      var bodyEl = this.nextElementSibling;
      var arrow = this.querySelector('.arrow');
      bodyEl.classList.toggle('open');
      arrow.classList.toggle('open');
    });
  }
  var firstBody = body.querySelector('.sec-b');
  var firstArrow = body.querySelector('.arrow');
  if (firstBody) firstBody.classList.add('open');
  if (firstArrow) firstArrow.classList.add('open');
}

function buildField(secKey, sub, f){
  var id = 'ov-'+secKey+(sub?'-'+sub:'')+'-'+f.key;
  var val = sub ? (customOverrides[secKey]&&customOverrides[secKey][sub]&&customOverrides[secKey][sub][f.key])||''
                : (customOverrides[secKey]&&customOverrides[secKey][f.key])||'';
  var attrsStr = '';
  if (f.type==='number'){
    attrsStr += ' min="'+(f.min||0)+'" max="'+(f.max||100)+'" step="'+(f.step||1)+'"';
    if (f.unit) attrsStr += ' data-unit="'+f.unit+'"';
  }
  if (f.attrs){
    for (var ak in f.attrs) attrsStr += ' '+ak+'="'+f.attrs[ak]+'"';
  }
  return '<div class="fld"><label>'+f.label+'</label><input type="'+f.type+'" id="'+id+'" value="'+val+'"'+attrsStr+' data-sec="'+secKey+'" data-sub="'+(sub||'')+'" data-prop="'+f.key+'"></div>';
}

function bindCustomControls(){
  var inputs = document.querySelectorAll('#customBody input');
  for (var i=0; i<inputs.length; i++){
    inputs[i].addEventListener('input', function(){
      var sec = this.getAttribute('data-sec');
      var sub = this.getAttribute('data-sub') || '';
      var prop = this.getAttribute('data-prop');
      var val = this.value;
      var unit = this.getAttribute('data-unit');
      if (this.type==='number' && val!=='' && unit!==undefined) val += unit;
      setOverride(sec, sub, prop, val);
      saveCustom();
      render(styleSelect.value);
    });
  }
}

function updateMathStatus(hasMath){
  var el = document.getElementById('mathStatus');
  if (!el) return;
  if (!hasMath || mathjaxState === 'ready'){
    el.style.display = 'none';
    el.className = 'math-status';
    el.innerHTML = '';
    return;
  }
  el.style.display = 'flex';
  if (mathjaxState === 'error'){
    el.className = 'math-status error';
    el.innerHTML = '<span>MathJax \u52A0\u8F7D\u5931\u8D25\uFF08\u516C\u5F0F\u5DF2\u964D\u7EA7\u4E3A\u6E90\u7801\u663E\u793A\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\uFF09</span><button type="button" class="math-retry-btn" id="retryMathBtn">\u91CD\u8BD5\u52A0\u8F7D</button>';
    var btn = document.getElementById('retryMathBtn');
    if (btn) btn.addEventListener('click', function(){
      pendingRender = function(){ render(styleSelect.value); };
      retryMathJax();
    });
  } else {
    el.className = 'math-status';
    el.innerHTML = '<span>MathJax \u516C\u5F0F\u5F15\u64CE\u52A0\u8F7D\u4E2D\uFF0C\u6B63\u6587\u5DF2\u5148\u6E32\u67D3\u2026</span>';
  }
}

function render(sk){
  var md = input.value;
  wordCount.textContent = (md.replace(/\s/g,'').length) + ' \u5B57';

  try {
    var body = convertMarkdown(md, sk);
  } catch(e){
    preview.innerHTML = '<div style="padding:40px;color:red">\u89E3\u6790\u9519\u8BEF: '+escapeHtml(e.message)+'</div>';
    htmlOutput.value = '';
    updateMathStatus(false);
    return;
  }

  var hasMath = mathInlineArr.length > 0 || mathBlockArr.length > 0;
  updateMathStatus(hasMath);

  try {
    var finalHtml = wrapContainer(replaceMath(body, sk), sk);
    preview.innerHTML = finalHtml;
    htmlOutput.value = finalHtml;
    if (mermaidArr.length > 0 && mermaidReady) renderMermaidDiagrams();
  } catch(e){
    preview.innerHTML = '<div style="padding:40px;color:red">\u6E32\u67D3\u9519\u8BEF: '+escapeHtml(e.message)+'</div>';
    htmlOutput.value = '';
    return;
  }

  if (hasMath && !mathjaxReady){
    pendingRender = function(){ render(styleSelect.value); };
  } else {
    pendingRender = null;
  }
}

function saveDraft(){
  try { localStorage.setItem('mdContent', input.value); } catch(e) {}
}

function debounceRender(){
  clearTimeout(window._rd);
  window._rd = setTimeout(function(){ saveDraft(); render(styleSelect.value); }, 350);
}
