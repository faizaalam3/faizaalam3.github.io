import {ResourceLinks} from './ResourcePage'
import {projects} from './project-data'
export function Profile(){
  return <article className="profile shell">
    <p className="eyebrow">Pakistan · Working worldwide</p>
    <h1>Faiz Aalam</h1>
    <h2>Flutter developer · Mobile and web</h2>
    <p>I work with startups and product teams worldwide on freelance projects and remote roles, from first releases to updates for existing iOS and Android apps.</p>
    <div className="actions"><a className="button button-dark" href="mailto:fi.faizaalam@gmail.com?subject=Engineering%20role">Discuss a role ↗</a><a className="button button-outline" href="/#projects">View shipped apps</a></div>
    <ResourceLinks/>
    {projects.map(({id,category,name,summary})=><section key={id}><div><b>{category}</b><h2>{name}</h2></div><div><p>{summary}</p><a className="button button-outline" href={`/work/${id}/`}>Explore {name} ↗</a></div></section>)}
  </article>
}
