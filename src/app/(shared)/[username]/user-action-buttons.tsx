'use client'

import * as React from 'react'
import { createContext, useContext, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRightIcon,
  CheckIcon,
  EllipsisVerticalIcon,
  ReplyIcon,
  ShieldAlertIcon,
} from 'lucide-react'
import { toast } from 'sonner'

import {
  acceptConnectionRequestAction,
  removeConnectionAction,
  sendConnectionRequestAction,
} from '@/app/(shared)/[username]/actions'
import { ConnectionMetadata } from '@/app/(shared)/[username]/types'
import routes from '@/app/routes'
import { AuthRequiredButton } from '@/components/auth-required-button'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useReportUserDialog } from '@/hooks/use-report-user-dialog'
import { useSendMessageDialog } from '@/hooks/use-send-message-dialog'
import { useSession } from '@/lib/auth-client'
import { captureException } from '@/lib/error'

type Props = {
  id: string
  name: string
  connectionStatus: ConnectionMetadata['status']
}

const UserActionButtons = ({ id, name, connectionStatus }: Props) => {
  const { data: session } = useSession()
  const openSendMessageDialog = useSendMessageDialog()
  const openReportUserDialog = useReportUserDialog()

  // Guest
  if (!session?.user) {
    return (
      <>
        <AuthRequiredButton>Connect</AuthRequiredButton>
        <AuthRequiredButton variant="outline">Send message</AuthRequiredButton>
      </>
    )
  }

  // Owner
  if (session?.user?.id === id) {
    return (
      <>
        <Button variant="outline" asChild>
          <Link href={routes.settings}>Edit profile</Link>
        </Button>
      </>
    )
  }

  // Member
  return (
    <>
      <ConnectionButtonProvider id={id} connectionStatus={connectionStatus}>
        <ConnectionButton />
      </ConnectionButtonProvider>

      <Button variant="outline" onClick={() => openSendMessageDialog(id, name)}>
        Send message
      </Button>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost">
            <EllipsisVerticalIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={() => openReportUserDialog(id, name)}>
            <ShieldAlertIcon /> Report
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}

type ConnectionButtonContextType = {
  id: string
  status: ConnectionMetadata['status']
  change: (status: ConnectionMetadata['status']) => void
}

const ConnectionButtonContext = createContext<
  ConnectionButtonContextType | undefined
>(undefined)

type ConnectionButtonProviderProps = {
  id: string
  connectionStatus: ConnectionMetadata['status']
  children: React.ReactNode
}
const ConnectionButtonProvider = ({
  children,
  id,
  connectionStatus,
}: ConnectionButtonProviderProps) => {
  const [status, setStatus] = useState(connectionStatus)

  const value = useMemo<ConnectionButtonContextType>(
    () => ({ id, status, change: setStatus }),
    [id, status]
  )

  return (
    <ConnectionButtonContext.Provider value={value}>
      {children}
    </ConnectionButtonContext.Provider>
  )
}

const useConnectionButton = () => {
  const context = useContext(ConnectionButtonContext)
  if (context === undefined) {
    throw new Error(
      'useConnectionButton must be used within an ConnectionButtonProvider'
    )
  }
  return context as ConnectionButtonContextType
}

const ConnectionButton = () => {
  const { status } = useConnectionButton()

  switch (status) {
    case 'connected':
      return <ConnectedButton />
    case 'requested':
      return <RequestSentButton />
    case 'received':
      return <AcceptRequestButton />
    case 'none':
    default:
      return <ConnectButton />
  }
}

const ConnectedButton = () => {
  const { id, change } = useConnectionButton()

  const onClick = () =>
    removeConnectionAction({ targetUserId: id })
      .then(() => change('none'))
      .catch((error) => {
        captureException(error)
        toast.error('Failed to remove the connection.')
      })

  return (
    <Button variant="outline" onClick={onClick}>
      Connected <CheckIcon />
    </Button>
  )
}

const RequestSentButton = () => {
  const { id, change } = useConnectionButton()

  const onClick = () =>
    removeConnectionAction({ targetUserId: id })
      .then(() => change('none'))
      .catch((error) => {
        captureException(error)
        toast.error('Failed to cancel the connection request.')
      })

  return (
    <Button variant="outline" onClick={onClick}>
      Request sent <ArrowUpRightIcon />
    </Button>
  )
}

const AcceptRequestButton = () => {
  const { id, change } = useConnectionButton()

  const onClick = () =>
    acceptConnectionRequestAction({ targetUserId: id })
      .then(() => change('connected'))
      .catch((error) => {
        captureException(error)
        toast.error('Failed to accept the connection request.')
      })

  return (
    <Button onClick={onClick}>
      Accept request <ReplyIcon />
    </Button>
  )
}

const ConnectButton = () => {
  const { id, change } = useConnectionButton()

  const onClick = () =>
    sendConnectionRequestAction({ targetUserId: id })
      .then(() => change('requested'))
      .catch((error) => {
        captureException(error)
        toast.error('Failed to send connection request.')
      })

  return <Button onClick={onClick}>Connect</Button>
}

export { UserActionButtons }
