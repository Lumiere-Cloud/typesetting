var MAX_VERSIONS = 10;

function loadVersions() {
  try {
    var d = localStorage.getItem('mdVersions');
    return d ? JSON.parse(d) : [];
  } catch(e) { return []; }
}

function saveVersions(arr) {
  try { localStorage.setItem('mdVersions', JSON.stringify(arr)); } catch(e) {}
}

function addVersion(content) {
  var versions = loadVersions();
  var now = Date.now();
  versions.unshift({ id: now, content: content, time: now });
  if (versions.length > MAX_VERSIONS) versions.length = MAX_VERSIONS;
  saveVersions(versions);
  return versions;
}

function deleteVersion(id) {
  var versions = loadVersions();
  versions = versions.filter(function(v) { return v.id !== id; });
  saveVersions(versions);
  return versions;
}

function restoreVersion(id) {
  var versions = loadVersions();
  for (var i = 0; i < versions.length; i++) {
    if (versions[i].id === id) return versions[i].content;
  }
  return null;
}

function formatVersionTime(ts) {
  var d = new Date(ts);
  var pad = function(n) { return n < 10 ? '0' + n : '' + n; };
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
    + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
}

function getPreviewSnippet(text) {
  var s = text.replace(/\s+/g, ' ').trim();
  return s.length > 80 ? s.substring(0, 80) + '...' : s;
}

function refreshVersionList() {
  var body = document.getElementById('versionBody');
  var count = document.getElementById('versionCount');
  var versions = loadVersions();
  if (!count) return;
  count.textContent = '\u7248\u672C\u6570\uFF1A' + versions.length + ' / ' + MAX_VERSIONS;
  if (!body) return;
  if (versions.length === 0) {
    body.innerHTML = '<p style="color:#999;text-align:center;padding:30px 0">\u6682\u65E0\u4FDD\u5B58\u7684\u7248\u672C</p>';
    return;
  }
  var html = '';
  for (var i = 0; i < versions.length; i++) {
    var v = versions[i];
    html += '<div class="version-item">'
      + '<span class="version-num">#' + (i + 1) + '</span>'
      + '<span class="version-time">' + formatVersionTime(v.time) + '</span>'
      + '<span class="version-preview">' + escapeHtml(getPreviewSnippet(v.content)) + '</span>'
      + '<span class="version-actions">'
      + '<button class="btn-version-restore" data-id="' + v.id + '">\u6062\u590D</button>'
      + '<button class="btn-version-delete" data-id="' + v.id + '">\u5220\u9664</button>'
      + '</span>'
      + '</div>';
  }
  body.innerHTML = html;
}

function showSaveEffect() {
  var btn = document.getElementById('saveBtn');
  var orig = btn.textContent;
  btn.textContent = '\u2713 \u5DF2\u4FDD\u5B58';
  btn.style.borderColor = '#52c41a';
  btn.style.color = '#52c41a';
  setTimeout(function() {
    btn.textContent = '\u4FDD\u5B58';
    btn.style.borderColor = '';
    btn.style.color = '';
  }, 1500);
}
