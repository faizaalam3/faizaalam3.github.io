import { useState } from 'react'

const steps = [
  ['Customer','Sunday bakery','Two cinnamon rolls · 14 Willow Lane','Place order','The shop only needs to see confirmed orders.'],
  ['Bakery','New order #104','Pack two cinnamon rolls for pickup.','Mark ready','The driver sees when the bag is ready, so they can time their arrival.'],
  ['Driver','Collect order #104','Sunday bakery · Counter 2','Confirm pickup','Pickup changes the customer’s view from preparation to tracking.'],
  ['Driver','Deliver to Willow Lane','Leave the bag at the blue door.','Confirm delivery','A delivery confirmation closes the job for everyone.'],
  ['Customer','Breakfast delivered','Order #104 · Left at the blue door','Try again','In a real system I’d also reconcile the payout and handle disputes.']
]
export function Dispatch() {
  const [i,set] = useState(0)
  const [role,title,detail,action,note] = steps[i]
  return <figure className="dispatch" aria-label="Interactive delivery simulation">
    <div className="demoBar"><b>●　INTERACTIVE DEMO</b><span>0{i+1} / 05</span></div>
    <svg viewBox="0 0 460 220" aria-hidden="true">
      <defs><pattern id="city" width="88" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
        <rect width="82" height="50" rx="7" fill="#263b43"/><path d="M30 0V50M30 25H82" stroke="#1b3039" strokeWidth="3"/>
      </pattern></defs>
      <rect width="460" height="220" fill="url(#city)"/>
      <path d="M160 -20Q210 90 300 100T410 250" fill="none" stroke="#336b85" strokeWidth="30"/>
      <path d="M79 151L165 123L149 71L264 34L290 115L383 85" stroke="#c2fa72" strokeWidth="5" strokeDasharray={i<3?'7 6':undefined} fill="none"/>
      {[[79,151,'Bakery'],[383,85,'Home']].map(([x,y,n])=><g key={n} transform={`translate(${x} ${y})`}>
        <circle r="10" fill="#c2fa72"/><rect x="-36" y="17" width="72" height="25" rx="12" fill="#101c23"/><text y="34" fill="white" fontSize="13" textAnchor="middle">{n}</text>
      </g>)}
      <g className="courier" style={{offsetDistance:['0%','0%','0%','69%','100%'][i]}}><circle r="22" fill="#bafa6844"/><circle r="13" fill="white"/><path d="M-6 -6L8 0L-6 6L-3 0Z" fill="#172921"/></g>
    </svg>
    <div className="ticket" aria-live="polite">
      <b className="eyebrow">{role} view</b>
      <h2>{title}</h2><p>{detail}</p>
      <button className="button button-dark" onClick={()=>set((i+1)%steps.length)}>{action}　→</button>
    </div>
    <figcaption>{note}</figcaption>
  </figure>
}

const paths = [
  ['Launch an MVP','What should your first customer be able to do?','Start with one complete journey, from signup through the first successful action. Test it on both platforms before expanding the feature list.','snapbudd','SnapBudd ordering'],
  ['Improve an app','Where are users getting stuck?','Reproduce the issue on an affected device, agree on a regression test and release the fix to a small group first.','fomo','FOMO event dates'],
  ['Join my team','What would you like me to own?','Walk through the codebase together, choose a first feature and agree on review, testing and release responsibilities.','lets-get-fit','Lets Get Fit engagement']
]
export function Brief({email,phone}:{email:string,phone:string}) {
  const [index,set] = useState(0)
  const [drafts,edit] = useState(['','',''])
  const [goal,question,plan,id,name] = paths[index]
  const message = encodeURIComponent(`Hi Faiz, I’d like to discuss: ${goal}.\n${drafts[index]}\nCan we arrange a call?`)
  return <section className="brief shell" id="brief">
    <div><p className="eyebrow">Plan a conversation</p><h2>What brings you here?</h2>
      {paths.map(([label],i)=><button key={label} aria-pressed={index===i} onClick={()=>set(i)}>{label}<span>↗</span></button>)}
    </div>
    <div className="planner">
      <p className="eyebrow">My first step</p><p>{plan}</p>
      <a href={`/work/${id}/`}>Related work · {name} ↗</a>
      <label htmlFor="idea">{question}</label>
      <textarea id="idea" maxLength={400} value={drafts[index]} placeholder="A sentence or two is enough…" onChange={e=>edit(drafts.map((d,j)=>j===index?e.target.value:d))}/>
      <small>Review your draft in your chosen app before sending.</small>
      <div className="actions"><a className="button button-dark" href={`mailto:${email}?subject=${encodeURIComponent(goal)}&body=${message}`}>Draft email ↗</a>
      <a className="button button-outline" href={`${phone}?text=${message}`}>WhatsApp ↗</a></div>
    </div>
  </section>
}

const examples = [
  ['snapbudd','Delivery','How do you refresh a dashboard without interrupting shopping?','I kept the customer’s scroll position stable as cart and order data changed. For a review, I’d test this on a long list while an order changes status.'],
  ['fomo','Event discovery','Which day does a late-night concert belong to?','I fixed event date handling across time zones. I’d check the calendar and map against the same event near midnight, then switch the phone’s time zone.'],
  ['lets-get-fit','Fitness','What happens when a workout moves to a TV?','I added Android casting alongside workout streaks and a leaderboard. I’d test the handoff to a TV, a dropped connection and the return to phone playback.']
]
export function Profile(){
  return <article className="profile shell">
    <p className="eyebrow">Available for remote startup roles</p>
    <h1>Faiz Aalam</h1>
    <h2>Flutter &amp; mobile software engineer</h2>
    <p>Hiring for a mobile team? Pick a problem below. I can walk your engineers through the implementation, the tradeoffs and how I’d test the next release.</p>
    <div className="actions"><a className="button button-dark" href="mailto:fi.faizaalam@gmail.com?subject=Engineering%20role">Discuss a role ↗</a><a className="button button-outline" href="/#projects">View shipped apps</a></div>
    {examples.map(([id,area,topic,text])=><section key={id}><div><b>{area}</b><h2>{topic}</h2></div><div><p>{text}</p><a className="button button-outline" href={`/work/${id}/`}>Explore the app ↗</a></div></section>)}
  </article>
}
