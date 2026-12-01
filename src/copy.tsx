'use client'

import { useState } from 'react'

const COPY = 'M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4'
const CHECK = 'm5 12.5 4.5 4.5L19 7.5'

export function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  // Sem a área de transferência (no servidor ou fora de HTTPS), fica só o código, que se seleciona com um toque.
  const clipboard = typeof navigator !== 'undefined' && navigator.clipboard

  return (
    <span className="code">
      <code>{code}</code>
      {clipboard && (
        <button
          type="button"
          className="code-copy"
          onClick={() =>
            clipboard.writeText(code).then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 2500)
            })
          }
        >
          <svg className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={copied ? CHECK : COPY} />
          </svg>
          <span aria-live="polite">{copied ? 'Copiado' : 'Copiar'}</span>
        </button>
      )}
    </span>
  )
}
