'use client'

import { AuthRequiredButton } from '@/components/auth-required-button'
import { useSendMessageDialog } from '@/hooks/use-send-message-dialog'

interface Props {
  recipientId: string
  recipientName: string
}

export const SendMessageButton = ({ recipientId, recipientName }: Props) => {
  const openSendMessageDialog = useSendMessageDialog()

  return (
    <AuthRequiredButton
      variant="outline"
      onClick={() => openSendMessageDialog(recipientId, recipientName)}
    >
      Send Message
    </AuthRequiredButton>
  )
}
