export type Resource = {
  path: string
  kind: 'service' | 'guide'
  label: string
  title: string
  heading: string
  description: string
  intro: string
  sections: [string,string][]
  project: string
  caption: string
  screen: number
  prompt: string
  brief: string[]
  related: string
}

export const resources: Resource[] = [
  {
    path: '/services/flutter-mvp/',
    kind: 'service',
    label: 'Launch a startup MVP',
    title: 'Flutter MVP Development for Startups | Faiz Aalam',
    heading: 'A Flutter MVP for your first customers.',
    description: 'Plan a Flutter MVP for iOS and Android. Define one customer journey, the tools your team needs and a pilot release you can test with real users.',
    intro: 'I help founders turn a product idea into a working iOS and Android pilot. We start with the one decision you need to make after people try it.',
    sections: [
      ['Choose the first customer', 'For a delivery startup, a useful pilot might serve one shop and its regular customers. Can they book a pickup without calling the shop? That question gives us a clear test for the first release.'],
      ['Build the whole journey', 'A customer needs to enter an address, see a price and confirm the order. Someone at the shop also needs to see that order. A simple order queue may be enough while dispatch and refunds stay manual.'],
      ['Put a build in people’s hands', 'I can prepare test builds for iPhone and Android, a short test script and a list of open decisions. We review where customers stop, which jobs staff repeat and what deserves a second release.']
    ],
    project:'snapbudd',screen:1,
    caption:'SnapBudd separates booking a delivery from browsing shops. A pilot could start with just the booking path.',
    prompt:'What would you like to test first?',
    brief:['Who will use the pilot?','What should they be able to finish?','Which parts can your team handle manually?','Target market and launch window'],
    related:'/guides/mobile-app-mvp-brief/'
  },
  {
    path:'/services/flutter-app-support/',
    kind:'service',
    label:'Improve an existing app',
    title:'Flutter App Maintenance & Release Support | Faiz Aalam',
    heading:'Flutter support for your next release.',
    description:'Get remote Flutter maintenance, bug fixes and release support for an existing iOS or Android app. Plan a focused first milestone with Faiz Aalam.',
    intro:'For teams with a live product, I can take on a specific issue, add a feature or help a new release reach both stores.',
    sections:[
      ['Start with a reproducible problem', 'A screen recording, app version and device model are a useful start. I trace one failing journey across the app, API and admin tools and identify what needs to change.'],
      ['Agree on a test for the fix', 'Suppose a member saves a workout and the connection drops. The test is simple to describe. Reconnect, retry and check that the history shows one workout. That becomes a repeatable check for future releases.'],
      ['Hand off across time zones', 'We can agree on review hours and use written updates between calls. A release handoff can include a reviewable change, a test build, the devices checked, known limitations and a plan if the issue returns.']
    ],
    project:'lets-get-fit',screen:0,
    caption:'Lets Get Fit connects workout completion to progress tracking. A repeat tap should never earn a second completion.',
    prompt:'What’s blocking your next release?',
    brief:['App store link','Expected and actual behavior','Affected devices and app versions','Team time zone and release window'],
    related:'/guides/hiring-remote-flutter-developer/'
  },
  {
    path:'/guides/mobile-app-mvp-brief/',
    kind:'guide',
    label:'Write an MVP brief',
    title:'How to Write a Mobile App MVP Brief | Faiz Aalam',
    heading:'What belongs in a mobile app brief?',
    description:'A practical mobile app brief for startup founders. Use a worked event app example and an editable email outline to request comparable Flutter estimates.',
    intro:'Before asking for a quote, describe a single successful visit to your app. Here’s a sample brief for a small events pilot, inspired by FOMO.',
    sections:[
      ['Write the first minute', '“A visitor opens the app on Friday, chooses tonight, finds a nearby concert and opens the venue in maps.” This sentence defines a date filter, a list, event details and directions. It also gives a developer a demo to show you.'],
      ['Name the person behind the screen', 'Who supplies the concerts? In this example, one editor enters the venue, start time and ticket link. If promoters need their own accounts and approval workflows, ask for those separately.'],
      ['Draw a line around the estimate', 'For the pilot, assume one city, one language and external ticket links. Leave in-app ticket sales, seat selection and refunds for later. Ask each developer to price the same scope and list recurring services separately.'],
      ['Include one difficult example', 'A concert starts late on Friday and ends on Saturday. Tell the developer which evening should show it and what a visitor should see after midnight. A concrete example exposes ambiguity before it turns into rework.'],
      ['Decide how you’ll judge the pilot', 'For this example, watch five visitors try to find a concert. Record where they hesitate and whether they reach the ticket link unaided. Use those observations to choose the next improvement.']
    ],
    project:'fomo',screen:1,
    caption:'FOMO shows how an event listing can lead to a map. Decide whether your pilot needs both views.',
    prompt:'Use this brief for your own app',
    brief:['First customer and goal','Steps from opening the app to success','Who manages content or orders','Must-have platforms, markets and languages','Outside the first release','One difficult case','How we will test the pilot','Budget range and target date'],
    related:'/services/flutter-mvp/'
  },
  {
    path:'/guides/hiring-remote-flutter-developer/',
    kind:'guide',
    label:'Interview a remote developer',
    title:'How to Hire a Remote Flutter Developer | Faiz Aalam',
    heading:'Four questions for a remote Flutter developer.',
    description:'Interview a Flutter developer with four practical questions about shipped apps, unreliable networks, cross-platform testing and remote handoffs.',
    intro:'Pick one feature from your roadmap and use it throughout the interview. Ask each candidate to walk through the same situation so you can compare their answers.',
    sections:[
      ['“Can you show me a feature you shipped?”', 'Ask for a public store link and a walkthrough of one flow. Find out which parts the developer handled, who owned the backend and what changed after real users tried it.'],
      ['“What if the connection drops after payment?”', 'Listen for a distinction between a failed payment and a missing response. Ask how the app checks the order status before offering another attempt, and how support can investigate.'],
      ['“What would you test on a real phone?”', 'Choose a feature such as notifications. Ask how the developer checks a fresh install, denied permission and opening a notification while the app is closed. Ask what differs on iPhone and Android.'],
      ['“What can my team review while you’re offline?”', 'Ask for a sample update using a fictional task. Look for a build link, steps to reproduce the change, remaining risks and a decision you can make without a meeting. Agree on time zone overlap and who controls the store accounts.']
    ],
    project:'snapbudd',screen:0,
    caption:'A delivery app gives you a practical interview exercise. Ask how the merchant and customer would see the same order after a lost connection.',
    prompt:'Discuss a remote role',
    brief:['Product and current team','First feature or issue','Time zone and overlap needed','Expected engagement length'],
    related:'/services/flutter-app-support/'
  }
]
