'use client'

import { ComponentPropsWithoutRef } from 'react'
import { LinkIcon, MessageCircleWarningIcon, Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'

import routes from '@/app/routes'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useDeleteShotDialog } from '@/hooks/use-delete-shot-dialog'
import { useReportShotDialog } from '@/hooks/use-report-shot-dialog'
import { useSession } from '@/lib/auth-client'
import { env } from '@/lib/env'

type ShotMenuProps = {
  shotId: string
  userId: string
  redirectUrl?: string
} & ComponentPropsWithoutRef<typeof DropdownMenuContent>

const ShotDropdownMenu = ({
  children,
  shotId,
  userId,
  redirectUrl,
  ...props
}: ShotMenuProps) => {
  const { data: session } = useSession()
  const openReportShotDialog = useReportShotDialog()
  const openDeleteShotDialog = useDeleteShotDialog()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>{children}</DropdownMenuTrigger>
      <DropdownMenuContent forceMount {...props}>
        <DropdownMenuItem
          onClick={() => {
            navigator.clipboard.writeText(
              env.NEXT_PUBLIC_APP_URL + routes.shot(shotId)
            )
            toast.info('Link copied to clipboard!')
          }}
        >
          <LinkIcon /> Copy link
        </DropdownMenuItem>
        {session?.user?.id === userId ? (
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            onClick={() => openDeleteShotDialog(shotId, redirectUrl)}
          >
            <Trash2Icon /> Delete
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            onClick={() => openReportShotDialog(shotId)}
          >
            <MessageCircleWarningIcon /> Report
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { ShotDropdownMenu }
