'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useInstantSearch } from 'react-instantsearch'

import { updateProfileSettingsAction } from '@/app/(shared)/settings/(profile)/actions'
import {
  ProfileSettings,
  UpdateProfileSettingsInput,
  updateProfileSettingsSchema,
} from '@/app/(shared)/settings/(profile)/types'
import { FormButton } from '@/components/form-button'
import { ProfilePictureControl } from '@/components/profile-picture-control'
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
import { Textarea } from '@/components/ui/textarea'

interface Props {
  settings: ProfileSettings
}

const ProfileForm = ({ settings }: Props) => {
  const { refresh } = useInstantSearch()

  const form = useForm<UpdateProfileSettingsInput>({
    resolver: zodResolver(updateProfileSettingsSchema),
    defaultValues: settings,
  })

  const onSubmit = (data: UpdateProfileSettingsInput) =>
    updateProfileSettingsAction(data).then(() => {
      refresh()
    })

  return (
    <Form {...form}>
      <form className="space-y-8">
        <ProfilePictureControl />
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>
                Your name may appear around ClickIn platform, like profile and
                reviews. You can change it at any time.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us a little bit about yourself"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Introduce yourself to attract potential clients or
                collaborators. Highlight your skills, experience, and what makes
                you unique.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Volos, Greece" {...field} />
              </FormControl>
              <FormDescription>
                Specify your area or city to help others find you for projects.
                Avoid sharing exact addresses for privacy and security reasons.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormButton form={form} onSubmit={onSubmit} />
      </form>
    </Form>
  )
}

export { ProfileForm }
