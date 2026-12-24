var STYLES = {
  style1: {
    container:'font-size:15.5px;color:#2b2b2b;padding:24px 0;line-height:1.8;letter-spacing:0.4px;word-break:break-word;word-wrap:break-word;text-align:justify;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",Optima,Georgia,sans-serif',
    p:'font-size:15.5px;margin:0 0 14px 0;line-height:1.85;color:#2b2b2b',
    strong:'font-weight:600;color:#111827',
    em:'font-style:italic;color:#4b5563',
    codespan:'font-size:13.5px;padding:2px 6px;border-radius:4px;margin:0 2px;color:#2c5282;background-color:#edf2f7;font-family:"SFMono-Regular",Consolas,Monaco,Menlo,monospace;word-break:break-all',
    codePre:'margin:16px 0;padding:0',
    code:'display:block;overflow-x:auto;white-space:pre;padding:14px 16px;color:#1f2937;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;font-family:"SFMono-Regular",Consolas,Monaco,Menlo,monospace;font-size:13px;line-height:1.65;-webkit-overflow-scrolling:touch',
    ul:'margin:10px 0 14px 0;padding-left:22px;color:#2b2b2b;list-style-type:disc',
    ol:'margin:10px 0 14px 0;padding-left:22px;color:#2b2b2b;list-style-type:decimal',
    liSection:'margin:5px 0;line-height:1.8;text-align:left;color:#2b2b2b;font-weight:400',
    blockquote:'display:block;margin:18px 0;padding:12px 16px;border-left:3.5px solid #3b5998;background:#f6f8fb;border-radius:0 6px 6px 0;color:#4b5563',
    blockquoteP:'font-size:14.5px;margin:0;color:#4b5563;line-height:1.8',
    headings:{
      h1:'margin:28px 0 16px 0;font-weight:700;color:#111827;font-size:22px;line-height:1.4;padding-bottom:10px;border-bottom:1.5px solid #e5e7eb',
      h2:'margin:26px 0 14px 0;font-weight:700;color:#1f2937;font-size:18.5px;line-height:1.4;padding:4px 0 4px 12px;border-left:3.5px solid #3b5998;background:linear-gradient(90deg,#f3f6fb,transparent)',
      h3:'margin:22px 0 10px 0;font-weight:600;color:#1f2937;font-size:16.5px;line-height:1.45',
      h4:'margin:18px 0 8px 0;font-weight:600;color:#374151;font-size:15.5px;line-height:1.45',
      h5:'margin:16px 0 6px 0;font-weight:600;color:#4b5563;font-size:15px;line-height:1.45',
      h6:'margin:14px 0 6px 0;font-weight:600;color:#6b7280;font-size:14px;line-height:1.45'
    },
    suffixHidden:{h1:true,h2:true,h3:true,h4:true,h5:true,h6:true},
    hr:'border:none;border-top:1px solid #e5e7eb;margin:24px 0',
    mermaid:'overflow-x:auto;text-align:center;margin:18px 0;padding:12px;background:#f8fafc;border:1px solid #edf2f7;border-radius:8px'
  },
  style2: {
    container:'font-size:15.5px;color:#24292f;padding:24px 0;line-height:1.75;letter-spacing:0.2px;word-break:break-word;word-wrap:break-word;text-align:justify;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",Helvetica,Arial,sans-serif',
    p:'font-size:15.5px;margin:0 0 14px 0;line-height:1.75;color:#24292f',
    strong:'font-weight:600;color:#1f2328',
    em:'font-style:italic;color:#57606a',
    codespan:'font-size:13.5px;padding:2px 6px;border-radius:5px;margin:0 2px;color:#cf222e;background-color:#eff1f3;font-family:ui-monospace,"SFMono-Regular",Consolas,Monaco,Menlo,monospace;word-break:break-all',
    codePre:'margin:16px 0;padding:0',
    code:'display:block;overflow-x:auto;white-space:pre;padding:14px 16px;color:#24292f;background:#f6f8fa;border:1px solid #d0d7de;border-radius:6px;font-family:ui-monospace,"SFMono-Regular",Consolas,Monaco,Menlo,monospace;font-size:13px;line-height:1.6;-webkit-overflow-scrolling:touch',
    ul:'margin:8px 0 14px 0;padding-left:24px;color:#24292f;list-style-type:disc',
    ol:'margin:8px 0 14px 0;padding-left:24px;color:#24292f;list-style-type:decimal',
    liSection:'margin:4px 0;line-height:1.75;text-align:left;color:#24292f;font-weight:400',
    blockquote:'display:block;margin:16px 0;padding:10px 16px;border-left:3.5px solid #d0d7de;background:#f6f8fa;border-radius:0 6px 6px 0;color:#57606a',
    blockquoteP:'font-size:14.5px;margin:0;color:#57606a;line-height:1.75',
    headings:{
      h1:'margin:28px 0 16px 0;font-weight:600;color:#1f2328;font-size:22px;line-height:1.35;padding-bottom:8px;border-bottom:1px solid #d8dee4',
      h2:'margin:24px 0 14px 0;font-weight:600;color:#1f2328;font-size:19px;line-height:1.35;padding-bottom:6px;border-bottom:1px solid #d8dee4',
      h3:'margin:20px 0 10px 0;font-weight:600;color:#1f2328;font-size:16.5px;line-height:1.4',
      h4:'margin:18px 0 8px 0;font-weight:600;color:#24292f;font-size:15.5px;line-height:1.4',
      h5:'margin:16px 0 6px 0;font-weight:600;color:#57606a;font-size:14.5px;line-height:1.4',
      h6:'margin:14px 0 6px 0;font-weight:600;color:#6e7781;font-size:14px;line-height:1.4'
    },
    suffixHidden:{h1:true,h2:true,h3:true,h4:true,h5:true,h6:true},
    hr:'border:none;border-top:1px solid #d8dee4;margin:24px 0',
    mermaid:'overflow-x:auto;text-align:center;margin:18px 0;padding:12px;background:#f6f8fa;border:1px solid #d8dee4;border-radius:6px'
  },
  style3: {
    container:'font-size:15.5px;color:#332d2b;padding:24px 0;line-height:1.85;letter-spacing:0.4px;word-break:break-word;word-wrap:break-word;text-align:justify;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',
    p:'font-size:15.5px;margin:0 0 14px 0;line-height:1.85;color:#332d2b',
    strong:'font-weight:600;color:#c94432',
    em:'font-style:italic;color:#7a5b55',
    codespan:'font-size:13.5px;padding:2px 6px;border-radius:4px;margin:0 2px;color:#d14938;background-color:#fff1ee;font-family:"SFMono-Regular",Consolas,Monaco,Menlo,monospace;word-break:break-all',
    codePre:'margin:16px 0;padding:0',
    code:'display:block;overflow-x:auto;white-space:pre;padding:14px 16px;color:#3b2f2f;background:#fff8f6;border:1px solid #f7dcd6;border-radius:8px;font-family:"SFMono-Regular",Consolas,Monaco,Menlo,monospace;font-size:13px;line-height:1.65;-webkit-overflow-scrolling:touch',
    ul:'margin:10px 0 14px 0;padding-left:22px;color:#332d2b;list-style-type:disc',
    ol:'margin:10px 0 14px 0;padding-left:22px;color:#332d2b;list-style-type:decimal',
    liSection:'margin:5px 0;line-height:1.85;text-align:left;color:#332d2b;font-weight:400',
    blockquote:'display:block;margin:18px 0;padding:12px 16px;border-left:3.5px solid #e05a47;background:#fff6f4;border-radius:0 8px 8px 0;color:#5c4540',
    blockquoteP:'font-size:14.5px;margin:0;color:#5c4540;line-height:1.8',
    headings:{
      h1:'margin:28px 0 18px 0;font-weight:700;color:#2b1f1d;font-size:22px;line-height:1.4;padding-bottom:10px;border-bottom:2px solid #e05a47',
      h2:'margin:28px 0 14px 0;font-weight:600;color:#2b1f1d;font-size:17px;line-height:1.4;border-bottom:1.5px solid #f3cfc8',
      h3:'margin:22px 0 10px 0;font-weight:600;color:#c94432;font-size:16.5px;line-height:1.45',
      h4:'margin:18px 0 8px 0;font-weight:600;color:#4a3531;font-size:15.5px;line-height:1.45',
      h5:'margin:16px 0 6px 0;font-weight:600;color:#6e524c;font-size:14.5px;line-height:1.45',
      h6:'margin:14px 0 6px 0;font-weight:600;color:#8c6d67;font-size:14px;line-height:1.45'
    },
    h2ContentStyle:'display:inline-block;font-weight:600;background:#e05a47;color:#ffffff;padding:4px 14px;border-radius:6px 6px 0 0;font-size:16px;line-height:1.4',
    suffixHidden:{h1:true,h2:true,h3:true,h4:true,h5:true,h6:true},
    hr:'border:none;border-top:1px solid #f3d5cf;margin:24px 0',
    mermaid:'overflow-x:auto;text-align:center;margin:18px 0;padding:12px;background:#fff8f6;border:1px solid #f7dcd6;border-radius:8px'
  },
  style4: {
    container:'font-size:15.5px;color:#1e293b;padding:24px 0;line-height:1.8;letter-spacing:0.3px;word-break:break-word;word-wrap:break-word;text-align:justify;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',
    p:'font-size:15.5px;margin:0 0 14px 0;line-height:1.8;color:#1e293b',
    strong:'font-weight:600;color:#1d4ed8',
    em:'font-style:italic;color:#475569',
    codespan:'font-size:13.5px;padding:2px 6px;border-radius:4px;margin:0 2px;color:#1d4ed8;background-color:#eff6ff;font-family:"SFMono-Regular",Consolas,Monaco,Menlo,monospace;word-break:break-all',
    codePre:'margin:16px 0;padding:0',
    code:'display:block;overflow-x:auto;white-space:pre;padding:15px 16px;color:#e2e8f0;background:#0f172a;border:1px solid #1e293b;border-radius:8px;font-family:"SFMono-Regular",Consolas,Monaco,Menlo,monospace;font-size:13px;line-height:1.65;-webkit-overflow-scrolling:touch',
    ul:'margin:10px 0 14px 0;padding-left:22px;color:#1e293b;list-style-type:disc',
    ol:'margin:10px 0 14px 0;padding-left:22px;color:#1e293b;list-style-type:decimal',
    liSection:'margin:5px 0;line-height:1.8;text-align:left;color:#1e293b;font-weight:400',
    blockquote:'display:block;margin:18px 0;padding:12px 16px;border-left:4px solid #2563eb;background:#f0f7ff;border-radius:0 8px 8px 0;color:#334155',
    blockquoteP:'font-size:14.5px;margin:0;color:#334155;line-height:1.8',
    headings:{
      h1:'margin:28px 0 16px 0;font-weight:700;color:#0f172a;font-size:22px;line-height:1.4;padding-bottom:10px;border-bottom:2px solid #2563eb',
      h2:'margin:26px 0 14px 0;font-weight:600;color:#1e40af;font-size:18px;line-height:1.4;padding:6px 12px;border-left:4px solid #2563eb;background:#eff6ff;border-radius:0 6px 6px 0',
      h3:'margin:22px 0 10px 0;font-weight:600;color:#1d4ed8;font-size:16.5px;line-height:1.45',
      h4:'margin:18px 0 8px 0;font-weight:600;color:#1e293b;font-size:15.5px;line-height:1.45',
      h5:'margin:16px 0 6px 0;font-weight:600;color:#334155;font-size:14.5px;line-height:1.45',
      h6:'margin:14px 0 6px 0;font-weight:600;color:#64748b;font-size:14px;line-height:1.45'
    },
    suffixHidden:{h1:true,h2:true,h3:true,h4:true,h5:true,h6:true},
    hr:'border:none;border-top:1px solid #bfdbfe;margin:24px 0',
    mermaid:'overflow-x:auto;text-align:center;margin:18px 0;padding:12px;background:#f8fbff;border:1px solid #dbeafe;border-radius:8px'
  },
  style5: {
    container:'font-size:15.5px;color:#1f2937;padding:24px 0;line-height:1.8;letter-spacing:0.3px;word-break:break-word;word-wrap:break-word;text-align:justify;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',
    p:'font-size:15.5px;margin:0 0 14px 0;line-height:1.8;color:#1f2937',
    strong:'font-weight:700;color:#0f766e',
    em:'font-style:italic;color:#64748b',
    codespan:'font-size:13px;padding:2px 7px;border-radius:4px;margin:0 2px;color:#0f766e;background-color:#f0fdfa;border:1px solid #ccfbf1;font-family:"Cascadia Code","Fira Code","JetBrains Mono",Consolas,Monaco,monospace;word-break:break-all',
    codePre:'margin:16px 0;padding:0',
    code:'display:block;overflow-x:auto;white-space:pre;padding:16px;color:#e5e7eb;background:#111827;border:1px solid #374151;border-radius:8px;font-family:"Cascadia Code","Fira Code","JetBrains Mono",Consolas,Monaco,monospace;font-size:13px;line-height:1.65;-webkit-overflow-scrolling:touch',
    ul:'margin:10px 0 14px 0;padding-left:22px;color:#1f2937;list-style-type:square',
    ol:'margin:10px 0 14px 0;padding-left:22px;color:#1f2937;list-style-type:decimal',
    liSection:'margin:5px 0;line-height:1.8;text-align:left;color:#1f2937;font-weight:400',
    blockquote:'display:block;margin:18px 0;padding:12px 16px;border-left:4px solid #14b8a6;background:#111827;border-radius:0 8px 8px 0;color:#d1d5db',
    blockquoteP:'font-size:14.5px;margin:0;color:#e5e7eb;line-height:1.75',
    headings:{
      h1:'margin:28px 0 18px 0;font-weight:700;color:#111827;font-size:22px;line-height:1.4;padding-bottom:10px;border-bottom:2px solid #0d9488',
      h2:'margin:26px 0 14px 0;font-weight:600;color:#111827;font-size:17px;line-height:1.4;border-bottom:1.5px solid #99f6e4',
      h3:'margin:22px 0 10px 0;font-weight:600;color:#0f766e;font-size:16.5px;line-height:1.45',
      h4:'margin:18px 0 8px 0;font-weight:600;color:#374151;font-size:15.5px;line-height:1.45',
      h5:'margin:16px 0 6px 0;font-weight:600;color:#4b5563;font-size:14.5px;line-height:1.45',
      h6:'margin:14px 0 6px 0;font-weight:600;color:#6b7280;font-size:14px;line-height:1.45'
    },
    h2ContentStyle:'display:inline-block;font-weight:600;background:#111827;color:#5eead4;padding:4px 14px;border-radius:6px 6px 0 0;font-size:15.5px;line-height:1.4;font-family:"Cascadia Code","Fira Code",Consolas,"PingFang SC",sans-serif',
    suffixHidden:{h1:true,h2:true,h3:true,h4:true,h5:true,h6:true},
    hr:'border:none;border-top:1px solid #cbd5e1;margin:24px 0',
    mermaid:'overflow-x:auto;text-align:center;margin:18px 0;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px'
  },
  style6: {
    container:'font-size:16px;color:#2f241f;padding:26px 0;line-height:1.85;letter-spacing:0.8px;word-break:break-word;word-wrap:break-word;text-align:justify;font-family:"Noto Serif CJK SC","Source Han Serif SC","Songti SC",Optima,Georgia,Cambria,"Times New Roman",serif',
    p:'font-size:16px;margin:0 0 16px 0;line-height:1.9;color:#2f241f',
    strong:'font-weight:700;color:#9e2a2b',
    em:'font-style:italic;color:#7c4d3a',
    codespan:'font-size:13.5px;padding:2px 6px;border-radius:3px;margin:0 2px;color:#9e2a2b;background-color:#faf2ed;font-family:Consolas,Monaco,Menlo,monospace;word-break:break-all',
    codePre:'margin:16px 0;padding:0',
    code:'display:block;overflow-x:auto;white-space:pre;padding:14px 16px;color:#3d2b24;background:#fbf8f3;border:1px solid #eadbc8;border-radius:6px;font-family:Consolas,Monaco,Menlo,monospace;font-size:13px;line-height:1.65;-webkit-overflow-scrolling:touch',
    ul:'margin:10px 0 16px 0;padding-left:22px;color:#2f241f;list-style-type:disc',
    ol:'margin:10px 0 16px 0;padding-left:22px;color:#2f241f;list-style-type:decimal',
    liSection:'margin:6px 0;line-height:1.85;text-align:left;color:#2f241f;font-weight:400',
    blockquote:'display:block;margin:20px 0;padding:14px 18px;border-left:3px solid #9e2a2b;background:#fbf8f3;border-radius:0 6px 6px 0;color:#5c463c',
    blockquoteP:'font-size:15px;margin:0;color:#5c463c;line-height:1.85',
    headings:{
      h1:'margin:30px 0 18px 0;font-weight:700;color:#8c1d18;font-size:23px;line-height:1.4;text-align:center;padding-bottom:12px;border-bottom:1.5px solid #d9b8a6',
      h2:'margin:28px 0 14px 0;font-weight:700;color:#8c1d18;font-size:18px;line-height:1.4;border-bottom:1px solid #e6cdb9',
      h3:'margin:22px 0 10px 0;font-weight:600;color:#9e2a2b;font-size:17px;line-height:1.45',
      h4:'margin:18px 0 8px 0;font-weight:600;color:#6e3b32;font-size:16px;line-height:1.45',
      h5:'margin:16px 0 6px 0;font-weight:600;color:#7c4d3a;font-size:15px;line-height:1.45',
      h6:'margin:14px 0 6px 0;font-weight:600;color:#8d6e63;font-size:14.5px;line-height:1.45'
    },
    h2ContentStyle:'display:inline-block;font-weight:600;background:#9e2a2b;color:#fffbf5;padding:4px 14px;border-radius:4px 4px 0 0;font-size:16px;line-height:1.4',
    suffixHidden:{h1:true,h2:true,h3:true,h4:true,h5:true,h6:true},
    hr:'border:none;border-top:1px solid #e6d5c3;margin:26px 0',
    mermaid:'overflow-x:auto;text-align:center;margin:18px 0;padding:12px;background:#fbf8f3;border:1px solid #eadbc8;border-radius:6px'
  },
  style7: {
    container:'font-size:16px;color:#263238;padding:26px 0;line-height:1.85;letter-spacing:0.4px;word-break:break-word;word-wrap:break-word;text-align:justify;font-family:Georgia,Cambria,"Noto Serif CJK SC","Source Han Serif SC","PingFang SC","Microsoft YaHei",serif',
    p:'font-size:16px;margin:0 0 15px 0;line-height:1.88;color:#263238',
    strong:'font-weight:600;color:#1b4332',
    em:'font-style:italic;color:#52796f',
    codespan:'font-size:13.5px;padding:2px 6px;border-radius:4px;margin:0 2px;color:#2d6a4f;background-color:#eaf4ee;font-family:Consolas,Monaco,Menlo,monospace;word-break:break-all',
    codePre:'margin:16px 0;padding:0',
    code:'display:block;overflow-x:auto;white-space:pre;padding:15px 16px;color:#263238;background:#f3f8f5;border:1px solid #d8e6de;border-radius:8px;font-family:Consolas,Monaco,Menlo,monospace;font-size:13px;line-height:1.65;-webkit-overflow-scrolling:touch',
    ul:'margin:10px 0 15px 0;padding-left:22px;color:#263238;list-style-type:disc',
    ol:'margin:10px 0 15px 0;padding-left:22px;color:#263238;list-style-type:decimal',
    liSection:'margin:5px 0;line-height:1.85;text-align:left;color:#263238;font-weight:400',
    blockquote:'display:block;margin:20px 0;padding:14px 18px;border-left:3.5px solid #40916c;background:#f3f8f5;border-radius:0 8px 8px 0;color:#425c51',
    blockquoteP:'font-size:15px;margin:0;color:#425c51;line-height:1.82',
    headings:{
      h1:'margin:30px 0 18px 0;font-weight:700;color:#1b4332;font-size:22px;line-height:1.4;padding-bottom:10px;border-bottom:1.5px solid #b7d3c4',
      h2:'margin:26px 0 14px 0;font-weight:600;color:#1b4332;font-size:18.5px;line-height:1.4;padding-left:12px;border-left:3.5px solid #2d6a4f',
      h3:'margin:22px 0 10px 0;font-weight:600;color:#2d6a4f;font-size:16.5px;line-height:1.45',
      h4:'margin:18px 0 8px 0;font-weight:600;color:#354f52;font-size:15.5px;line-height:1.45',
      h5:'margin:16px 0 6px 0;font-weight:600;color:#52796f;font-size:15px;line-height:1.45',
      h6:'margin:14px 0 6px 0;font-weight:600;color:#6c8b7f;font-size:14px;line-height:1.45'
    },
    suffixHidden:{h1:true,h2:true,h3:true,h4:true,h5:true,h6:true},
    hr:'border:none;border-top:1px solid #d8e6de;margin:26px 0',
    mermaid:'overflow-x:auto;text-align:center;margin:18px 0;padding:12px;background:#f3f8f5;border:1px solid #d8e6de;border-radius:8px'
  },
  style8: {
    container:'font-size:15.5px;color:#262626;padding:28px 0;line-height:1.9;letter-spacing:0.6px;word-break:break-word;word-wrap:break-word;text-align:justify;font-family:"Helvetica Neue",Helvetica,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",Arial,sans-serif',
    p:'font-size:15.5px;margin:0 0 16px 0;line-height:1.9;color:#262626',
    strong:'font-weight:600;color:#0a0a0a',
    em:'font-style:italic;color:#525252',
    codespan:'font-size:13px;padding:2px 6px;border-radius:3px;margin:0 2px;color:#171717;background-color:#f3f3f3;font-family:Consolas,Monaco,Menlo,monospace;word-break:break-all',
    codePre:'margin:18px 0;padding:0',
    code:'display:block;overflow-x:auto;white-space:pre;padding:16px;color:#262626;background:#f8f8f8;border:1px solid #ebebeb;border-radius:4px;font-family:Consolas,Monaco,Menlo,monospace;font-size:13px;line-height:1.7;-webkit-overflow-scrolling:touch',
    ul:'margin:10px 0 16px 0;padding-left:22px;color:#262626;list-style-type:circle',
    ol:'margin:10px 0 16px 0;padding-left:22px;color:#262626;list-style-type:decimal',
    liSection:'margin:6px 0;line-height:1.9;text-align:left;color:#262626;font-weight:400',
    blockquote:'display:block;margin:22px 0;padding:14px 18px;border-left:2px solid #a3a3a3;background:#f8f8f8;color:#525252',
    blockquoteP:'font-size:14.5px;margin:0;color:#525252;line-height:1.85',
    headings:{
      h1:'margin:32px 0 20px 0;font-weight:600;color:#111111;font-size:23px;line-height:1.4;letter-spacing:1.2px;text-align:center;padding-bottom:12px;border-bottom:1px solid #e5e5e5',
      h2:'margin:28px 0 14px 0;font-weight:600;color:#111111;font-size:18.5px;line-height:1.4;letter-spacing:0.6px;padding-left:10px;border-left:2.5px solid #171717',
      h3:'margin:24px 0 10px 0;font-weight:600;color:#262626;font-size:16.5px;line-height:1.45',
      h4:'margin:20px 0 8px 0;font-weight:500;color:#404040;font-size:15.5px;line-height:1.45',
      h5:'margin:16px 0 6px 0;font-weight:500;color:#525252;font-size:14.5px;line-height:1.45',
      h6:'margin:14px 0 6px 0;font-weight:500;color:#737373;font-size:14px;line-height:1.45'
    },
    suffixHidden:{h1:true,h2:true,h3:true,h4:true,h5:true,h6:true},
    hr:'border:none;border-top:1px solid #eaeaea;margin:28px 0',
    mermaid:'overflow-x:auto;text-align:center;margin:18px 0;padding:12px;background:#fafafa;border:1px solid #ebebeb;border-radius:4px'
  }
};

var TABLE_STYLES = {
  style1:{table:'border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px;color:#2b2b2b', th:'background:#f3f6fb;border:1px solid #dfe5ef;padding:9px 12px;font-weight:600;text-align:left;color:#1f2937', td:'border:1px solid #e5e7eb;padding:8px 12px;text-align:left;color:#2b2b2b'},
  style2:{table:'border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px;color:#24292f', th:'background:#f6f8fa;border:1px solid #d0d7de;padding:9px 12px;font-weight:600;text-align:left;color:#1f2328', td:'border:1px solid #d0d7de;padding:8px 12px;text-align:left;color:#24292f'},
  style3:{table:'border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px;color:#332d2b', th:'background:#fff3f0;border:1px solid #f3cfc8;padding:9px 12px;font-weight:600;text-align:left;color:#b83b2a', td:'border:1px solid #f5ddd8;padding:8px 12px;text-align:left;color:#332d2b'},
  style4:{table:'border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px;color:#1e293b', th:'background:#eff6ff;border:1px solid #bfdbfe;padding:9px 12px;font-weight:600;text-align:left;color:#1e40af', td:'border:1px solid #dbeafe;padding:8px 12px;text-align:left;color:#1e293b'},
  style5:{table:'border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px;color:#1f2937', th:'background:#111827;border:1px solid #374151;padding:9px 12px;font-weight:600;text-align:left;color:#5eead4', td:'background:#ffffff;border:1px solid #cbd5e1;padding:8px 12px;text-align:left;color:#1f2937'},
  style6:{table:'border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px;color:#2f241f', th:'background:#f7f0e6;border:1px solid #e2cbb4;padding:9px 12px;font-weight:600;text-align:left;color:#8c1d18', td:'border:1px solid #eadbc8;padding:8px 12px;text-align:left;color:#2f241f'},
  style7:{table:'border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px;color:#263238', th:'background:#eaf4ee;border:1px solid #c5dfd0;padding:9px 12px;font-weight:600;text-align:left;color:#1b4332', td:'border:1px solid #d8e6de;padding:8px 12px;text-align:left;color:#263238'},
  style8:{table:'border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px;color:#262626', th:'background:#f7f7f7;border:1px solid #e5e5e5;padding:9px 12px;font-weight:600;text-align:left;color:#111111', td:'border:1px solid #ebebeb;padding:8px 12px;text-align:left;color:#262626'}
};

for (var _sk in TABLE_STYLES) {
  for (var _tk in TABLE_STYLES[_sk]) {
    STYLES[_sk][_tk] = TABLE_STYLES[_sk][_tk];
  }
}
