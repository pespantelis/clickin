import { Source_Serif_4 } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'

import { getHomePageInfo } from '@/app/(shared)/(home)/server'
import routes from '@/app/routes'
import Container from '@/components/container'
import { EmblaCarousel } from '@/components/embla-carousel'
import { Shots } from '@/components/shots'
import { Button } from '@/components/ui/button'
import { buildMetadata } from '@/lib/metadata'
import { cn } from '@/lib/utils'

const serif = Source_Serif_4({
  subsets: ['latin'],
  weight: '400',
})

export const metadata = buildMetadata(
  'Find Your Perfect Photographer',
  'Discover talented photographers ready to bring your creative vision to life on ClickIn. Connect with professionals for events, product shoots, and creative collaborations.'
)

const Page = async () => {
  const data = await getHomePageInfo()

  return (
    <>
      <Container className="text-center">
        <h1
          className={cn(
            'mx-auto mt-10 max-w-xl text-center text-5xl leading-[1.125] tracking-tight md:text-6xl lg:text-7xl',
            serif.className
          )}
        >
          Find your perfect photographer
        </h1>

        <h2 className="my-8 font-normal sm:text-lg md:text-xl">
          Discover talented photographers ready to bring your creative vision to
          life.
        </h2>

        <Button size="lg" asChild>
          <Link href={routes.explore}>Explore now</Link>
        </Button>
      </Container>

      <div className="py-20">
        <EmblaCarousel>
          {[...(data.users || []), ...(data.users || [])].map((user, index) => (
            <div
              key={index}
              className="group relative mx-3 h-48 w-48 flex-none transform-gpu md:h-64 md:w-64"
            >
              <Link href={routes.profile(user.username)}>
                <Image
                  className="rounded-xl object-cover group-hover:[mask-image:radial-gradient(circle,rgba(255,255,255,1)_20%,rgba(0,0,0,0.5)_80%)]"
                  src={user.image}
                  alt={`scroll-image-${index}`}
                  fill
                />
                <span className="absolute bottom-3 left-4 w-full translate-y-8 transform truncate pr-8 font-medium text-white transition-transform duration-300 ease-in-out group-hover:translate-y-0">
                  @{user.username}
                </span>
              </Link>
            </div>
          ))}
        </EmblaCarousel>
      </div>

      <Container className="mb-32 mt-10 text-center">
        <h2 className="mb-12 text-3xl tracking-tight md:text-4xl lg:text-5xl">
          Explore inspiring shots
        </h2>

        <Shots
          shots={data.shots || []}
          className="max-sm:[&>li:nth-child(n+13)]:hidden"
        />

        <Button size="lg" variant="outline" className="mt-14" asChild>
          <Link href={routes.inspiration}>Browse more shots</Link>
        </Button>
      </Container>

      <div className="bg-primary">
        <Container className="max-w-2xl space-y-8 py-28 text-center">
          <h1
            className={cn(
              'mx-auto text-4xl tracking-tight text-gray-800 sm:text-5xl',
              serif.className
            )}
          >
            Unlock new opportunities
          </h1>

          <h2 className="mx-auto max-w-xl text-lg leading-relaxed text-gray-800 md:max-w-2xl md:text-xl">
            Become part of a growing network of talented photographers. Whether
            you&apos;re looking for clients or new creative projects, ClickIn
            helps you showcase your work, connect with potential clients, and
            grow your business.
          </h2>

          <Button size="lg" variant="secondary" asChild>
            <Link href={routes.signUp}>Join now</Link>
          </Button>
        </Container>
      </div>
    </>
  )
}

export default Page
