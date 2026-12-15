import {readFileSync} from 'node:fs'

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const formats = {
  article: ['Articles', 'articles.json'],
  podcast: ['Podcast', 'podcast.json'],
  video: ['Videos', 'videos.json']
}
export const categories = Object.entries(formats).map(([type,[title,file]]) =>
  ({type, title, file, path:'/'+title.toLowerCase()+'/'}))
const library = categories.flatMap(({type, path, file}) =>
  read(file).map(item => {
    const minutes = item.sections && Math.ceil(item.sections.flatMap(s => s.paragraphs).join(' ').split(/\s+/).length / 210)
    return {
      ...item, type, path:path+item.slug+'/', image:'/art/'+item.slug+'.webp',
      label:type[0].toUpperCase()+type.slice(1),
      time:minutes ? minutes+' min read' : item.duration,
      media: type==='article' ? null : '/media/'+item.slug+(type==='video'?'.mp4':'.mp3')
    }
  }))
// Launch issue order. Insert newly published stories at the top.
const order = ['first-customer','first-1000','fridays','weekend','boring','one-bill','costs','calendar','second-stream','raise']
export const stories = order.map(slug => library.find(item => item.slug===slug))
if (stories.includes(undefined) || stories.length!==library.length || new Set(stories).size!==library.length) {
  throw new Error('Every story must have a unique slug with a corresponding entry in the issue order.')
}
export const latestEpisode = stories.find(x=>x.type==='podcast')
export const story = slug => stories.find(x=>x.slug===slug)
export const escapeHTML = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
