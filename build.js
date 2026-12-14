// Same as build.py (for Macs where python3 is unavailable): index.src.html -> index.html
const fs=require('fs'),path=require('path');const r=process.argv[2]||__dirname;
const svg=fs.readFileSync(path.join(r,'assets/brand/orbit-logo-nav.svg'),'utf8');
let inner=svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1];const vb=svg.match(/viewBox="([^"]+)"/)[1];
inner=inner.split('#092D3F').join('currentColor').split('id="m"').join('id="mn"').split('url(#m)').join('url(#mn)');
const logo=`<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const foot=logo.split('id="mn"').join('id="mf"').split('url(#mn)').join('url(#mf)');
const quote=(s)=>{let o='';for(const b of Buffer.from(s,'utf8')){const c=String.fromCharCode(b);o+=/[A-Za-z0-9_.\-~\/:=() ,;]/.test(c)&&b<128?c:'%'+b.toString(16).toUpperCase().padStart(2,'0');}return o;};
let html=fs.readFileSync(path.join(r,'index.src.html'),'utf8').split('{{NAVLOGO}}').join(logo).split('{{FOOTLOGO}}').join(foot);
html=html.replace(/url\(icons\/([a-z]+\.svg)\)/g,(_,f)=>"url('data:image/svg+xml,"+quote(fs.readFileSync(path.join(r,'assets/icons',f),'utf8').trim())+"')");
// concept dashboards (HTML/CSS) from _tools/dash.js: {{DASH:bi}} etc.
const D=require(path.join(r,'_tools/dash.js'));html=html.replace(/\{\{DASH:([a-z]+)\}\}/g,(_,k)=>D[k]({}));
fs.writeFileSync(path.join(r,'index.html'),html);console.log('built',html.length);
