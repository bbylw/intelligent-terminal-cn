import Section from './Section.jsx'
import { SHORTCUTS } from '../data.js'

function Keys({ combo }) {
  return (
    <span style={{ whiteSpace: 'nowrap' }}>
      {combo.split('+').map((k, i) => (
        <span key={i}>
          {i > 0 && '+'}
          <kbd>{k}</kbd>
        </span>
      ))}
    </span>
  )
}

export default function Shortcuts() {
  return (
    <Section
      id="shortcuts"
      index="04 / 快捷键"
      title="键盘快捷键"
      lead="所有快捷键都可以通过 Intelligent Terminal 的设置进行自定义。"
    >
      <div className="spec reveal">
        <table>
          <thead>
            <tr>
              <th style={{ width: 220 }}>Keys</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {SHORTCUTS.map(([combo, action]) => (
              <tr key={combo}>
                <td>
                  <Keys combo={combo} />
                </td>
                <td>{action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
