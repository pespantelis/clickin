'use client'

import { useEffect } from 'react'

import { captureException } from '@/lib/error'

const Error = ({ error }: { error: Error & { digest?: string } }) => {
  useEffect(() => {
    captureException(error)
  }, [error])

  return (
    <div className="items-top relative flex justify-center sm:items-center">
      <div className="mx-auto max-w-xl sm:px-6 lg:px-8">
        <div className="flex items-center pt-8 sm:justify-start sm:pt-0">
          <div className="ml-4 tracking-wider text-foreground">
            Something went wrong. Please, try again.
          </div>
        </div>
      </div>
    </div>
  )
}

export default Error
