import Image from 'next/image'

import { AspectRatio } from '@/components/ui/aspect-ratio'

export const Thumbnail = ({ src }: { src: string }) => (
  <AspectRatio ratio={4 / 3}>
    <Image
      src={src}
      alt="Image"
      className="object-cover transition duration-300 group-hover:scale-110"
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  </AspectRatio>
)
