import { projects } from './project-data'
import { resources, type Resource } from './resources'

export function ResourceLinks(){
  return <nav className="resource-links" aria-label="Services and guides">
    {resources.map(item=><a key={item.path} href={item.path}>
      <span className="eyebrow">{item.kind==='guide'?'Guide':'Service'}</span>
      <strong>{item.label} ↗</strong>
    </a>)}
  </nav>
}

export function ResourcePage({item,email}:{item:Resource,email:string}){
  const project=projects.find(p=>p.id===item.project)!
  const shot=project.screenshots[item.screen]
  const related=resources.find(p=>p.path===item.related)!
  const body=['Hi Faiz,','',...item.brief.map(q=>q+' — ')].join('\n')
  const href='mailto:'+email+'?subject='+encodeURIComponent(item.label)+'&body='+encodeURIComponent(body)
  return <article className="resource shell">
    <div>
      <a href="/hire/" className="eyebrow">← Services &amp; guides</a>
      <h1>{item.heading}</h1>
      <p className="lede">{item.intro}</p>
      {item.kind==='guide' && <p className="byline">By <a href="/">Faiz Aalam</a> · Flutter developer</p>}
      <a className="say" href="#outline">{item.prompt} ↓</a>
      {item.sections.map(([title,text],i)=><section key={title}>
        <span aria-hidden="true">0{i+1}</span>
        <div><h2>{title}</h2><p>{text}</p></div>
      </section>)}
    </div>
    <aside aria-label="Related project">
      <figure>
        <div className="sample"><span className="iphone"><img src={shot.src} alt={shot.alt}/></span></div>
        <figcaption>{item.caption}</figcaption>
      </figure>
      <a className="say" href={'/work/'+project.id+'/'}>Explore {project.name} ↗</a>
    </aside>
    <div id="outline">
      <h2>{item.prompt}</h2>
      <ul>{item.brief.map(line=><li key={line}>{line}</li>)}</ul>
      <a className="button button-dark" href={href}>Open editable email draft ↗</a>
      <a className="next-read" href={related.path}>{related.label} →</a>
    </div>
  </article>
}
