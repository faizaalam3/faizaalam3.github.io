import {resources} from './resources'
import { renderToString } from 'react-dom/server'
import App from './App'
import { projects } from './project-data'

const routes = [
  {
    path: '/',
    title: 'Faiz Aalam | Flutter & Mobile App Developer in Pakistan',
    description: 'Explore iOS and Android apps and web portals by Faiz Aalam, a Flutter developer in Pakistan available for freelance projects and remote startup roles.',
  },
  ...resources.map(resource=>({path:resource.path,title:resource.title,description:resource.description,resource})),
  ...projects.map(app => ({
    path: `/work/${app.id}/`,
    title: `${app.name} | ${app.category} app | Faiz Aalam`,
    description: `${app.summary} Explore the Flutter app and web portal.`,
    app,
  })),
  {
    path: '/hire/',
    title: 'Hire a Remote Flutter Developer | Faiz Aalam',
    description: 'Hire Faiz Aalam for Flutter development, iOS and Android releases, and web portals. See shipped apps and book a 30-minute call about your project or role.',
  },
]

export const pages = routes.map(route => ({
  ...route,
  image: 'app' in route ? route.app.screenshots[0].src : '/engineering.jpg',
  html: renderToString(<App path={route.path}/>),
}))
