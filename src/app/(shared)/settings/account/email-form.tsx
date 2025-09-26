'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { changeEmailAction } from '@/app/(shared)/settings/account/actions'
import {
  ChangeEmailInput,
  changeEmailSchema,
} from '@/app/(shared)/settings/account/types'
import { FormButton } from '@/components/form-button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

interface Props {
  email: string
}

const EmailForm = ({ email }: Props) => {
  const form = useForm<ChangeEmailInput>({
    resolver: zodResolver(changeEmailSchema),
    defaultValues: {
      email: email,
    },
  })

  const currentEmail = form.watch('email')
  const isEmailChanged = currentEmail !== email

  const handleSubmit = async (data: ChangeEmailInput) => {
    const result = await changeEmailAction(data)

    if (!result.success) {
      throw new Error(result.error)
    }
  }

  return (
    <Form {...form}>
      <form className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email address</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="Enter your new email address"
                  {...field}
                />
              </FormControl>
              <FormMessage />
              <FormDescription>
                Update your email address. This will change your login email for
                your account.
              </FormDescription>

              <FormButton
                form={form}
                onSubmit={handleSubmit}
                disabled={!isEmailChanged}
                variant="outline"
                size="sm"
                errorMessage="Failed to update the email."
              >
                Update email
              </FormButton>
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export { EmailForm }
