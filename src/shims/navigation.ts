const here = () => (typeof location === 'undefined' ? null : location)

export const useRouter = () => ({
  push: (url: string) => here()?.assign(url),
  replace: (url: string) => here()?.replace(url),
  refresh: () => here()?.reload(),
  back: () => history.back(),
  prefetch: () => {},
})
export const usePathname = () => here()?.pathname ?? ''
export const useSearchParams = () => new URLSearchParams(here()?.search ?? '')
