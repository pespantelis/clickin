import { BlocksIcon } from 'lucide-react'

import { Alert, AlertDescription } from '@/components/ui/alert'

const MoreFiltersAlert = () => (
  <Alert className="mt-16 w-52 border-blue-800/40 pb-3 text-blue-800/80 dark:border-blue-100/40 dark:text-blue-100/80 [&>svg]:text-blue-800/80 dark:[&>svg]:text-blue-100/80">
    <BlocksIcon strokeWidth={1.5} className="h-4 w-4" />
    <AlertDescription>
      More filters on the way. Keep exploring!
    </AlertDescription>
  </Alert>
)

export { MoreFiltersAlert }
