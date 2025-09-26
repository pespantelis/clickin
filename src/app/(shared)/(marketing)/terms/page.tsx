import Container from '@/components/container'
import { PageHeading } from '@/components/page-heading'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata(
  'Terms of Service',
  'Read our terms of service to understand the guidelines, policies, and agreements for using ClickIn.'
)

const sections = [
  {
    title: 'Overview and Acceptance',
    content: (
      <AccordionContent>
        ClickIn offers photographers a platform to share and showcase their
        work, connect with potential clients, and explore others’ portfolios. By
        accessing ClickIn, users agree to adhere to these Terms and any updates.
        ClickIn reserves the right to amend the Terms to meet legal requirements
        or improve platform operations. Notice of significant updates will be
        provided, and continued use after modifications implies acceptance.
      </AccordionContent>
    ),
  },
  {
    title: 'User Content',
    content: (
      <AccordionContent>
        Users retain full ownership of all content uploaded to ClickIn. By
        sharing, users grant ClickIn a worldwide, royalty-free license to
        display, promote, and distribute content across ClickIn’s services,
        including marketing channels. This license supports ClickIn’s commitment
        to providing a vibrant, searchable photography community. ClickIn may
        resize or adapt images for optimal display but won’t alter the artistic
        integrity of users’ work. If users delete content or close accounts,
        ClickIn will cease using the content except where archived or required
        for legal compliance.
      </AccordionContent>
    ),
  },
  {
    title: 'Community Guidelines',
    content: (
      <AccordionContent>
        ClickIn values a supportive, professional environment. Users must ensure
        they hold the necessary rights for any uploaded content. Content that
        includes abusive, illegal, or harmful material is strictly prohibited
        and will lead to content removal and potential account suspension. Users
        are encouraged to maintain respectful interactions and may report
        inappropriate content or behavior through ClickIn’s reporting tools.
        ClickIn actively monitors and responds to content flagged as offensive
        or harmful to foster a safe, positive community experience.
      </AccordionContent>
    ),
  },
  {
    title: 'Intellectual Property and Copyright',
    content: (
      <AccordionContent>
        Users are responsible for ensuring that content uploaded does not
        infringe on others’ intellectual property rights. If users identify
        unauthorized use of their work, they should notify ClickIn for review
        and possible removal. ClickIn may, at its discretion, remove any
        infringing material or restrict access to the platform for users who
        violate this policy. Additionally, ClickIn holds rights to its own
        branding, trademarks, and assets, which cannot be reproduced or used
        without explicit permission.
      </AccordionContent>
    ),
  },
  {
    title: 'Limitations of Liability',
    content: (
      <AccordionContent>
        ClickIn strives to maintain a secure and dependable platform, but cannot
        be held liable for damages resulting from user interactions, technical
        disruptions, or third-party actions. Users are responsible for
        interactions with clients or photographers and should take appropriate
        precautions when engaging in agreements outside the platform. While
        ClickIn does its best to ensure platform functionality and user
        satisfaction, the platform disclaims liability for any loss of data or
        damages related to use, errors, or downtime.
      </AccordionContent>
    ),
  },
  {
    title: 'Termination and Amendments',
    content: (
      <AccordionContent>
        Users are free to delete their accounts at any time, upon which ClickIn
        will remove user data and content except where retention is required for
        legal or operational reasons. ClickIn may suspend or terminate accounts
        for violations of these Terms or at the user’s request. Any amendments
        to the Terms will be announced, especially those impacting user rights
        or responsibilities, and users may be asked to accept these changes to
        continue platform access.
      </AccordionContent>
    ),
  },
]

const Page = () => (
  <Container>
    <PageHeading>Terms of Service</PageHeading>

    <Accordion
      type="single"
      className="mt-4 w-full space-y-2 md:mt-8"
      aria-label="Terms of Service sections"
      collapsible
    >
      {sections.map((item, index) => (
        <AccordionItem
          key={item.title}
          value={'item-' + index}
          className="rounded-lg border px-8 py-2"
        >
          <AccordionTrigger>
            {index + 1}. {item.title}
          </AccordionTrigger>
          {item.content}
        </AccordionItem>
      ))}
    </Accordion>
  </Container>
)

export default Page
