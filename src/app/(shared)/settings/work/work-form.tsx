'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { updateWorkSettingsAction } from '@/app/(shared)/settings/work/actions'
import {
  UpdateWorkSettingsInput,
  updateWorkSettingsSchema,
  WorkSettings,
} from '@/app/(shared)/settings/work/types'
import { FormButton } from '@/components/form-button'
import TFPPopover from '@/components/tfp-popover'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import MultipleSelector from '@/components/ui/multiselect'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import {
  getStyleLabel,
  getTopicLabel,
  levelOptions,
  Style,
  styleOptions,
  Topic,
  topicOptions,
} from '@/lib/photographer'

interface Props {
  settings: WorkSettings
}

const WorkForm = ({ settings }: Props) => {
  const form = useForm<UpdateWorkSettingsInput>({
    resolver: zodResolver(updateWorkSettingsSchema),
    defaultValues: settings,
  })

  const onSubmit = (data: UpdateWorkSettingsInput) => {
    return updateWorkSettingsAction(updateWorkSettingsSchema.parse(data))
  }

  return (
    <Form {...form}>
      <form className="space-y-8">
        <FormField
          control={form.control}
          name="level"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Level</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select one" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {levelOptions.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormDescription>
                Choose your photography experience level to showcase your
                expertise. Selecting your level helps others find the right
                professional and may impact project opportunities.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="topics"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Topics</FormLabel>
              <MultipleSelector
                placeholder="Select topics"
                commandProps={{
                  label: 'Select topics',
                }}
                defaultOptions={topicOptions}
                value={field.value.map((value) => ({
                  value,
                  label: getTopicLabel(value),
                }))}
                onChange={(options) => {
                  field.onChange(options.map((option) => option.value as Topic))
                }}
                hidePlaceholderWhenSelected
                emptyIndicator={
                  <p className="text-center text-sm">No results found</p>
                }
              />
              <FormDescription>
                Select the photography topics you specialize in to highlight
                your strengths. Choosing relevant topics enhances your
                visibility and connects you with suitable projects.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="styles"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Styles</FormLabel>
              <MultipleSelector
                placeholder="Select styles"
                commandProps={{
                  label: 'Select styles',
                }}
                defaultOptions={styleOptions}
                value={field.value.map((value) => ({
                  value,
                  label: getStyleLabel(value),
                }))}
                onChange={(options) => {
                  field.onChange(options.map((option) => option.value as Style))
                }}
                hidePlaceholderWhenSelected
                emptyIndicator={
                  <p className="text-center text-sm">No results found</p>
                }
              />
              <FormDescription>
                Define your preferred photography styles to showcase your
                artistic approach. Selecting styles clarifies your creative
                direction and aesthetic.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tfp"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center space-x-2">
                <FormLabel>Available for TFP</FormLabel>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </div>
              <FormDescription>
                Indicate if you are open to <TFPPopover /> projects. TFP is a
                great way to expand your portfolio, gain experience, and build
                your network within the photography industry.
              </FormDescription>
            </FormItem>
          )}
        />
        <FormButton form={form} onSubmit={onSubmit} />
      </form>
    </Form>
  )
}

export { WorkForm }
