import type { ImgHTMLAttributes } from 'react'
import { preload } from 'react-dom'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { src: string; fill?: boolean; priority?: boolean; quality?: number; unoptimized?: boolean; placeholder?: string }

const WIDTHS = [96, 256, 384, 640, 828, 1200, 1920]
const FILL = { position: 'absolute', height: '100%', width: '100%', inset: 0, color: 'transparent' } as const

const resized = (src: string, width: number) => `/_yampi/img?url=${encodeURIComponent(src)}&w=${width}`

// Sem `sizes`, o navegador lê os descritores `w` do srcset como se a imagem ocupasse a tela inteira.
const sizesOf = (sizes: string | undefined, width: Props['width'], fill?: boolean) => sizes ?? (!fill && Number(width) > 0 ? `${Number(width)}px` : undefined)

function sources(src: string, sizes?: string) {
  // O redimensionador da plataforma só aceita fotos da Yampi: arquivo do tema e capa do YouTube vão como estão.
  if (!/^https:\/\/[^/]+\.yampi\.me\//.test(src)) return { srcSet: undefined, src, sizes: undefined }
  const fractions = [...(sizes ?? '').matchAll(/(\d+)vw/g)].map((match) => Number(match[1]) / 100)
  // ponytail: larguras até 2400 px vezes a maior fração do `sizes`, a tela de um celular de densidade 3; numa tela grande de densidade 2, um `sizes` de fração única pode pedir uma foto um pouco menor que a ideal.
  const widths = fractions.length ? WIDTHS.filter((width, index) => width >= 640 * Math.min(...fractions) && (width <= 2400 * Math.max(...fractions) || index === 0)) : WIDTHS
  return { srcSet: widths.map((width) => `${resized(src, width)} ${width}w`).join(', '), src: resized(src, widths[widths.length - 1]), sizes }
}

export function getImageProps({ src, sizes, fill, priority, quality, unoptimized, placeholder, ...rest }: Props) {
  return { props: { decoding: 'async' as const, ...sources(src, sizesOf(sizes, rest.width, fill)), ...rest } }
}

export default function Image({ src, sizes, fill, priority, quality, unoptimized, placeholder, style, loading = priority ? 'eager' : 'lazy', fetchPriority, ...rest }: Props) {
  const image = sources(src, sizesOf(sizes, rest.width, fill))
  if (loading === 'eager' || priority) preload(image.src, { as: 'image', imageSrcSet: image.srcSet, imageSizes: image.sizes, fetchPriority })

  return <img decoding="async" loading={loading} fetchPriority={fetchPriority} sizes={image.sizes} srcSet={image.srcSet} src={image.src} style={fill ? { ...FILL, ...style } : style} {...rest} />
}
