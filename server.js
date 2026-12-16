// Zero-dependency static server. Usage: node server.js [port]
const http=require('http'),fs=require('fs'),path=require('path');
const port=process.argv[2]||process.env.PORT||8080;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.md':'text/markdown; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html';
  const file=path.join(__dirname,p);
  if(!file.startsWith(__dirname)){res.writeHead(403);return res.end('Forbidden');}
  fs.readFile(file,(e,d)=>{ if(e){res.writeHead(404);return res.end('Not found');}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'}); res.end(d); });
}).listen(port,()=>console.log('Running at http://localhost:'+port));
