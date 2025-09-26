'use client'

import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  useState,
} from 'react'
import { toast } from 'sonner'

import { reportUserAction } from '@/app/(shared)/[username]/actions'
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
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { captureException } from '@/lib/error'

const reasons = [
  { id: 'spam', label: 'Spam or fake account' },
  { id: 'harassment', label: 'Harassment or bullying' },
  { id: 'inappropriate', label: 'Inappropriate content' },
  { id: 'scam', label: 'Scam or fraud' },
  { id: 'other', label: 'Other' },
]

const ReportUserDialog = forwardRef<
  ElementRef<typeof AlertDialogContent>,
  ComponentPropsWithoutRef<typeof AlertDialogContent> & {
    userId: string
    userName: string
  }
>(({ userId, userName, ...props }, ref) => {
  const [reason, setReason] = useState('')
  const [comment, setComment] = useState('')

  const isCommentRequired = reason === 'other'
  const isActionDisabled = !reason || (isCommentRequired && !comment.trim())

  const reset = () => {
    setReason('')
    setComment('')
  }

  const onSubmit = () => {
    const promise = reportUserAction({ userId, reason, comment })

    toast.promise(promise, {
      loading: 'Submitting...',
      success: () => {
        return 'Your report submitted successfully!'
      },
      error: (error) => {
        captureException(error)
        return 'Failed to submit your report.'
      },
    })

    reset()
  }

  return (
    <AlertDialogContent ref={ref} className="max-w-md" {...props}>
      <AlertDialogHeader>
        <AlertDialogTitle>Report user</AlertDialogTitle>
        <AlertDialogDescription>
          Why are you reporting {userName}?
        </AlertDialogDescription>
      </AlertDialogHeader>

      <hr />

      <RadioGroup
        value={reason}
        onValueChange={setReason}
        aria-label="Report reason"
        required
      >
        {reasons.map((item) => (
          <div key={item.id} className="flex items-center space-x-2">
            <RadioGroupItem value={item.id} id={item.id} />
            <Label htmlFor={item.id}>{item.label}</Label>
          </div>
        ))}
      </RadioGroup>
      <Label className="space-y-2">
        <div>
          <span>Additional comments</span>
          {isCommentRequired && (
            <>
              <span className="ml-1 text-red-500" aria-hidden="true">
                *
              </span>
              <span className="sr-only">(required)</span>
            </>
          )}
        </div>

        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={
            isCommentRequired
              ? 'Please provide details for your report...'
              : 'Please provide any additional details...'
          }
          required={isCommentRequired}
          aria-required={isCommentRequired}
          aria-invalid={isCommentRequired && !comment.trim()}
        />
      </Label>

      <AlertDialogFooter>
        <AlertDialogCancel onClick={reset}>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={onSubmit} disabled={isActionDisabled}>
          Submit
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  )
})
ReportUserDialog.displayName = 'ReportUserDialog'

export const useReportUserDialog = () => {
  const { openDialog } = useGlobalAlertDialog()

  return (userId: string, userName: string) =>
    openDialog(<ReportUserDialog userId={userId} userName={userName} />)
}
