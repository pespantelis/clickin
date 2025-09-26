'use client'

import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  useState,
} from 'react'
import { toast } from 'sonner'

import { sendMessageAction } from '@/app/(shared)/[username]/actions'
import { useGlobalAlertDialog } from '@/components/global-alert-dialog'
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { captureException } from '@/lib/error'

const SendMessageDialog = forwardRef<
  ElementRef<typeof AlertDialogContent>,
  ComponentPropsWithoutRef<typeof AlertDialogContent> & {
    recipientId: string
    recipientName: string
  }
>(({ recipientId, recipientName, ...props }, ref) => {
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const isActionDisabled = !subject.trim() || !message.trim()

  const reset = () => {
    setSubject('')
    setMessage('')
  }

  const onSubmit = () => {
    const promise = sendMessageAction({
      recipientId,
      subject: subject.trim(),
      message: message.trim(),
    })

    toast.promise(promise, {
      loading: 'Sending message...',
      success: () => {
        return 'Message sent successfully!'
      },
      error: (error) => {
        captureException(error)
        return 'Failed to send message.'
      },
    })

    reset()
  }

  return (
    <AlertDialogContent ref={ref} className="max-w-md" {...props}>
      <AlertDialogHeader>
        <AlertDialogTitle>Send message</AlertDialogTitle>
        <AlertDialogDescription>
          Send a message to {recipientName}.
        </AlertDialogDescription>
      </AlertDialogHeader>

      <hr />

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Input
            id="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter message subject..."
            required
            aria-required
            aria-invalid={!subject.trim()}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message..."
            required
            aria-required
            aria-invalid={!message.trim()}
            rows={4}
          />
        </div>
      </div>

      <AlertDialogFooter>
        <AlertDialogCancel onClick={reset}>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={onSubmit} disabled={isActionDisabled}>
          Send message
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  )
})
SendMessageDialog.displayName = 'SendMessageDialog'

export const useSendMessageDialog = () => {
  const { openDialog } = useGlobalAlertDialog()

  return (recipientId: string, recipientName: string) =>
    openDialog(
      <SendMessageDialog
        recipientId={recipientId}
        recipientName={recipientName}
      />
    )
}
