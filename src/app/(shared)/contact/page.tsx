import { MailIcon, MapPinnedIcon } from 'lucide-react'

import ContactForm from '@/app/(shared)/contact/contact-form'
import Underlined from '@/components/underlined'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata(
  'Contact Us',
  "Have questions or need assistance? Get in touch with the ClickIn team. We're here to help with any inquiries, feedback, or support you may need."
)

const Page = () => {
  return (
    <div className="relative isolate mx-auto flex max-w-7xl flex-1 flex-col">
      <div className="absolute -bottom-20 -top-20 left-0 -z-10 w-full lg:w-3/5">
        <div className="absolute left-0 top-0 h-1/2 w-full bg-gradient-to-b from-background from-5% via-transparent via-50% to-background lg:h-full lg:bg-gradient-to-r"></div>
        <div className="absolute left-0 top-0 h-full w-full from-background from-5% via-transparent via-50% to-background lg:bg-gradient-to-b"></div>
      </div>
      <div className="flex flex-1 items-center">
        <div className="grid w-full grid-cols-1 max-lg:space-y-20 lg:grid-cols-2">
          <div className="px-6 lg:px-8">
            <div className="mx-auto max-w-xl lg:mx-0 lg:max-w-lg">
              <h2 className="text-3xl font-bold tracking-tight">
                Get in touch
              </h2>
              <p className="mt-6 text-lg leading-8">
                We{"'"}d love to hear from you! Whether you have a question,
                feedback, or just want to say hello, feel free to drop us a
                message. We{"'"}ll get back to you as soon as possible.
              </p>
              <dl className="mt-10 space-y-4 fill-muted-foreground text-base leading-7 text-muted-foreground">
                <div className="flex items-center gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Location</span>
                    <MapPinnedIcon aria-hidden="true" />
                  </dt>
                  <dd>
                    <Underlined
                      href="https://maps.app.goo.gl/eV13oWsjWfVNxGMX6"
                      target="_blank"
                    >
                      Volos, Greece
                    </Underlined>
                  </dd>
                </div>
                <div className="flex items-center gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Email</span>
                    <MailIcon aria-hidden="true" />
                  </dt>
                  <dd>
                    <Underlined href="mailto:hello@clickin.example">
                      hello@clickin.example
                    </Underlined>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="px-6 lg:px-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page
