'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useFieldArray, useForm } from 'react-hook-form'
import { z } from 'zod'

import { updateLinkSettingsAction } from '@/app/(shared)/settings/links/actions'
import {
  LinkSettings,
  updateLinkSettingsSchema,
} from '@/app/(shared)/settings/links/types'
import { FormButton } from '@/components/form-button'
import { detectLinkIcon } from '@/components/link-icons'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

const formSchema = z.object({
  links: z.array(
    z.object({
      value: z
        .string()
        .url({ message: 'Please enter a valid URL.' })
        .or(z.string().min(0).max(0)),
    })
  ),
})

type FormValues = z.infer<typeof formSchema>
type ActionInput = z.infer<typeof updateLinkSettingsSchema>

interface Props {
  settings: LinkSettings
}

const LinksForm = ({ settings }: Props) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      links: [
        ...(settings.links?.map((link: string) => ({ value: link })) || []),
        { value: '' },
      ],
    },
  })

  const { fields, append } = useFieldArray({
    name: 'links',
    control: form.control,
  })

  const onSubmit = (data: FormValues) => {
    const actionInput: ActionInput = {
      links: data.links.filter((url) => url.value).map((url) => url.value),
    }

    const validatedInput = updateLinkSettingsSchema.parse(actionInput)

    return updateLinkSettingsAction(validatedInput)
  }

  return (
    <Form {...form}>
      <form className="space-y-8">
        <div className="space-y-2">
          {fields.map((field, index) => (
            <FormField
              control={form.control}
              key={field.id}
              name={`links.${index}.value`}
              render={({ field }) => (
                <FormItem className="relative flex items-center space-y-0">
                  <FormLabel className="absolute left-3 flex size-5 items-center justify-center fill-muted-foreground">
                    {detectLinkIcon(field.value)}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="url"
                      autoComplete="off"
                      className="pl-10"
                      placeholder={
                        index === 0
                          ? 'e.g. https://www.instagram.com/clickin'
                          : ''
                      }
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append({ value: '' })}
          >
            Add another one
          </Button>
        </div>
        <FormButton form={form} onSubmit={onSubmit} />
      </form>
    </Form>
  )
}

export { LinksForm }
