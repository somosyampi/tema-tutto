'use client'

import { useEffect, useState } from 'react'

// ponytail: o fuso é o de Brasília fixo (UTC−3, sem horário de verão desde 2019); se ele voltar, use o Intl com America/Sao_Paulo.
const BRASILIA = 3 * 3_600_000
const DAY = 86_400_000

export function deadline(mode: string, end: string | null | undefined, now: number) {
  if (mode === 'diaria') return Math.floor((now - BRASILIA) / DAY + 1) * DAY + BRASILIA
  if (mode !== 'data' || !end) return null
  const text = end.trim()
  const iso = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2})[:h](\d{2}))?$/)
  const br = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:,?\s+(?:às\s+)?(\d{1,2})[:h](\d{2}))?$/)
  const parts = iso ? iso.slice(1) : br ? [br[3], br[2], br[1], br[4], br[5]] : null
  if (!parts) return null
  const [year, month, day, hour, minute] = parts.map((part, index) => (part === undefined ? (index === 3 ? 23 : 59) : Number(part)))
  const time = new Date(Date.UTC(year, month - 1, day, hour, minute))
  // O Date.UTC leva 31/02 e 25:00 adiante no calendário: a data que não volta igual foi digitada errada.
  if (time.getUTCMonth() !== month - 1 || time.getUTCDate() !== day || time.getUTCHours() !== hour || time.getUTCMinutes() !== minute) return null
  return time.getTime() + BRASILIA
}

const two = (value: number) => String(value).padStart(2, '0')

type Props = { mode: string; end?: string | null; label?: string | null }

const browser = typeof window !== 'undefined'

export function Countdown({ mode, end, label }: Props) {
  // No servidor o relógio fica parado: o HTML vai para o cache, e quem conta é o navegador.
  const [now, setNow] = useState(() => (browser ? Date.now() : null))
  const [calm] = useState(() => browser && matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), calm ? 30_000 : 1000)
    return () => clearInterval(timer)
  }, [calm])

  const target = deadline(mode, end, now ?? Date.now())
  if (target === null) return null
  if ((now ?? Date.now()) >= target)
    return (
      <p className="timer" data-over="">
        <span className="timer-over">Oferta encerrada</span>
      </p>
    )
  if (now === null) {
    const date = new Date(target - BRASILIA)
    return (
      <p className="timer">
        {label && <span className="timer-label">{label}</span>}
        <span className="timer-when">
          {mode === 'diaria' ? 'hoje, à meia-noite' : `${two(date.getUTCDate())}/${two(date.getUTCMonth() + 1)} às ${two(date.getUTCHours())}h${two(date.getUTCMinutes())}`}
        </span>
      </p>
    )
  }

  const left = Math.floor((target - now) / 1000)
  const days = Math.floor(left / 86_400)
  const units: [string, string][] = [
    ...(days > 0 ? [[String(days), days === 1 ? 'dia' : 'dias'] as [string, string]] : []),
    [two(Math.floor(left / 3600) % 24), 'h'],
    [two(Math.floor(left / 60) % 60), 'min'],
    ...(calm ? [] : [[two(left % 60), 's'] as [string, string]]),
  ]

  return (
    <p className="timer" role="timer">
      {label && <span className="timer-label">{label}</span>}
      <span className="timer-units">
        {units.map(([value, unit]) => (
          <span key={unit} className="timer-unit">
            <b>{value}</b>
            <small>{unit}</small>
          </span>
        ))}
      </span>
    </p>
  )
}
