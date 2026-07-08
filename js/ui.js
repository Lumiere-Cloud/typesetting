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

function render(sk){
  var md = input.value;
  wordCount.textContent = (md.replace(/\s/g,'').length) + ' \u5B57';

  try {
    var body = convertMarkdown(md, sk);
  } catch(e){
    preview.innerHTML = '<div style="padding:40px;color:red">\u89E3\u6790\u9519\u8BEF: '+escapeHtml(e.message)+'</div>';
    htmlOutput.value = '';
    return;
  }

  function finish(){
    var finalHtml = wrapContainer(replaceMath(body, sk), sk);
    preview.innerHTML = finalHtml;
    htmlOutput.value = finalHtml;
    if (mermaidArr.length > 0 && mermaidReady) renderMermaidDiagrams();
  }

  if (!mathjaxReady){
    pendingRender = finish;
    preview.innerHTML = '<div style="padding:40px;text-align:center;color:#999">MathJax \u52A0\u8F7D\u4E2D\u2026</div>';
  } else {
    finish();
  }
}

function saveDraft(){
  try { localStorage.setItem('mdContent', input.value); } catch(e) {}
}

function debounceRender(){
  clearTimeout(window._rd);
  window._rd = setTimeout(function(){ saveDraft(); render(styleSelect.value); }, 350);
}
