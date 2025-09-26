'use client'

import { ReactNode } from 'react'
import AutoScroll from 'embla-carousel-auto-scroll'
import useEmblaCarousel from 'embla-carousel-react'

const EmblaCarousel = ({ children }: { children: ReactNode }) => {
  const [emblaRef] = useEmblaCarousel(
    {
      align: 'start',
      loop: true,
    },
    [
      AutoScroll({
        speed: 1,
        startDelay: 0,
        playOnInit: true,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  )

  return (
    <div className="mx-auto w-full max-w-[120rem] [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y touch-pinch-zoom">{children}</div>
      </div>
    </div>
  )
}

export { EmblaCarousel }
