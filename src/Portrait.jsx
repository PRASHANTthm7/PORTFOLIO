import { Database, ChartNoAxesCombined, Landmark } from 'lucide-react'
import { asset } from './data'

export default function Portrait() {
  function tilt(event) {
    const scene = event.currentTarget
    const bounds = scene.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - .5
    const y = (event.clientY - bounds.top) / bounds.height - .5
    scene.style.setProperty('--yaw', x * 28 + 'deg')
    scene.style.setProperty('--pitch', -y * 24 + 'deg')
  }

  function reset(event) {
    event.currentTarget.style.removeProperty('--yaw')
    event.currentTarget.style.removeProperty('--pitch')
  }

  return (
    <div className="scene" onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <div className="assembly">
        <div className="orbit" aria-hidden="true"/>
        <div className="orbit secondary" aria-hidden="true"/>
        <img src={asset('assets/a_crisp_high_resolution_studio_style_head_and_sh.png')}
          alt="Prashant Singh Rana" draggable={false} fetchPriority="high"/>
        {[Database, ChartNoAxesCombined, Landmark].map((Icon, i) => (
          <span key={i} className="satellite" aria-hidden="true"><Icon/></span>
        ))}
      </div>
    </div>
  )
}
