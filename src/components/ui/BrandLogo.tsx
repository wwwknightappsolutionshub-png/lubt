import Image from 'next/image'

export function BrandLogo({
  src,
  alt,
  className = 'h-10 w-auto',
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
}) {
  const isSvg = src.toLowerCase().includes('.svg')

  if (isSvg) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={className} loading={priority ? 'eager' : 'lazy'} />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={180}
      height={58}
      className={className}
      priority={priority}
    />
  )
}
