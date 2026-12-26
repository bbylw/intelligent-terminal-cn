import Section from './Section.jsx'
import { Key } from './Rich.jsx'
import { FEATURES } from '../data.js'

function Shot({ image, alt }) {
  return (
    <div className="shot">
      <div className="shot-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>Intelligent Terminal</span>
      </div>
      <img src={image} alt={alt} loading="lazy" decoding="async" />
    </div>
  )
}

function Keys({ keys }) {
  return (
    <p className="feature-keys">
      {keys.map(([combo, label]) => (
        <span className="feature-key" key={combo}>
          <Key combo={combo} />
          {label}
        </span>
      ))}
    </p>
  )
}

export default function Features() {
  return (
    <Section
      id="features"
      index="05"
      kicker="FEATURES"
      title="贴着命令行走"
      lead="每个功能都长在原来的终端上：侧边栏、面板、状态栏、命令面板，没有另起一套界面。"
      tone="raised"
    >
      {FEATURES.primary.map((feature, i) => (
        <article className={`feature${i % 2 ? ' feature--flip' : ''} reveal`} key={feature.id}>
          <div className="feature-media">
            <Shot image={feature.image} alt={feature.alt} />
            {feature.extra && (
              <figure className="feature-extra">
                <img src={feature.extra.image} alt={feature.extra.alt} loading="lazy" decoding="async" />
                <figcaption>{feature.extra.caption}</figcaption>
              </figure>
            )}
          </div>
          <div className="feature-copy">
            <p className="feature-top">
              <span className="feature-id">{feature.id}</span>
              <span className="feature-kicker">{feature.kicker}</span>
            </p>
            <h3 className="feature-title">{feature.title}</h3>
            <ul className="ticks">
              {feature.points.map(point => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Keys keys={feature.keys} />
          </div>
        </article>
      ))}

      <div className="fcard-grid">
        {FEATURES.grid.map(feature => (
          <article className="fcard reveal" key={feature.id}>
            <div className={`fcard-media${feature.wide ? ' fcard-media--wide' : ''}`}>
              <img src={feature.image} alt={feature.alt} loading="lazy" decoding="async" />
            </div>
            <div className="fcard-body">
              <p className="feature-top">
                <span className="feature-id">{feature.id}</span>
                <span className="feature-kicker">{feature.kicker}</span>
              </p>
              <h3 className="fcard-title">{feature.title}</h3>
              <p className="fcard-text">{feature.body}</p>
              <Keys keys={feature.keys} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
