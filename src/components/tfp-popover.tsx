import { PropsWithChildren } from 'react'
import { PopperContentProps } from '@radix-ui/react-popper'
import { InfoIcon } from 'lucide-react'

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

type Props = PopperContentProps & PropsWithChildren

const TFPPopover = ({ children, ...props }: Props) => (
  <Popover>
    <PopoverTrigger>
      {children ?? (
        <span className="underline decoration-dotted underline-offset-2">
          TFP
        </span>
      )}
    </PopoverTrigger>
    <PopoverContent
      className="w-64 sm:w-80"
      align="start"
      alignOffset={-16}
      sideOffset={8}
      {...props}
    >
      <div className="flex space-x-4">
        <div>
          <InfoIcon className="size-5" />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-semibold">What is TFP?</h4>
          <p className="text-xs">
            TFP stands for &quot;Time For Print&quot;. It means that the
            photographer offers their services in exchange for prints or digital
            copies of the images instead of monetary compensation (aka for
            free).
          </p>
        </div>
      </div>
    </PopoverContent>
  </Popover>
)

export default TFPPopover
