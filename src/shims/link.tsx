import type { AnchorHTMLAttributes } from 'react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string | URL; prefetch?: boolean | null; replace?: boolean; scroll?: boolean }

// ponytail: o pacote escreve as rotas no formato próprio (/produto/…); aqui viram as da loja (/…/p), até ele usar as do núcleo.
const ROUTES: [RegExp, string][] = [
  [/^\/produto\/([^/?#]+)/, '/$1/p'],
  [/^\/colecao\/([^/?#]+)/, '/$1/l'],
  [/^\/promocao\//, '/promocoes/'],
  [/^\/categoria\//, '/'],
]

const storeRoute = (href: string) => {
  const route = ROUTES.find(([from]) => from.test(href))
  return route ? href.replace(...route) : href
}

export default function Link({ href, prefetch, replace, scroll, ...rest }: Props) {
  return <a href={storeRoute(String(href))} {...rest} />
}
