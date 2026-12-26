import { NAV } from '../data.js'

export default function StatusBar({ active, pct }) {
  const current = NAV.find(([href]) => href === active)

  return (
    <div className="statusbar">
      <div className="container statusbar-inner">
        <p className="statusbar-left">
          <span className="statusbar-dot" aria-hidden="true" />
          <span className="statusbar-brand">Intelligent Terminal</span>
          <span className="statusbar-sep" aria-hidden="true">
            /
          </span>
          <span className="statusbar-section">{current ? current[1] : '概览'}</span>
        </p>

        <div className="statusbar-right">
          <span className="statusbar-progress" aria-hidden="true">
            <span className="statusbar-track">
              <i style={{ transform: `scaleX(${pct / 100})` }} />
            </span>
            {String(pct).padStart(2, '0')}%
          </span>
          <a className="statusbar-top" href="#top">
            回到顶部
          </a>
        </div>
      </div>
    </div>
  )
}
