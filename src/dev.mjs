import {createServer} from 'node:http'
import {execFileSync} from 'node:child_process'
import {createReadStream, watch, statSync} from 'node:fs'
import {resolve, extname} from 'node:path'

const port=Number(process.env.PORT||4173)
const root=resolve('dist')
const build=()=>execFileSync(process.execPath,['src/build.mjs'], {
  stdio:'inherit',env:{...process.env,SITE_URL:'http://localhost:'+port}
})
build()
let timer
for(const dir of ['src','public']) watch(dir,{recursive:true},()=>{
  clearTimeout(timer)
  timer=setTimeout(()=>{ try{build()}catch{console.error('Build failed. Waiting for edits.')} },150)
})
const mime = {
  '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp',
  '.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.mp4':'video/mp4',
  '.xml':'application/xml','.vtt':'text/vtt','.txt':'text/plain'
}

createServer((req,res)=>{
  let path
  try{path = decodeURIComponent(new URL(req.url,'http://localhost').pathname)}
  catch{res.writeHead(400).end();return}
  let file=resolve(root,'.'+path)
  let status=200
  if(!file.startsWith(root+'/') && file!==root){res.writeHead(404).end();return}
  if(statSync(file,{throwIfNoEntry:false})?.isDirectory()) file+='/index.html'
  if(!statSync(file,{throwIfNoEntry:false})?.isFile()){status=404;file=root+'/404.html'}
  const {size}=statSync(file)
  const headers={'Content-Type':mime[extname(file)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache'}
  let start=0,end=size-1
  const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range)
  if(status===200 && range){
    start=Number(range[1])
    if(range[2]) end=Math.min(end,Number(range[2]))
    if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size}).end();return}
    status=206
    headers['Content-Range']='bytes '+start+'-'+end+'/'+size
  }
  res.writeHead(status,{...headers,'Content-Length':end-start+1})
  if(req.method==='HEAD')res.end()
  else createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res)
}).listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+port))

