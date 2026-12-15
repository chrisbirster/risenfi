import {cpSync, mkdirSync, rmSync, statSync, writeFileSync} from 'node:fs'
import {dirname} from 'node:path'
import {categories, stories, escapeHTML as e} from './catalog.mjs'
import {home, intro, archive, detail, about, start} from './pages.mjs'
import {layout} from './layout.mjs'
import {toolsPage} from './tools.mjs'

const origin = new URL(process.env.SITE_URL || (process.env.VERCEL_URL && 'https://'+process.env.VERCEL_URL) || 'http://localhost:4173').origin
const write = (path, data) => {
  mkdirSync(dirname('dist'+path), {recursive:true})
  writeFileSync('dist'+path,data)
}
const urls = []
function page(path, title, description, body, active=path, image, kind) {
  const file = path.endsWith('/') ? path+'index.html' : path
  if(path!='/404.html') urls.push(path)
  write(file,layout({path,title,description,body,active,image,origin,kind}))
}

rmSync('dist',{recursive:true,force:true})
cpSync('public','dist',{recursive:true})
page('/', 'Build income. Buy back time.', intro, home())
page('/start-here/', 'Start here', 'A five-step plan for testing your first income stream outside work.',start())
page('/about/', 'About',intro,about())
page('/tools/', 'Tools', 'Work out your real hourly rate and the hours you could get back with a four-day workweek.',toolsPage)
for (const {type,path,title} of categories){
  page(path,title,'Browse the Rise N FI '+title.toLowerCase()+' collection. '+intro,archive(type))
  for (const s of stories.filter(s=>s.type===type)){
    page(s.path,s.title,s.description,detail(s),path,s.image,type==='article'?'article':'website')
  }
}
page('/404.html','Page not found',intro,'<section class="wrap archive"><h1>This page took Friday off.</h1><p class="lead">We couldn’t find that link.</p><a href="/" class="btn black">Back home</a></section>')

function feed(podcastOnly) {
  const items = stories.filter(s=>!podcastOnly||s.type==='podcast')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel>
<title>Rise N FI${podcastOnly?' Podcast':''}</title><link>${origin}/</link>
<description>${intro}</description><language>en-us</language>
<itunes:author>Rise N FI</itunes:author><itunes:explicit>false</itunes:explicit>
${items.map(s=>`<item>
<title>${e(s.title)}</title><link>${origin+s.path}</link><guid isPermaLink="false">risenfi:${s.slug}</guid>
<description>${e(s.description)}${s.media?' Synthetic narration.':''}</description>
${s.media?`<enclosure url="${origin+s.media}" type="${s.type==='podcast'?'audio/mpeg':'video/mp4'}" length="${statSync('public'+s.media).size}"/><itunes:duration>${s.duration}</itunes:duration>`:''}
</item>`).join('\n')}
</channel></rss>`
}
write('/feed.xml',feed(false))
write('/podcast.xml',feed(true))
write('/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url=>`<url><loc>${origin+url}</loc></url>`).join('\n')}</urlset>`)
write('/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
console.log('Built '+urls.length+' public pages and two RSS feeds for '+origin)

