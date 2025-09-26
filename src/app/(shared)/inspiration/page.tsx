import { Hits } from '@/app/(shared)/inspiration/hits'
import { MeilisearchIndex } from '@/app/(shared)/inspiration/meilisearch-index'
import Container from '@/components/container'
import { PageHeading } from '@/components/page-heading'
import { SelectTag } from '@/components/select-tag'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata(
  'Inspiration Gallery',
  'Dive into a world of creative photography with our Inspiration Gallery. Discover stunning images, unique styles, and fresh ideas to ignite your passion for photography.'
)

const Page = () => (
  <Container>
    <MeilisearchIndex>
      <div className="flex justify-between max-md:flex-col max-md:space-y-12">
        <PageHeading>Get inspired by the most creative shots</PageHeading>
        <SelectTag />
      </div>
      <div className="mt-6 md:mt-12">
        <Hits />
      </div>
    </MeilisearchIndex>
  </Container>
)

export default Page
