import {useEffect,useRef,useState} from 'react'
import {projects} from './project-data'

export default function Showcase(){
  const [app,choose]=useState(1)
  const [index,select]=useState(0)
  const [ready,setReady]=useState(false)
  const [paused,pause]=useState(false)
  const [visible,setVisible]=useState(false)
  const [reduced,setReduced]=useState(false)
  const canvas=useRef<HTMLCanvasElement>(null)
  const viewer=useRef<ReturnType<typeof import('./phones').mount>|null>(null)
  const drag=useRef<number|null>(null)
  useEffect(()=>{
    let alive=true
    import('./phones').then(({mount})=>{
      if(alive&&canvas.current) viewer.current=mount(canvas.current,()=>setReady(true))
    }).catch(()=>setReady(false))
    return ()=>{alive=false;viewer.current?.dispose();viewer.current=null}
  },[])
  useEffect(()=>{
    const preference=matchMedia('(prefers-reduced-motion: reduce)')
    const sync=()=>setReduced(preference.matches)
    sync()
    preference.addEventListener('change',sync)
    let inView=false
    const check=()=>setVisible(inView&&!document.hidden)
    const observer=new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting
      check()
    })
    observer.observe(canvas.current!)
    document.addEventListener('visibilitychange',check)
    return ()=>{
      observer.disconnect()
      document.removeEventListener('visibilitychange',check)
      preference.removeEventListener('change',sync)
    }
  },[])
  const playing=visible&&!paused&&!reduced
  useEffect(()=>{
    viewer.current?.setVisible(visible)
    viewer.current?.play(playing)
    if(!playing||!ready)return
    const timer=setInterval(()=>{
      choose(i=>(i+1)%projects.length)
      select(0)
    },5500)
    return ()=>clearInterval(timer)
  },[playing,ready,visible])
  useEffect(()=>viewer.current?.changeApp(app),[app,ready])
  useEffect(()=>viewer.current?.update(index,0),[index,ready])
  const project=projects[app]
  return <figure className="showcase">
    <div className="app-tabs" role="group" aria-label="Choose an app">
      {projects.map((item,i)=><button key={item.id} aria-pressed={app===i} onClick={()=>{pause(true);choose(i);select(0)}}>
        <img src={item.logo} alt=""/>{item.name}
      </button>)}
    </div>
    <div className="models">
      {!ready && <span className="iphone"><img src={project.screenshots[index].src} alt={project.screenshots[index].alt}/></span>}
      <canvas ref={canvas} style={{opacity:ready?1:0}} aria-label={project.screenshots[index].alt}
        onPointerDown={e=>{pause(true);drag.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}
        onPointerMove={e=>{
          const box=e.currentTarget.getBoundingClientRect()
          if(drag.current!==null) viewer.current?.update(index,Math.max(-1.3,Math.min(1.3,(e.clientX-drag.current)/140)))
          else if(!matchMedia('(prefers-reduced-motion: reduce)').matches)viewer.current?.update(index,((e.clientX-box.left)/box.width-.5)*.58)
        }}
        onPointerUp={e=>{
          const dx=e.clientX-(drag.current??e.clientX)
          drag.current=null
          if(Math.abs(dx)>50) select((index+(dx>0?2:1))%3)
          else if(Math.abs(dx)<6) select((index+1)%3)
          else viewer.current?.update(index,0)
        }}
        onPointerCancel={()=>{drag.current=null;viewer.current?.update(index,0)}}
        onPointerLeave={()=>viewer.current?.update(index,0)}/>
    </div>
    <figcaption>
      <button onClick={()=>{pause(true);select((index+2)%3)}} aria-label="Previous screen">←</button>
      <a href={`/work/${project.id}/`} onFocus={()=>pause(true)} aria-live={playing?'off':'polite'}>{project.name} ↗<small>{index+1} / 3　{['Home','Delivery','Shops','Events','Map','Discover','Workouts','Recipes','Recipe'][app*3+index]}</small></a>
      <button onClick={()=>{pause(true);select((index+1)%3)}} aria-label="Next screen">→</button>
      {ready&&!reduced&&<button className="playback" aria-label={paused?'Resume animation':'Pause animation'} onClick={()=>pause(!paused)}>{paused?'▶':'Ⅱ'}</button>}
    </figcaption>
  </figure>
}
