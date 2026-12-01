import type { ComponentType, ReactNode } from 'react'

const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

export const island = <P extends { children?: ReactNode }>(name: string, Component: ComponentType<P>) =>
  function Island(props: P) {
    const { children, ...rest } = props
    const slot = children != null && typeof children !== 'string'

    return (
      // @ts-expect-error
      <yampi-island data-c={name} data-p={JSON.stringify(slot ? rest : props)}>
        {/* @ts-expect-error */}
        <Component {...props}>{slot ? <yampi-slot>{children}</yampi-slot> : children}</Component>
      </yampi-island>
    )
  }

export const provider = <P extends { children: ReactNode }>(Component: ComponentType<P>) =>
  function Provider({ children, ...props }: P) {
    return (
      <>
        <Component {...(props as P)}>{children}</Component>
        <script type="application/json" data-provider="" dangerouslySetInnerHTML={{ __html: json(props) }} />
      </>
    )
  }
