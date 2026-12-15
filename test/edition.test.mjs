import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, statSync, readdirSync} from 'node:fs'
import {stories,categories,latestEpisode} from '../src/catalog.mjs'
import {experiments} from '../src/experiments.mjs'

const read = route => readFileSync('dist'+(route.endsWith('/')?route+'index.html':route),'utf8')
const pages = readdirSync('dist',{recursive:true}).filter(path=>path.endsWith('.html')).map(path=>'/'+path.replace(/index\.html$/,''))
test('each page has one heading, unique IDs and no broken internal references',()=>{
  for(const path of pages){
    const html=read(path)
    assert.equal(html.match(/<h1[ >]/g)?.length,1,path)
    assert.ok(html.includes('rel="canonical"'))
    const ids=[...html.matchAll(/ id="([^"]*)"/g)].map(m=>m[1])
    assert.equal(new Set(ids).size,ids.length,path)
    for(const [,ref] of html.matchAll(/ (?:href|src|poster)="(.*?)"/g)){
      const url=new URL(ref,'https://example.org'+path)
      if(url.origin!=='https://example.org')continue
      const resource=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname
      assert(statSync('dist'+resource).size>0,ref)
      if(url.hash)assert(read(url.pathname).includes('id="'+url.hash.slice(1)+'"'),ref)
    }
  }
})
test('catalog is complete and appears in the right archives',()=>{
  assert.equal(new Set(stories.map(s=>s.slug)).size,stories.length)
  for(const s of stories){
    const archive=categories.find(c=>c.type===s.type)
    assert(read(archive.path).includes('href="'+s.path+'"'))
    assert(read('/').includes('data-save="'+s.slug+'"'))
    assert(read(s.path).includes(s.image))
    if(s.type==='article')assert(s.sections.every(section=>section.paragraphs.length))
    else assert(s.transcript.length>0 && read(s.path).includes(s.media))
    if(s.type==='video')assert.match(read('/media/'+s.slug+'.vtt'),/^WEBVTT/)
  }
  assert(read('/').includes('src="'+latestEpisode.media+'"'))
})
test('RSS enclosures are local and match the rendered asset sizes',()=>{
  for(const file of ['/feed.xml','/podcast.xml']){
    const feed=read(file)
    const listed=stories.filter(s=>file==='/feed.xml'||s.type==='podcast')
    assert.equal(feed.match(/<item>/g)?.length,listed.length)
    for(const s of listed){
      assert(feed.includes('risenfi:'+s.slug+'<'))
      if(s.media)assert(feed.includes('length="'+statSync('dist'+s.media).size+'"'))
    }
  }
})
test('all experiments have a matching destination',()=>{
  assert(experiments.length>1)
  for(const [slug,title,brief] of experiments){
    assert(stories.some(s=>s.slug===slug),slug)
    assert(title && brief)
  }
  assert.equal(read('/').match(/class="experiment"/g).length,experiments.length)
})
test('sitemap covers all reader pages once and excludes the error page',()=>{
  const sitemap=read('/sitemap.xml')
  const paths=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
  assert.deepEqual(paths.sort(),pages.filter(p=>p!=='/404.html').sort())
})
