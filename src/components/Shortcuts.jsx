import Section from './Section.jsx'
import { Key } from './Rich.jsx'
import { SHORTCUT_GROUPS } from '../data.js'

export default function Shortcuts() {
  return (
    <Section
      id="shortcuts"
      index="06"
      kicker="KEYBOARD"
      title="手不用离开键盘"
      lead="全部快捷键都可以在设置里改；下面这些是默认绑定。"
    >
      <div className="keys-grid">
        {SHORTCUT_GROUPS.map(group => (
          <section className="keys-group reveal" key={group.title}>
            <h3 className="keys-group-title">
              {group.title}
              <span className="keys-count">{String(group.items.length).padStart(2, '0')}</span>
            </h3>
            <dl className="keys-list">
              {group.items.map(([combo, label]) => (
                <div className="keys-row" key={combo}>
                  <dt>
                    <Key combo={combo} />
                  </dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </Section>
  )
}
