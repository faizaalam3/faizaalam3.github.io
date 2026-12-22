import { renderToString } from 'react-dom/server'
import App from './App'
import { projects } from './project-data'

export const pages = [undefined, ...projects].map(app => {
  const path = app ? `/work/${app.id}/` : '/'
  return {
    path,
    title: app ? `${app.name} | Flutter development by Faiz Aalam` : 'Faiz Aalam | Flutter & Mobile App Developer in Pakistan',
    description: app?.summary ?? 'Hire Faiz Aalam for Flutter development, iOS and Android apps, and web portals. Based in Pakistan, available worldwide for freelance projects and startup roles.',
    image: (app ?? projects[0]).screenshots[0].src,
    html: renderToString(<App path={path}/>)
  }
})
