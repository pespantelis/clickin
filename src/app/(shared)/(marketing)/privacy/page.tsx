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
  'Privacy Policy',
  'Learn how ClickIn protects your data and privacy. Read our policies on data collection, usage, and sharing.'
)

const sections = [
  {
    title: 'Introduction',
    content: (
      <AccordionContent>
        ClickIn respects your privacy and is committed to protecting your
        personal data. This Privacy Policy describes how we collect, use, and
        safeguard information to support a secure, trusted community for
        photographers and clients. By using ClickIn, you consent to the
        practices outlined here, and we encourage you to read this policy
        carefully to understand your rights.
      </AccordionContent>
    ),
  },
  {
    title: 'Data Collection',
    content: (
      <AccordionContent>
        We collect information to personalize and improve your experience on
        ClickIn. This includes:
        <br />
        <br />
        <ul className="ml-4 list-disc">
          <li>
            <strong>Personal Information:</strong> Information you provide when
            creating or updating your profile, like your name, contact
            information, and photography preferences.
          </li>
          <li>
            <strong>Uploaded Content:</strong> Photos, portfolios, and other
            content shared on your profile.
          </li>
          <li>
            <strong>Usage Data:</strong> Data on interactions with the platform,
            such as searches, profile views, and feature usage.
          </li>
          <li>
            <strong>Device and Technical Information:</strong> Information such
            as your IP address, browser type, and device settings for optimizing
            performance and security.
          </li>
        </ul>
        <br />
        Additionally, we use Better Auth for secure authentication, Neon for
        managing PostgreSQL data storage, and a self-hosted Meilisearch instance
        on DigitalOcean for efficient content searching.
      </AccordionContent>
    ),
  },
  {
    title: 'Use of Data',
    content: (
      <AccordionContent>
        The data we collect enables us to:
        <br />
        <br />
        <ul className="ml-4 list-disc">
          <li>
            <strong>Enhance Platform Functionality:</strong> Optimize search
            features, personalize content, and connect users with photographers
            matching their interests or needs.
          </li>
          <li>
            <strong>Support Platform Security:</strong> Monitor for suspicious
            activities, prevent misuse, and ensure a safe environment.
          </li>
          <li>
            <strong>Improve User Experience:</strong> Understand user
            preferences, tailor recommendations, and streamline interactions
            between clients and photographers.
          </li>
        </ul>
        <br />
        Importantly, ClickIn does not sell or share your data with third-party
        advertisers. Any promotional content you may see is derived from
        internal data to keep the platform relevant to your interests.
      </AccordionContent>
    ),
  },
  {
    title: 'Data Sharing',
    content: (
      <AccordionContent>
        We may share information with trusted service providers who support
        ClickIn&apos;s core functions, such as data hosting, analytics, and
        customer support. These partners adhere to strict confidentiality
        obligations and only use data as necessary to perform their services for
        ClickIn.
        <br />
        <br />
        Specifically, Better Auth manages secure authentication, Neon handles
        PostgreSQL-based data storage, and DigitalOcean hosts our Meilisearch
        instance for search functionality. Each provider follows strict data
        security measures to ensure privacy and integrity. In rare cases, we may
        disclose data if required by law, to protect the rights and safety of
        our users, or to maintain the integrity of the platform. We limit these
        disclosures to ensure minimal exposure of your information.
      </AccordionContent>
    ),
  },
  {
    title: 'Data Security',
    content: (
      <AccordionContent>
        ClickIn employs industry-standard security measures to protect your
        data, including encryption, secure servers, and routine audits to
        prevent unauthorized access or breaches. While we make every effort to
        secure your data, no digital platform can be entirely immune to risks.
      </AccordionContent>
    ),
  },
  {
    title: 'User Rights',
    content: (
      <AccordionContent>
        We believe in transparency and user control over personal information.
        You have the right to:
        <br />
        <br />
        <ul className="ml-4 list-disc">
          <li>
            <strong>Access:</strong> Request a summary of the data we have about
            you.
          </li>
          <li>
            <strong>Update:</strong> Edit your personal information if it&apos;s
            inaccurate or outdated.
          </li>
          <li>
            <strong>Delete:</strong> Request deletion of your data, either by
            closing your account or requesting removal of specific content.
          </li>
        </ul>
        <br />
        To exercise these rights, please contact ClickIn support. We strive to
        process requests promptly, although certain legal obligations may
        require retaining some data for compliance purposes.
      </AccordionContent>
    ),
  },
  {
    title: 'Changes to the Privacy Policy',
    content: (
      <AccordionContent>
        As ClickIn evolves, we may update this Privacy Policy to reflect new
        features, legal requirements, or best practices. We will provide
        notifications for significant changes, and you may review the policy at
        any time on our website. By continuing to use ClickIn after updates, you
        agree to the revised terms.
      </AccordionContent>
    ),
  },
]

const Page = () => (
  <Container>
    <PageHeading>Privacy Policy</PageHeading>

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
