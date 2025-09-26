import { ReactNode } from 'react'

export const PageHeading = ({ children }: { children: ReactNode }) => (
  <h2 className="text-2xl font-medium leading-10">{children}</h2>
)
