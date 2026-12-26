import Section from './Section.jsx'
import { Rich } from './Rich.jsx'
import { ABOUT, LINKS } from '../data.js'

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      kicker="WHAT IT IS"
      title="一个分支，两层能力"
      lead={
        <>
          它是 Windows Terminal 的实验性分支：原来的终端体验原封不动，上面多出一层能读上下文、能动手的智能体。
          背景可看<a href={LINKS.blog} target="_blank" rel="noreferrer">发布博客</a>。
        </>
      }
    >
      <div className="ledger">
        {ABOUT.map(row => (
          <article className="ledger-row reveal" key={row.id}>
            <span className="ledger-id" aria-hidden="true">
              {row.id}
            </span>
            <h3 className="ledger-title">{row.title}</h3>
            <p className="ledger-body">
              <Rich parts={row.body} />
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}
