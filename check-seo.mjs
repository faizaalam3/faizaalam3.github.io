// Validate the built HTML without executing React or making network requests.
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { pages } from './node_modules/.portfolio/render.js'

const host = 'https://faizaalam.netlify.app'
const read = path => readFile('dist'+path,'utf8')
const urls = [...(await read('/sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
assert.deepEqual(urls.sort(), pages.map(p=>host+p.path).sort())
assert((await read('/robots.txt')).includes('Sitemap: '+host+'/sitemap.xml'))
const titles = new Set(), descriptions = new Set(), links = new Map()
for (const {path} of pages) {
  const html = await read(path+'index.html')
  const one = re => {
    const matches = [...html.matchAll(re)]
    assert.equal(matches.length,1,path+' '+re)
    return matches[0][1]
  }
  one(/<h1\b[^>]*>/g)
  titles.add(one(/<title>([^<]+)<\/title>/g))
  descriptions.add(one(/<meta name="description" content="([^"]+)"/g))
  assert.equal(one(/<link rel="canonical" href="([^"]+)"/g), host+path)
  const graph = JSON.parse(one(/<script type="application\/ld\+json">([^<]+)<\/script>/g))['@graph']
  assert(graph.some(node=>node['@id']===host+path+'#page' && node.url===host+path))
  assert(!/name="robots"[^>]+noindex/i.test(html))
  for (const [,src] of html.matchAll(/<img [^>]*src="(\/[^"]+)"/g)) await access('dist'+src)
  links.set(path, [...html.matchAll(/<a [^>]*href="(\/[^"#]*)/g)].map(m=>m[1]))
}
const reachable = new Set(['/'])
for (const path of reachable) {
  assert(links.has(path),'Broken route '+path)
  for (const next of links.get(path)) reachable.add(next)
}
for (const set of [reachable,titles,descriptions]) assert.equal(set.size,pages.length)
console.log('SEO checks passed for '+pages.length+' linked pages.')
