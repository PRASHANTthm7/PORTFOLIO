import { Database, ChartNoAxesCombined, Landmark } from 'lucide-react'
import { asset } from './data'

export default function Portrait() {
  function tilt(event) {
    const scene = event.currentTarget
    const bounds = scene.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - .5
    const y = (event.clientY - bounds.top) / bounds.height - .5
    scene.style.setProperty('--offset-x', x * 4 + '%')
    scene.style.setProperty('--offset-y', y * 3 + '%')
    scene.style.setProperty('--yaw', x * 28 + 'deg')
    scene.style.setProperty('--pitch', -y * 24 + 'deg')
  }

  function reset(event) {
    event.currentTarget.style.removeProperty('--offset-x')
    event.currentTarget.style.removeProperty('--offset-y')
    event.currentTarget.style.removeProperty('--yaw')
    event.currentTarget.style.removeProperty('--pitch')
  }

  return (
    <div className="scene" onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <div className="assembly">
        <svg width="0" height="0" aria-hidden="true">
          <clipPath id="portrait-outline" clipPathUnits="objectBoundingBox">
            <path transform="scale(.004166667 .003125)" d="M0 223 Q40 208 69 193 L82 175 L86 174 L86 159 Q80 150 78 138 Q74 140 72 131 L67 108 Q67 102 71 102 L64 76 Q61 49 85 36 L104 27 Q123 15 137 28 Q154 20 170 39 L175 56 Q185 68 180 79 L175 103 Q180 107 172 132 Q170 141 166 138 L159 160 L159 174 L164 177 L177 194 Q211 212 240 223 V320 H0Z"/>
          </clipPath>
        </svg>
        <div className="portrait-frame">
          <img src={asset('assets/a_crisp_high_resolution_studio_style_head_and_sh.png')}
            width="1086" height="1448" alt="Prashant Singh Rana" draggable={false} fetchPriority="high"/>
        </div>

      </div>
    </div>
  )
}
