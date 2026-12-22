import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pages } from './node_modules/.portfolio/render.js'

const host = 'https://faizaalam.netlify.app'
const template = await readFile('dist/index.html','utf8')
for (const {path,title,description,image,html} of pages) {
  const url = host + path
  const person = {'@type':'Person', name:'Faiz Aalam', url:host+'/', jobTitle:'Flutter developer',
    homeLocation:{'@type':'Country',name:'Pakistan'},sameAs:['https://github.com/faizaalam3','https://www.linkedin.com/in/faiz3/','https://www.upwork.com/freelancers/~01d6b44b564552d6da']}
  const schema = {'@context':'https://schema.org','@type':!path.startsWith('/work/')?'ProfilePage':'WebPage',
    url,name:title,description,...(!path.startsWith('/work/')?{mainEntity:person}:{author:person})}
  const head = `<link rel="canonical" href="${url}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:type" content="website">
    <meta name="twitter:card" content="summary_large_image">
    <meta property="og:site_name" content="Faiz Aalam">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${host+image}">
    <script type="application/ld+json">${JSON.stringify(schema)}</script>`
  await mkdir('dist'+path,{recursive:true})
  await writeFile('dist'+path+'index.html',template.replace(/<title>.*?<\/title>/,`<title>${title}</title>${head}`)
    .replace(/<meta name="description".*?>/,`<meta name="description" content="${description}">`)
    .replace('<div id="root"></div>',()=>`<div id="root">${html}</div>`))
}
await writeFile('dist/sitemap.xml',`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(({path})=>`<url><loc>${host+path}</loc></url>`).join('')}</urlset>`)
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${host}/sitemap.xml\n`)
