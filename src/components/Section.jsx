export default function Section({ id, index, kicker, title, lead, tone, children }) {
  return (
    <section className={`section${tone ? ` section--${tone}` : ''}`} id={id}>
      <div className="container">
        <header className="sec-head reveal">
          <p className="sec-rail">
            <span className="sec-index">{index}</span>
            <span className="sec-kicker">{kicker}</span>
          </p>
          <h2 className="sec-title">{title}</h2>
          {lead && <p className="sec-lead">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
