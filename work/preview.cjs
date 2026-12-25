const fs=require('node:fs')
const http=require('node:http')
const path=require('node:path')
const port = Number(process.argv[2] || 4186)
http.createServer((req,res)=>{
 if(req.url!=='/'){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'})
 fs.createReadStream(path.join(__dirname,'../outputs/Solidity Quest.html')).pipe(res)
}).listen(port,'127.0.0.1',()=>console.log('Solidity Quest running at http://127.0.0.1:'+port+'/'))

