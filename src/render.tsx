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

pages.push({
  path:'/hire/',
  title:'Hire Faiz Aalam | Remote Flutter & Mobile Software Engineer',
  description:'Explore Flutter engineering decisions across delivery, fitness and event apps. See shipped work and discuss a remote role.',
  image:'/engineering.jpg',
  html: renderToString(<App path="/hire/"/>)
})
pages[0].image = '/engineering.jpg'
