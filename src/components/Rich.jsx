export function Rich({ parts }) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return part
    if (part.href) {
      return (
        <a key={i} href={part.href} target="_blank" rel="noreferrer">
          {part.text}
        </a>
      )
    }
    if (part.kbd) return <kbd key={i}>{part.kbd}</kbd>
    if (part.strong) return <strong key={i}>{part.strong}</strong>
    return part.text
  })
}

const isCombo = value => !value.startsWith('/') && !value.includes(' ') && !value.includes('<')

export function Key({ combo }) {
  if (!isCombo(combo)) return <code className="inline-code">{combo}</code>
  const keys = combo.split('+')
  return (
    <span className="combo">
      {keys.map((k, i) => (
        <span className="combo-part" key={i}>
          {i > 0 && (
            <span className="combo-plus" aria-hidden="true">
              +
            </span>
          )}
          <kbd>{k}</kbd>
        </span>
      ))}
    </span>
  )
}
