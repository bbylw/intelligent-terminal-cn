export default function Section({ id, index, title, lead, tint, children }) {
  return (
    <section className={`section${tint ? ' tint' : ''}`} id={id}>
      <div className="container">
        <div className="sec-head reveal">
          <span className="sec-index">{index}</span>
          <div>
            <h2>{title}</h2>
            {lead && <p className="lead">{lead}</p>}
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}
