import { useState } from 'react'

export default function CommandBar({ command, label = '复制命令' }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
    } catch {
      const field = document.createElement('textarea')
      field.value = command
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      field.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="cmdbar">
      <span className="cmdbar-caret" aria-hidden="true">
        &gt;
      </span>
      <code className="cmdbar-code">{command}</code>
      <button type="button" className="cmdbar-copy" onClick={copy} aria-label={label}>
        {copied ? '已复制' : '复制'}
      </button>
    </div>
  )
}
