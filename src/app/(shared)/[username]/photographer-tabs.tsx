'use client'

import { useState } from 'react'

import * as About from '@/app/(shared)/[username]/about-sections'
import { MeilisearchIndex } from '@/app/(shared)/[username]/meilisearch-index'
import { PhotographerProfile } from '@/app/(shared)/[username]/types'
import Work from '@/app/(shared)/[username]/work/work'
import { SelectTag } from '@/components/select-tag'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const PhotographerTabs = ({ data }: { data: PhotographerProfile }) => {
  const [selectedTab, setSelectedTab] = useState('work')

  return (
    <MeilisearchIndex id={data.id}>
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <div className="flex justify-between">
          <TabsList>
            <TabsTrigger value="work">Work</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
          </TabsList>

          {selectedTab === 'work' && <SelectTag />}
        </div>

        <div className="mt-6">
          <TabsContent value="work">
            <Work />
          </TabsContent>
          <TabsContent value="about">
            <About.Root>
              <About.Column>
                <About.Bio value={data.bio} username={data.username} />
                <About.Location value={data.location} />
              </About.Column>
              <About.Column>
                <About.PhotographerLevel value={data.level} />
                <About.MemberSince value={data.createdAt} />
                <About.Links items={data.links || []} />
              </About.Column>
            </About.Root>
          </TabsContent>
        </div>
      </Tabs>
    </MeilisearchIndex>
  )
}

export { PhotographerTabs }
