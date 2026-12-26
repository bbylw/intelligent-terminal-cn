import Section from './Section.jsx'
import { WORKFLOW } from '../data.js'

export default function Workflow() {
  return (
    <Section
      id="workflow"
      index="02"
      kicker="IN YOUR WORKFLOW"
      title="三种立刻能用的用法"
      lead="不必先改变习惯。模型、状态、脚本，各自都能单独受益。"
      tone="raised"
    >
      <div className="cards cards--3">
        {WORKFLOW.map(card => (
          <article className="card reveal" key={card.id}>
            <p className="card-top">
              <span className="card-id">{card.id}</span>
              <span className="card-kicker">{card.kicker}</span>
            </p>
            <h3 className="card-title">{card.title}</h3>
            <p className="card-body">{card.body}</p>
            <a className="link" href={card.link[1]} target="_blank" rel="noreferrer">
              {card.link[0]}
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}
