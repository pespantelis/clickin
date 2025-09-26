import Image from 'next/image'
import Link from 'next/link'

import { getAboutPageInfo } from '@/app/(shared)/(marketing)/about/server'
import routes from '@/app/routes'
import { Button } from '@/components/ui/button'
import { buildMetadata } from '@/lib/metadata'

import HeroImage1 from './cat.webp'
import CommunityImage from './community.webp'
import HeroImage3 from './food.webp'
import HeroImage5 from './island.webp'
import JoinImage from './join.webp'
import HeroImage2 from './model.webp'
import HeroImage4 from './wedding.webp'

const values = [
  {
    name: 'Creativity',
    description:
      'We encourage you to explore, and push the boundaries of your creativity. ClickIn is a place where your unique perspective is celebrated.',
  },
  {
    name: 'Community',
    description:
      "Photography is more than just an art form; it's a shared experience. We are building a community that supports, educates, and uplifts each other.",
  },
  {
    name: 'Authenticity',
    description:
      "We believe in the power of genuine storytelling. At ClickIn, your photography is not just content - it's your voice, and we're here to amplify it.",
  },
]

export const metadata = buildMetadata(
  'About Us',
  "Learn about ClickIn's mission, values, and our passion for creating a platform where photographers and creators come together."
)

const Page = async () => {
  const data = await getAboutPageInfo()

  const stats = [
    { label: 'Active photographers', value: data?.photographersCount },
    { label: 'Stunning shots', value: data?.shotsCount },
  ]

  return (
    <>
      {/* Hero section */}
      <div className="relative isolate -z-10">
        <svg
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-[64rem] w-full stroke-border [mask-image:radial-gradient(32rem_32rem_at_center,white,transparent)]"
          data-id="1"
        >
          <defs data-id="2">
            <pattern
              id="theme-aware-pattern"
              x="50%"
              y="-1"
              width="200"
              height="200"
              patternUnits="userSpaceOnUse"
              data-id="3"
            >
              <path d="M.5 200V.5H200" fill="none" data-id="4"></path>
            </pattern>
          </defs>
          <svg
            x="50%"
            y="-1"
            className="overflow-visible fill-background"
            data-id="5"
          >
            <path
              d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
              strokeWidth="0"
              data-id="6"
            ></path>
          </svg>
          <rect
            width="100%"
            height="100%"
            strokeWidth="0"
            fill="url(#theme-aware-pattern)"
            data-id="7"
          ></rect>
        </svg>
        <div
          aria-hidden="true"
          className="absolute left-1/2 right-0 top-0 -z-10 -ml-24 transform-gpu overflow-hidden blur-3xl lg:ml-24 xl:ml-48"
        >
          <div
            style={{
              clipPath:
                'polygon(63.1% 29.5%, 100% 17.1%, 76.6% 3%, 48.4% 0%, 44.6% 4.7%, 54.5% 25.3%, 59.8% 49%, 55.2% 57.8%, 44.4% 57.2%, 27.8% 47.9%, 35.1% 81.5%, 0% 97.7%, 39.2% 100%, 35.2% 81.4%, 97.2% 52.8%, 63.1% 29.5%)',
            }}
            className="aspect-[801/1036] w-[50.0625rem] bg-gradient-to-tr from-primary to-secondary opacity-30"
          />
        </div>
        <div className="overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 pb-32 lg:px-8">
            <div className="mx-auto max-w-2xl gap-x-14 lg:mx-0 lg:flex lg:max-w-none lg:items-center">
              <div className="w-full max-w-xl lg:shrink-0 xl:max-w-2xl">
                <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
                  A world seen through your eyes.
                </h1>
                <p className="relative mt-6 text-lg leading-8 text-muted-foreground sm:max-w-md lg:max-w-none">
                  At ClickIn, we believe in the power of photography to tell
                  stories, evoke emotions, and connect people across the globe.
                  Whether you&apos;re a professional photographer or an
                  enthusiast, ClickIn is your platform to showcase your work,
                  find inspiration, and connect with a community that shares
                  your passion for visual storytelling.
                </p>
              </div>
              <div className="mt-14 flex justify-end gap-8 sm:-mt-44 sm:justify-start sm:pl-20 lg:mt-0 lg:pl-0">
                <div className="ml-auto w-44 flex-none space-y-8 pt-32 sm:ml-0 sm:pt-80 lg:order-last lg:pt-36 xl:order-none xl:pt-80">
                  <div className="relative">
                    <Image
                      src={HeroImage1}
                      alt=""
                      className="aspect-[2/3] w-full rounded-xl border border-muted-foreground/60 object-cover shadow-xl"
                      width={200}
                      priority
                    />
                  </div>
                </div>
                <div className="mr-auto w-44 flex-none space-y-8 sm:mr-0 sm:pt-52 lg:pt-36">
                  <div className="relative">
                    <Image
                      src={HeroImage2}
                      alt=""
                      className="aspect-[2/3] w-full rounded-xl border border-muted-foreground/60 object-cover shadow-xl"
                      width={200}
                      priority
                    />
                  </div>
                  <div className="relative">
                    <Image
                      src={HeroImage3}
                      alt=""
                      className="aspect-[2/3] w-full rounded-xl border border-muted-foreground/60 object-cover shadow-xl"
                      width={200}
                      priority
                    />
                  </div>
                </div>
                <div className="w-44 flex-none space-y-8 pt-32 sm:pt-0">
                  <div className="relative">
                    <Image
                      src={HeroImage4}
                      alt=""
                      className="aspect-[2/3] w-full rounded-xl border border-muted-foreground/60 object-cover shadow-xl"
                      width={200}
                      priority
                    />
                  </div>
                  <div className="relative">
                    <Image
                      src={HeroImage5}
                      alt=""
                      className="aspect-[2/3] w-full rounded-xl border border-muted-foreground/60 object-cover shadow-xl"
                      width={200}
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content section */}
      <div className="mx-auto -mt-12 max-w-7xl px-6 sm:mt-0 lg:px-8 xl:-mt-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our mission
          </h2>
          <div className="mt-6 flex flex-col gap-x-8 gap-y-20 lg:flex-row">
            <div className="lg:w-full lg:max-w-2xl lg:flex-auto">
              <p className="text-xl leading-8 text-muted-foreground">
                Our mission is to create a vibrant community where photographers
                can thrive. At ClickIn, we connect photographers with a broader
                audience, inspire creativity, and offer a supportive environment
                where ideas and opportunities flourish. We&apos;re here to turn
                your passion into powerful visual narratives, one photo at a
                time.
              </p>
              <div className="mt-10 max-w-xl text-base leading-7 text-muted-foreground/80">
                <p>
                  By providing a platform that bridges the gap between
                  photographers and those who appreciate their work, we aim to
                  foster a deeper connection through visual storytelling.
                  ClickIn is your space to share your vision, find inspiration,
                  and collaborate with others who share your passion for
                  photography.
                </p>
                <p className="pt-10">
                  ClickIn is just getting started, but the future is bright. In
                  the coming months, we plan to introduce new features, expand
                  our community, and explore exciting collaborations with
                  industry leaders and emerging talents. Our goal is to make
                  ClickIn not just a platform, but a hub for photographers
                  around the world. Thank you for being part of this journey -
                  we can&apos;t wait to see where it takes us.
                </p>
              </div>
            </div>
            <div className="hidden lg:flex lg:flex-auto lg:justify-center">
              <dl className="w-64 space-y-8 xl:w-80">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col-reverse gap-y-4"
                  >
                    <dt className="text-base leading-7 text-muted-foreground">
                      {stat.label}
                    </dt>
                    <dd className="text-5xl font-semibold tracking-tight">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Image section */}
      <div className="mt-32 sm:mt-40 xl:mx-auto xl:max-w-7xl xl:px-8">
        <Image
          src={CommunityImage}
          alt=""
          className="aspect-[5/2] w-full border border-muted-foreground/60 object-cover shadow-xl xl:rounded-xl"
          width={1280}
        />
      </div>

      {/* Values section */}
      <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-40 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our values
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            At ClickIn, we hold a set of core values that guide our actions and
            define our community. We believe that photography is more than just
            images - it&apos;s a powerful tool for connection, expression, and
            transformation.
          </p>
        </div>
        <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-base leading-7 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.name}>
              <dt className="font-semibold">{value.name}</dt>
              <dd className="mt-1 text-muted-foreground">
                {value.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Join section */}
      <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-40 lg:px-8">
        <div className="relative mx-auto max-w-2xl lg:max-w-none">
          <div className="lg:grid lg:grid-cols-12">
            <div className="relative z-10 hidden lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:block lg:bg-transparent lg:py-16">
              <div className="mx-auto max-w-md px-6 sm:max-w-3xl lg:max-w-none lg:p-0">
                <div className="aspect-h-6 aspect-w-10 sm:aspect-h-1 sm:aspect-w-2 lg:aspect-w-1">
                  <Image
                    src={JoinImage}
                    alt=""
                    className="rounded-xl border border-muted-foreground/60 object-cover object-center shadow-xl"
                    width={480}
                  />
                </div>
              </div>
            </div>

            <div className="relative lg:col-span-10 lg:col-start-3 lg:row-start-1 lg:grid lg:grid-cols-10 lg:items-center lg:rounded-3xl">
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden overflow-hidden rounded-3xl opacity-25 lg:block"
              >
                <svg
                  fill="none"
                  width={404}
                  height={384}
                  viewBox="0 0 404 384"
                  aria-hidden="true"
                  className="absolute bottom-full left-full -translate-x-2/3 translate-y-1/3 transform xl:bottom-auto xl:top-0 xl:translate-y-0"
                >
                  <defs>
                    <pattern
                      x={0}
                      y={0}
                      id="64e643ad-2176-4f86-b3d7-f2c5da3b6a6d"
                      width={20}
                      height={20}
                      patternUnits="userSpaceOnUse"
                    >
                      <rect
                        x={0}
                        y={0}
                        fill="currentColor"
                        width={4}
                        height={4}
                        className="text-primary"
                      />
                    </pattern>
                  </defs>
                  <rect
                    fill="url(#64e643ad-2176-4f86-b3d7-f2c5da3b6a6d)"
                    width={404}
                    height={384}
                  />
                </svg>
                <svg
                  fill="none"
                  width={404}
                  height={384}
                  viewBox="0 0 404 384"
                  aria-hidden="true"
                  className="absolute top-full -translate-x-1/3 -translate-y-1/3 transform xl:-translate-y-1/2"
                >
                  <defs>
                    <pattern
                      x={0}
                      y={0}
                      id="64e643ad-2176-4f86-b3d7-f2c5da3b6a6d"
                      width={20}
                      height={20}
                      patternUnits="userSpaceOnUse"
                    >
                      <rect
                        x={0}
                        y={0}
                        fill="currentColor"
                        width={4}
                        height={4}
                        className="text-primary"
                      />
                    </pattern>
                  </defs>
                  <rect
                    fill="url(#64e643ad-2176-4f86-b3d7-f2c5da3b6a6d)"
                    width={404}
                    height={384}
                  />
                </svg>
              </div>
              <div className="relative mx-auto space-y-6 sm:max-w-3xl lg:col-span-6 lg:col-start-4 lg:max-w-none lg:p-0">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Join our community
                </h2>
                <p className="text-lg text-muted-foreground">
                  Connect with photographers from all over the world. Share your
                  vision, explore new perspectives, and grow your skills with
                  like-minded creators. Ready to elevate your journey?
                </p>
                <Button size="lg" asChild>
                  <Link href={routes.signUp}>Get started now</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Page
