const h=require('http'),f=require('fs'),p=require('path'),r=p.join(__dirname,'public');
const T={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css'};
h.createServer((q,s)=>{let u=p.join(r,q.url.split('?')[0]);if(!u.startsWith(r)||!f.existsSync(u)||f.statSync(u).isDirectory())u=p.join(r,'index.html');
s.writeHead(200,{'Content-Type':T[p.extname(u)]||'text/plain'});f.createReadStream(u).pipe(s)}).listen(process.env.PORT||8080,'0.0.0.0');
