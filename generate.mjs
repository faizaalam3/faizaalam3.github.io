import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pages } from './node_modules/.portfolio/render.js'

const host = 'https://faizaalam.netlify.app'
const template = await readFile('dist/index.html', 'utf8')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const site = {'@type':'WebSite', '@id':host+'/#website', name:'Faiz Aalam', url:host+'/'}
const person = {
  '@type':'Person', '@id':host+'/#faiz', name:'Faiz Aalam', url:host+'/',
  jobTitle:'Flutter developer', homeLocation:{'@type':'Country', name:'Pakistan'},
  knowsAbout:['Flutter', 'iOS development', 'Android development', 'Web portals'],
  sameAs:['https://github.com/faizaalam3','https://www.linkedin.com/in/faiz3/','https://www.upwork.com/freelancers/~01d6b44b564552d6da']
}

function metadata({path,title,description,image,app,resource}) {
  const url = host+path
  const guide = resource?.kind === 'guide'
  const entity = guide ? {
    '@type':'Article', headline:resource.heading, description, image:host+image,
    author:{'@id':person['@id']}, mainEntityOfPage:url
  } : app ? {
    '@type':'MobileApplication', name:app.name, description:app.summary,
    operatingSystem:'iOS, Android', screenshot:app.screenshots.map(shot=>host+shot.src),
    sameAs:[app.appStore,app.playStore].filter(Boolean)
  } : path === '/hire/' || resource?.kind === 'service' ? {
    '@type':'Service', serviceType:resource?.label ?? 'Flutter mobile app and web portal development',
    provider:{'@id':person['@id']}, areaServed:'Worldwide'
  } : {'@id':person['@id']}
  const page = {
    '@type':path==='/'?'ProfilePage':'WebPage', '@id':url+'#page', url,
    name:title, description, image:host+image, inLanguage:'en',
    isPartOf:{'@id':site['@id']}, author:{'@id':person['@id']}, mainEntity:entity
  }
  const schema = {'@context':'https://schema.org','@graph':[site,person,page]}
  return `<meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:type" content="${guide?'article':'website'}" >
    <meta name="twitter:card" content="${app?'summary':'summary_large_image'}">
    <meta property="og:site_name" content="Faiz Aalam">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${host+image}">
    <meta property="og:image:alt" content="${escape(app?.screenshots[0].alt ?? 'Mobile apps and cloud services illustration')}">
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`
}

for (const page of pages) {
  const dir = 'dist'+page.path
  await mkdir(dir,{recursive:true})
  const output = template
    .replace(/<link rel="canonical"[^>]*>/,()=>`<link rel="canonical" href="${host+page.path}">`)
    .replace(/<title>.*?<\/title>/,()=>`<title>${escape(page.title)}</title>${metadata(page)}`)
    .replace(/<meta name="description".*?>/,()=>`<meta name="description" content="${escape(page.description)}">`)
    .replace('<div id="root"></div>',()=>`<div id="root">${page.html}</div>`)
  await writeFile(dir+'index.html',output)
}
const urls = pages.map(({path})=>`<url><loc>${host+path}</loc></url>`).join('\n')
await writeFile('dist/sitemap.xml',`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`)
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${host}/sitemap.xml\n`)
