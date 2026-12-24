var mathInlineArr = [], mathBlockArr = [];

function escapeHtml(s){
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function attrEsc(s){
  return s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function headingHtml(level, text, sk){
  var s = STYLES[sk];
  var hs = getStyle(sk, 'headings', 'h'+level);
  var hid = 'h'+level;
  var contentExtra = '';
  var suffixExtra = '';
  if (level === 2 && s.h2ContentStyle){
    contentExtra = ' style="'+s.h2ContentStyle+'"';
    if (s.h2SuffixExtra) suffixExtra = s.h2SuffixExtra;
  }
  var contentSty = '';
  if (s.contentStyle && !contentExtra) contentSty = ' style="'+s.contentStyle+'"';
  var prefixSty = s.contentPrefixStyle ? ' style="'+s.contentPrefixStyle+'"' : ' style="display:none"';
  var sufSty = s.suffixStyle ? ' style="'+s.suffixStyle+'"' : (s.suffixHidden[hid] ? ' style="display:none"' : '');
  return '<h'+level+' data-tool="https://gitee.com/cloud-lumiere/typesetting" style="'+hs+'">'
    +'<span class="prefix"'+prefixSty+'></span>'
    +'<span class="content"'+contentExtra+contentSty+'>'+text+'</span>'
    +'<span class="suffix"'+sufSty+'></span>'
    +suffixExtra+'</h'+level+'>';
}

function pHtml(text, sk){
  return '<p data-tool="https://gitee.com/cloud-lumiere/typesetting" style="'+getStyle(sk,'p')+'">'+text+'</p>';
}
function strongHtml(text, sk){
  return '<strong style="'+getStyle(sk,'strong')+'">'+text+'</strong>';
}
function emHtml(text, sk){
  return '<em style="'+getStyle(sk,'em')+'">'+text+'</em>';
}
function codeHtml(text, sk){
  return '<code style="'+getStyle(sk,'codespan')+'">'+text+'</code>';
}
function preHtml(text, lang, sk){
  return '<pre class="custom" data-tool="https://gitee.com/cloud-lumiere/typesetting" style="'+getStyle(sk,'codePre')+'"><code class="hljs" style="'+getStyle(sk,'code')+'">'+text+'</code></pre>';
}
function ulHtml(body, sk){
  return '<ul data-tool="https://gitee.com/cloud-lumiere/typesetting" style="'+getStyle(sk,'ul')+'">'+body+'</ul>';
}
function olHtml(body, sk){
  return '<ol data-tool="https://gitee.com/cloud-lumiere/typesetting" style="'+getStyle(sk,'ol')+'">'+body+'</ol>';
}
function liHtml(text, sk){
  return '<li><section style="'+getStyle(sk,'liSection')+'">'+text+'</section></li>';
}
function bqHtml(text, sk){
  return '<blockquote data-tool="https://gitee.com/cloud-lumiere/typesetting" style="'+getStyle(sk,'blockquote')+'"><p style="'+getStyle(sk,'blockquoteP')+'">'+text+'</p></blockquote>';
}
function hrHtml(sk){
  return '<hr style="'+getStyle(sk,'hr')+'">';
}

function buildNestedList(items, sk){
  var html = '';
  var stack = [];
  var liOpen = false;
  function closeLi(){ if (liOpen) { html += '</li>'; liOpen = false; } }
  for (var n=0; n<items.length; n++){
    var item = items[n];
    var depth = item.indent;
    while (stack.length>0 && stack[stack.length-1].indent>depth){
      closeLi();
      var prev = stack.pop();
      html += '</'+(prev.ordered?'ol':'ul')+'>';
    }
    if (stack.length>0 && stack[stack.length-1].indent===depth && stack[stack.length-1].ordered!==item.ordered){
      closeLi();
      var prev = stack.pop();
      html += '</'+(prev.ordered?'ol':'ul')+'>';
    }
    if (stack.length===0 || stack[stack.length-1].indent<depth){
      var tag = item.ordered?'ol':'ul';
      stack.push({indent:depth, ordered:item.ordered});
      html += '<'+tag+' data-tool="https://gitee.com/cloud-lumiere/typesetting" style="'+getStyle(sk,tag)+'">';
    } else {
      closeLi();
    }
    html += '<li><section style="'+getStyle(sk,'liSection')+'">'+processInline(item.text, sk)+'</section>';
    liOpen = true;
  }
  closeLi();
  while (stack.length>0){
    var prev = stack.pop();
    html += '</'+(prev.ordered?'ol':'ul')+'>';
  }
  return html;
}

function wrapContainer(inner, sk){
  return '<section id="nice" data-tool="markdown\u7F16\u8F91\u5668" data-website="https://gitee.com/cloud-lumiere/typesetting" style="'+getStyle(sk,'container')+'">'+inner+'</section>';
}

function thHtml(text, sk){
  return '<th style="'+getStyle(sk,'th')+'">'+text+'</th>';
}
function tdHtml(text, sk){
  return '<td style="'+getStyle(sk,'td')+'">'+text+'</td>';
}
function tableHtml(headHtml, bodyHtml, sk){
  return '<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:16px">'
    +'<table style="'+getStyle(sk,'table')+'"><thead>'+headHtml+'</thead><tbody>'+bodyHtml+'</tbody></table></div>';
}

function processInline(text, sk){
  var out = '', i = 0;
  while (i < text.length){
    if (text.substr(i,3) === '***'){
      var end = text.indexOf('***', i+3);
      if (end > i+3){
        out += strongHtml(emHtml(processLeaf(text.substring(i+3,end), sk), sk), sk);
        i = end + 3; continue;
      }
    }
    if (text.substr(i,2) === '**'){
      var end = text.indexOf('**', i+2);
      if (end > i+2){
        out += strongHtml(processBoldInner(text.substring(i+2,end), sk), sk);
        i = end + 2; continue;
      }
    }
    if (text[i] === '*'){
      var end2 = text.indexOf('*', i+1);
      if (end2 > i+1 && text[end2+1] !== '*'){
        out += emHtml(processItalicInner(text.substring(i+1,end2), sk), sk);
        i = end2 + 1; continue;
      }
    }
    if (text[i] === '`'){
      var end3 = text.indexOf('`', i+1);
      if (end3 > i+1){
        out += codeHtml(escapeHtml(text.substring(i+1,end3)), sk);
        i = end3 + 1; continue;
      }
    }
    if (text.substr(i,12) === 'MATH_INLINE_'){
      var ei = text.indexOf('_END', i);
      if (ei > i){ out += text.substring(i, ei+4); i = ei+4; continue; }
    }
    if (text.substr(i,11) === 'MATH_BLOCK_'){
      var ei2 = text.indexOf('_END', i);
      if (ei2 > i){ out += text.substring(i, ei2+4); i = ei2+4; continue; }
    }
    out += escapeHtml(text[i]);
    i++;
  }
  return out;
}

function processBoldInner(text, sk){
  var out = '', i = 0;
  while (i < text.length){
    if (text[i] === '*'){
      var end = text.indexOf('*', i+1);
      if (end > i+1 && text[end+1] !== '*'){
        out += emHtml(processLeaf(text.substring(i+1,end), sk), sk);
        i = end + 1; continue;
      }
    }
    if (text[i] === '`'){
      var end2 = text.indexOf('`', i+1);
      if (end2 > i+1){ out += codeHtml(escapeHtml(text.substring(i+1,end2)), sk); i = end2+1; continue; }
    }
    if (text.substr(i,12) === 'MATH_INLINE_'){ var e=text.indexOf('_END',i); if(e>i){ out+=text.substring(i,e+4); i=e+4; continue; }}
    if (text.substr(i,11) === 'MATH_BLOCK_'){ var e2=text.indexOf('_END',i); if(e2>i){ out+=text.substring(i,e2+4); i=e2+4; continue; }}
    out += escapeHtml(text[i]); i++;
  }
  return out;
}

function processItalicInner(text, sk){
  var out = '', i = 0;
  while (i < text.length){
    if (text[i] === '`'){
      var end = text.indexOf('`', i+1);
      if (end > i+1){ out += codeHtml(escapeHtml(text.substring(i+1,end)), sk); i = end+1; continue; }
    }
    if (text.substr(i,12) === 'MATH_INLINE_'){ var e=text.indexOf('_END',i); if(e>i){ out+=text.substring(i,e+4); i=e+4; continue; }}
    if (text.substr(i,11) === 'MATH_BLOCK_'){ var e2=text.indexOf('_END',i); if(e2>i){ out+=text.substring(i,e2+4); i=e2+4; continue; }}
    out += escapeHtml(text[i]); i++;
  }
  return out;
}

function processLeaf(text, sk){
  var out = '', i = 0;
  while (i < text.length){
    if (text[i] === '`'){
      var end = text.indexOf('`', i+1);
      if (end > i+1){ out += codeHtml(escapeHtml(text.substring(i+1,end)), sk); i = end+1; continue; }
    }
    if (text.substr(i,12) === 'MATH_INLINE_'){ var e=text.indexOf('_END',i); if(e>i){ out+=text.substring(i,e+4); i=e+4; continue; }}
    if (text.substr(i,11) === 'MATH_BLOCK_'){ var e2=text.indexOf('_END',i); if(e2>i){ out+=text.substring(i,e2+4); i=e2+4; continue; }}
    out += escapeHtml(text[i]); i++;
  }
  return out;
}

function convertMarkdown(md, sk){
  mathInlineArr = []; mathBlockArr = []; mermaidArr = [];

  var processed = md
    .replace(/\$\$([\s\S]*?)\$\$/g, function(_, t){
      var idx = mathBlockArr.length;
      mathBlockArr.push(t.trim());
      return 'MATH_BLOCK_'+idx+'_END';
    })
    .replace(/\$([^\n$]*?)\$/g, function(_, t){
      var idx = mathInlineArr.length;
      mathInlineArr.push(t.trim());
      return 'MATH_INLINE_'+idx+'_END';
    });

  var lines = processed.split('\n');
  var html = '';
  var i = 0;

  function blank(l){ return l.trim() === ''; }

  while (i < lines.length){
    if (blank(lines[i])){ i++; continue; }

    var line = lines[i];

    var hm = line.match(/^(#{1,6})\s+(.+)$/);
    if (hm){
      html += headingHtml(hm[1].length, processInline(hm[2], sk), sk) + '\n';
      i++; continue;
    }

    var mm = line.match(/^(\s*)```mermaid\s*$/);
    if (mm){
      var mindent = mm[1], mlines = [];
      i++;
      while (i < lines.length && lines[i].trim().indexOf('```') !== 0){
        var mline = lines[i];
        if (mindent && mline.indexOf(mindent) === 0) mline = mline.substring(mindent.length);
        mlines.push(mline);
        i++;
      }
      i++;
      var mermaidIdx = mermaidArr.length;
      var diagramSrc = mlines.join('\n');
      mermaidArr.push(diagramSrc);
      html += '<div class="mermaid-wrapper" data-mermaid-idx="'+mermaidIdx+'" style="'+getStyle(sk,'mermaid')+'"><pre style="font-size:12px;text-align:left;margin:0;white-space:pre-wrap;word-break:break-all;color:#999">'+escapeHtml(diagramSrc)+'</pre></div>\n';
      continue;
    }

    var fm = line.match(/^(\s*)```(\w*)\s*$/);
    if (fm){
      var indent = fm[1], lang = fm[2], clines = [];
      i++;
      while (i < lines.length && lines[i].trim().indexOf('```') !== 0){
        var cline = lines[i];
        if (indent && cline.indexOf(indent) === 0) cline = cline.substring(indent.length);
        clines.push(cline);
        i++;
      }
      i++;
      html += preHtml(escapeHtml(clines.join('\n')), lang, sk) + '\n';
      continue;
    }

    if (line[0] === '>'){
      var bqlines = [];
      while (i < lines.length && lines[i][0] === '>'){
        bqlines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      html += bqHtml(processInline(bqlines.join('<br>'), sk), sk) + '\n';
      continue;
    }

    if (/^\s*([-*_])\1{2,}\s*$/.test(line)){
      html += hrHtml(sk) + '\n';
      i++; continue;
    }

    if (/^\s*([-*+]|\d+\.)\s+/.test(line)){
      var items = [];
      while (i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])){
        var raw = lines[i];
        var indentLvl = raw.match(/^(\s*)/)[1].length;
        var trimmed = raw.trim();
        var isOrdered = /^\d+\.\s+/.test(trimmed);
        var text = trimmed.replace(/^([-*+]|\d+\.)\s+/, '');
        items.push({ indent: indentLvl, text: text, ordered: isOrdered });
        i++;
      }
      html += buildNestedList(items, sk) + '\n';
      continue;
    }

    if (line.indexOf('MATH_BLOCK_') >= 0 && /^\s*MATH_BLOCK_\d+_END\s*$/.test(line)){
      html += line.trim() + '\n';
      i++; continue;
    }

    var pipeMatch = line.match(/^\|(.+)\|$/);
    if (pipeMatch && i+1 < lines.length && /^\|[-:| ]+\|$/.test(lines[i+1])){
      var hCells = pipeMatch[1].split('|');
      var headHtml = '<tr>';
      for (var hi=0; hi<hCells.length; hi++) headHtml += thHtml(processInline(hCells[hi].trim(), sk), sk);
      headHtml += '</tr>';
      i += 2;
      var bodyHtml = '';
      var rowMatch;
      while (i < lines.length && (rowMatch = lines[i].match(/^\|(.+)\|$/))){
        var cells = rowMatch[1].split('|');
        bodyHtml += '<tr>';
        for (var ci=0; ci<cells.length; ci++) bodyHtml += tdHtml(processInline(cells[ci].trim(), sk), sk);
        bodyHtml += '</tr>';
        i++;
      }
      html += tableHtml(headHtml, bodyHtml, sk) + '\n';
      continue;
    }

    var plines = [];
    while (i < lines.length && !blank(lines[i])
      && lines[i][0] !== '#' && !/^\s*```/.test(lines[i])
      && lines[i][0] !== '>' && !/^\s*[-*+]\s+/.test(lines[i])
      && !/^\s*\d+\.\s+/.test(lines[i])
      && !/^\s*([-*_])\1{2,}\s*$/.test(lines[i])
      && !/^\s*MATH_BLOCK_\d+_END\s*$/.test(lines[i])){
      plines.push(lines[i]);
      i++;
    }
    if (plines.length){
      var ptext = '';
      for (var pi=0; pi<plines.length; pi++){
        var line = plines[pi];
        var hasBr = / {2,}$/.test(line);
        ptext += processInline(line.replace(/ {2,}$/, ''), sk);
        if (hasBr) ptext += '<br>';
        if (pi < plines.length-1) ptext += '\n';
      }
      html += pHtml(ptext, sk) + '\n';
    } else {
      i++;
    }
  }

  return html;
}

function replaceMath(html, sk){
  for (var j=0; j<mathInlineArr.length; j++)
    html = html.replace('MATH_INLINE_'+j+'_END', renderInlineMath(mathInlineArr[j], sk));
  for (var k=0; k<mathBlockArr.length; k++)
    html = html.replace('MATH_BLOCK_'+k+'_END', renderBlockMath(mathBlockArr[k], sk));
  return html;
}
