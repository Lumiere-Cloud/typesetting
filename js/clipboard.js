function showCopyEffect(){
  copyBtn.textContent = '\u2713 \u5DF2\u590D\u5236\u6392\u7248';
  copyBtn.classList.add('copied');
  setTimeout(function(){ copyBtn.textContent = '\u590D\u5236\u6392\u7248'; copyBtn.classList.remove('copied'); }, 2000);
}

function copyToClipboard(html, plainText){
  var fullDoc = '<html><body>' + html + '</body></html>';
  try {
    if (navigator.clipboard && navigator.clipboard.write && window.ClipboardItem) {
      var hBlob = new Blob([fullDoc], { type: 'text/html' });
      var tBlob = new Blob([plainText], { type: 'text/plain' });
      var item = new ClipboardItem({ 'text/html': hBlob, 'text/plain': tBlob });
      navigator.clipboard.write([item]).then(function(){}, function(){ copyViaExec(html, plainText, fullDoc); });
      return;
    }
  } catch(e) {}
  copyViaExec(html, plainText, fullDoc);
}

function copyViaExec(html, plainText, fullDoc){
  try {
    var handler = function(e){
      e.clipboardData.setData('text/html', fullDoc);
      e.clipboardData.setData('text/plain', plainText);
      e.preventDefault();
    };
    document.addEventListener('copy', handler);
    var ok = document.execCommand('copy');
    document.removeEventListener('copy', handler);
    if (ok) return;
  } catch(e) {}
  try {
    var d = document.createElement('div');
    d.innerHTML = fullDoc;
    d.style.cssText = 'position:fixed;left:-9999px;top:0;width:auto;height:auto';
    document.body.appendChild(d);
    var r = document.createRange();
    r.selectNodeContents(d);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
    document.execCommand('copy');
    s.removeAllRanges();
    document.body.removeChild(d);
  } catch(e) {
    var ta = document.createElement('textarea');
    ta.value = plainText;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}
