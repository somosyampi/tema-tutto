import type { FormHTMLAttributes } from 'react'

export default function Form({ action, ...rest }: FormHTMLAttributes<HTMLFormElement> & { action: string }) {
  return <form action={action} {...rest} />
}
