var DEFAULT_DEMO = '# \u6807\u9898\u4E00\n\n\u8FD9\u662F\u6B63\u6587\u5185\u5BB9\uFF0C\u652F\u6301**\u52A0\u7C97**\u548C*\u659C\u4F53*\u3002\n\n## \u6570\u5B66\u516C\u5F0F\n\n\u652F\u6301\u884C\u5185\u516C\u5F0F $E = mc^2$\n\n$$\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}$$\n\n### \u66F4\u591A\u516C\u5F0F\u793A\u4F8B\n\n\u9EA6\u514B\u65AF\u97E6\u65B9\u7A0B\u7EC4\uFF1A\n$$\\begin{aligned}\n\\nabla \\cdot \\mathbf{E} &= \\frac{\\rho}{\\varepsilon_0} \\\\\n\\nabla \\cdot \\mathbf{B} &= 0 \\\\\n\\nabla \\times \\mathbf{E} &= -\\frac{\\partial \\mathbf{B}}{\\partial t} \\\\\n\\nabla \\times \\mathbf{B} &= \\mu_0\\mathbf{J} + \\mu_0\\varepsilon_0\\frac{\\partial \\mathbf{E}}{\\partial t}\n\\end{aligned}$$\n\n---\n\n## \u5217\u8868\u793A\u4F8B\n\n- \u4E00\u7EA7\u65E0\u5E8F\u9879\u4E00\n- \u4E00\u7EA7\u65E0\u5E8F\u9879\u4E8C\n  - \u4E8C\u7EA7\u5D4C\u5957\u9879 A\n  - \u4E8C\u7EA7\u5D4C\u5957\u9879 B\n    - \u4E09\u7EA7\u5D4C\u5957\u9879\n- \u4E00\u7EA7\u65E0\u5E8F\u9879\u4E09\n\n1. \u7B2C\u4E00\u5C42\u6709\u5E8F\n2. \u7B2C\u4E00\u5C42\u6709\u5E8F\n   1. \u5D4C\u5957\u6709\u5E8F\u4E00\n   2. \u5D4C\u5957\u6709\u5E8F\u4E8C\n3. \u56DE\u5230\u7B2C\u4E00\u5C42\n\n---\n\n### \u6807\u9898\u4E09\n\n1. \u6709\u5E8F\u5217\u8868\u9879\u4E00\n2. \u6709\u5E8F\u5217\u8868\u9879\u4E8C\n3. \u6709\u5E8F\u5217\u8868\u9879\u4E09\n\n#### \u6807\u9898\u56DB\n\n\u4E00\u6BB5\u666E\u901A\u6B63\u6587\uFF0C\u5C55\u793A\u6587\u5B57\u6392\u7248\u6548\u679C\u3002\n\n## \u8868\u683C\u793A\u4F8B\n\n| \u529F\u80FD | \u8BF4\u660E | \u7248\u672C |\n|------|------|------|\n| Markdown \u89E3\u6790 | \u81EA\u5B9A\u4E49\u89E3\u6790\u5668\uFF0C\u652F\u6301\u5185\u8054\u6837\u5F0F | 1.0 |\n| \u6570\u5B66\u516C\u5F0F | MathJax 3 SVG \u6E32\u67D3 | 1.0 |\n| 8 \u79CD\u4E3B\u9898 | \u9884\u8BBE\u6392\u7248\u6837\u5F0F | 1.0 |\n| \u6837\u5F0F\u81EA\u5B9A\u4E49 | \u989C\u8272\u3001\u5B57\u53F7\u5B9E\u65F6\u53EF\u8C03 | 2.0 |\n\n## \u6D41\u7A0B\u56FE\n\n```mermaid\ngraph TD\n    A[\u5F00\u59CB] --> B{\u5224\u65AD}\n    B -->|\u6761\u4EF6\u4E00| C[\u5904\u7406A]\n    B -->|\u6761\u4EF6\u4E8C| D[\u5904\u7406B]\n    C --> E[\u7ED3\u675F]\n    D --> E\n```\n\n##### \u6807\u9898\u4E94\n\n> \u5F15\u7528\u6587\u5B57\uFF1A\u8FD9\u91CC\u662F\u5F15\u7528\u7684\u5185\u5BB9\u6837\u5F0F\u3002\n\n###### \u6807\u9898\u516D\n\n`\u884C\u5185\u4EE3\u7801` \u548C\u4EE3\u7801\u5757\uFF1A\n```\nconsole.log("hello");\n```';

var input = document.getElementById('input');
var savedDraft = localStorage.getItem('mdContent');
input.value = savedDraft ? savedDraft : DEFAULT_DEMO;

var preview = document.getElementById('preview');
var htmlOutput = document.getElementById('htmlOutput');
var styleSelect = document.getElementById('styleSelect');
var copyBtn = document.getElementById('copyBtn');
var wordCount = document.getElementById('wordCount');

var tabBtns = document.querySelectorAll('.tabs button');
tabBtns.forEach(function(btn){
  btn.addEventListener('click', function(){
    tabBtns.forEach(function(b){ b.classList.remove('active'); });
    this.classList.add('active');
    var tab = this.getAttribute('data-tab');
    preview.style.display = tab === 'preview' ? 'block' : 'none';
    htmlOutput.style.display = tab === 'source' ? 'flex' : 'none';
  });
});

input.addEventListener('input', debounceRender);
styleSelect.addEventListener('change', function(){ render(this.value); });

copyBtn.addEventListener('click', function(){
  var html = htmlOutput.value;
  if (!html){ alert('\u6CA1\u6709\u53EF\u590D\u5236\u7684\u5185\u5BB9'); return; }
  showCopyEffect();
  copyToClipboard(html, html);
});

document.getElementById('resetBtn').addEventListener('click', function(){
  if (!confirm('\u786E\u8BA4\u91CD\u7F6E\u4E3A\u9ED8\u8BA4\u793A\u4F8B\u5185\u5BB9\uFF1F\u5F53\u524D\u7F16\u8F91\u5185\u5BB9\u5C06\u4E22\u5931\u3002')) return;
  localStorage.removeItem('mdContent');
  input.value = DEFAULT_DEMO;
  render(styleSelect.value);
});

document.getElementById('saveBtn').addEventListener('click', function(){
  if (!input.value.trim()) { alert('\u7F16\u8F91\u5668\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u65E0\u6CD5\u4FDD\u5B58'); return; }
  addVersion(input.value);
  showSaveEffect();
});

var versionModal = document.getElementById('versionModal');
document.getElementById('historyBtn').addEventListener('click', function(){
  refreshVersionList();
  versionModal.classList.add('show');
});
document.getElementById('closeVersionModal').addEventListener('click', function(){ versionModal.classList.remove('show'); });
versionModal.addEventListener('click', function(e){
  if (e.target === versionModal) versionModal.classList.remove('show');
  var restoreBtn = e.target.closest('.btn-version-restore');
  if (restoreBtn) {
    var id = parseInt(restoreBtn.getAttribute('data-id'), 10);
    var content = restoreVersion(id);
    if (content !== null) {
      if (!confirm('\u786E\u8BA4\u6062\u590D\u8BE5\u7248\u672C\uFF1F\u5F53\u524D\u7F16\u8F91\u5185\u5BB9\u5C06\u4E22\u5931\uFF0C\u8BF7\u5148\u4FDD\u5B58\u3002')) return;
      input.value = content;
      render(styleSelect.value);
      versionModal.classList.remove('show');
    }
  }
  var delBtn = e.target.closest('.btn-version-delete');
  if (delBtn) {
    var id = parseInt(delBtn.getAttribute('data-id'), 10);
    deleteVersion(id);
    refreshVersionList();
  }
});

var modal = document.getElementById('customModal');
document.getElementById('customBtn').addEventListener('click', function(){
  var inputs = modal.querySelectorAll('input');
  for (var i=0; i<inputs.length; i++){
    var sec = inputs[i].getAttribute('data-sec');
    var sub = inputs[i].getAttribute('data-sub') || '';
    var prop = inputs[i].getAttribute('data-prop');
    var val = sub ? (customOverrides[sec]&&customOverrides[sec][sub]&&customOverrides[sec][sub][prop])||''
                  : (customOverrides[sec]&&customOverrides[sec][prop])||'';
    if (inputs[i].type==='number' && val!==''){
      var u = inputs[i].getAttribute('data-unit');
      if (u && val.indexOf(u)>0) val = val.replace(u,'');
    }
    inputs[i].value = val;
  }
  modal.classList.add('show');
});

document.getElementById('closeModal').addEventListener('click', function(){ modal.classList.remove('show'); });
modal.addEventListener('click', function(e){ if (e.target===modal) modal.classList.remove('show'); });

document.getElementById('resetCustom').addEventListener('click', function(){
  if (!confirm('\u786E\u8BA4\u91CD\u7F6E\u6240\u6709\u81EA\u5B9A\u4E49\u6837\u5F0F\u4E3A\u9ED8\u8BA4\u503C\uFF1F')) return;
  clearOverrides();
  var inputs = modal.querySelectorAll('input');
  for (var i=0; i<inputs.length; i++){
    var sec = inputs[i].getAttribute('data-sec');
    var sub = inputs[i].getAttribute('data-sub') || '';
    var prop = inputs[i].getAttribute('data-prop');
    var dv = sub ? (DEFAULT_OVERRIDES[sec]&&DEFAULT_OVERRIDES[sec][sub]&&DEFAULT_OVERRIDES[sec][sub][prop])||''
                 : (DEFAULT_OVERRIDES[sec]&&DEFAULT_OVERRIDES[sec][prop])||'';
    if (inputs[i].type==='number'){
      var u = inputs[i].getAttribute('data-unit');
      if (u && dv.indexOf(u)>0) dv = dv.replace(u,'');
    }
    inputs[i].value = dv;
    setOverride(sec, sub, prop, '');
  }
  render(styleSelect.value);
});

loadCustom();
buildCustomUI();
bindCustomControls();
render('style1');
