import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {projects} from './project-data'

export function mount(canvas:HTMLCanvasElement, ready:()=>void){
  const renderer = new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(29,1,.1,40)
  camera.position.z=12
  const light = new T.DirectionalLight(0xf3f8ff,3)
  light.position.set(-4,6,4)
  const rim = new T.DirectionalLight(0xd8e4ff,4)
  rim.position.set(5,-1,-3)
  scene.add(light,rim,new T.HemisphereLight(0xffffff,0x526886,2))
  let active=0, tilt=0, frame=0, loaded=0, disposed=false
  const metal=new T.MeshStandardMaterial({color:0xa7b2c4,metalness:.42,roughness:.3})
  const glass=new T.MeshStandardMaterial({color:0x101011})
  const textures=new Map<string,T.Texture>()
  const displays:T.MeshBasicMaterial[]=[]
  let playing=false, visible=true, turn=0, current=1
  let pending:T.Texture[]|null=null
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  function texture(src:string){
    const cached=textures.get(src)
    if(cached)return cached
    const map=new T.TextureLoader().load(src,()=>{
      if(disposed)return
      draw()
      if(++loaded===3)ready()
    })
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
    textures.set(src,map)
    return map
  }
  // Xcode DeviceKit phone11 composite, 436 × 908 with a 402 × 874 display.
  const frameMap=new T.TextureLoader().load('/simulator-frame.png',()=>{if(!disposed)draw()})
  frameMap.colorSpace=T.SRGBColorSpace
  const phones=projects[1].screenshots.map(shot=>{
    const group=new T.Group()
    scene.add(group)
    // Keep the corner radius independent of the shallow frame depth.
    function outline(w:number,h:number,r:number){
      const path=new T.Shape()
      path.moveTo(-w+r,-h)
      path.lineTo(w-r,-h)
      path.absarc(w-r,-h+r,r,-Math.PI/2,0,false)
      path.absarc(w-r,h-r,r,0,Math.PI/2,false)
      path.absarc(-w+r,h-r,r,Math.PI/2,Math.PI,false)
      path.absarc(-w+r,-h+r,r,Math.PI,Math.PI*1.5,false)
      return path
    }
    const shell=new T.ExtrudeGeometry(outline(1.05,2.224,.345),{
      depth:.204,bevelSize:.028,bevelThickness:.028,bevelSegments:6
    })
    shell.center()
    group.add(new T.Mesh(shell,metal))
    const bezel=new T.Mesh(new T.ShapeGeometry(outline(1.054,2.228,.349)),glass)
    bezel.position.z=.131
    group.add(bezel)
    const face=new T.Mesh(new T.PlaneGeometry(436/201,908/201),
      new T.MeshBasicMaterial({map:frameMap,transparent:true,depthWrite:false}))
    face.position.z=.1315
    group.add(face)
    for(const [side,y,length] of [[-1,1.3,.21],[-1,.84,.35],[-1,.38,.35],[1,.62,.53],[1,-1.39,.48]]){
      const key=new T.Mesh(new RoundedBoxGeometry(.048,length,.102,4,.022),metal)
      key.position.set(side*1.078,y,0)
      group.add(key)
    }
    const island=new T.Mesh(new T.ShapeGeometry(outline(.303,.089,.088)),new T.MeshBasicMaterial({color:0x030406}))
    island.position.set(0,2.036,.135)
    group.add(island)
    const lens=new T.Mesh(new T.CircleGeometry(.042,32),new T.MeshBasicMaterial({color:0x131929}))
    lens.position.set(.21,2.036,.136)
    group.add(lens)
    const h=2.174
    const geo=new T.ShapeGeometry(outline(1,h,.295))
    const {position,uv}=geo.attributes
    for(let i=0;i<position.count;i++) uv.setXY(i,(position.getX(i)+1)/2,(position.getY(i)+h)/(2*h))
    const screen=new T.Mesh(geo,new T.MeshBasicMaterial({map:texture(shot.src)}))
    displays.push(screen.material)
    screen.position.z=.132
    group.add(screen)
    return group
  })
  function draw(){
    cancelAnimationFrame(frame)
    if(!visible||disposed)return
    const now=performance.now()
    const reduced=motion.matches
    const floating=playing&&!reduced
    if(pending && !turn && pending.every(map=>map.image))turn=now
    const progress=turn ? (reduced?1:Math.min(1,(now-turn)/950)) : 0
    const arc=Math.sin(Math.PI*progress)**2
    if(progress>=.5 && pending){
      const maps=pending
      displays.forEach((display,i)=>{display.map=maps[i]})
      pending=null
    }
    if(progress===1)turn=0
    const speed=reduced||!loaded?1:.14
    let moving=false
    phones.forEach((phone,i)=>{
      const side=(i-active+4)%3-1
      const wave=floating?Math.sin(now*.0015+i*2.1):0
      const dest=new T.Vector3(side*2.23,(side?-.12:.06)+wave*.085,side?-1.65:.47)
      const yaw=tilt-side*.42-.12
      if(Math.abs(phone.position.x-dest.x)>4)phone.position.z=-3
      phone.position.lerp(dest,speed)
      const base=phone.userData.yaw??yaw
      phone.userData.yaw=base+(yaw-base)*speed
      // Turn the screens edge-on for the texture swap.
      phone.rotation.y=phone.userData.yaw*(1-arc)+arc*(Math.PI/2-Math.atan2(phone.position.x,camera.position.z-phone.position.z))
      phone.scale.setScalar(1-.085*arc)
      phone.rotation.z+=(-side*.135-.065-phone.rotation.z)*speed
      phone.rotation.x=.08+wave*.019
      if(phone.position.distanceTo(dest)>.001||Math.abs(phone.rotation.y-yaw)>.001)moving=true
    })
    renderer.render(scene,camera)
    if(moving||floating||turn)frame=requestAnimationFrame(draw)
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=canvas
    if(!w||!h)return
    renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    camera.position.z=Math.max(11.55,14.35/camera.aspect)
    camera.updateProjectionMatrix()
    draw()
  }
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  return {
    play(enabled:boolean){playing=enabled;draw()},
    setVisible(value:boolean){visible=value;draw()},
    changeApp(index:number){
      if(index===current)return
      current=index
      pending=projects[index].screenshots.map(shot=>texture(shot.src))
      turn=0
      active=0
      tilt=0
      draw()
    },
    update(index:number,angle:number){active=index;tilt=angle;draw()},
    dispose(){
      disposed=true
      observer.disconnect()
      cancelAnimationFrame(frame)
      scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}})
      frameMap.dispose()
      textures.forEach(t=>t.dispose())
      renderer.dispose()
    }
  }
}
