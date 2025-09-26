import { PropsWithChildren } from 'react'

const Divider = ({ children }: PropsWithChildren) => (
  <div className="relative">
    <div className="absolute inset-0 flex items-center" aria-hidden="true">
      <div className="w-full border-t" />
    </div>
    <div className="relative flex justify-center">
      <div className="bg-background px-8">{children}</div>
    </div>
  </div>
)

export default Divider
