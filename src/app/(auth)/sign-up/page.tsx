'use client'

import { ComponentProps } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { signUpAction } from '@/app/(auth)/sign-up/actions'
import { SignUpInput, signUpSchema } from '@/app/(auth)/sign-up/types'
import routes from '@/app/routes'
import BrandLogo from '@/components/brand-logo'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useSession } from '@/lib/auth-client'

const AckLink = (props: ComponentProps<typeof Link>) => (
  <Link className="font-medium hover:text-primary" {...props} />
)

const Acknowledgment = () => (
  <div className="text-center text-xs font-light text-muted-foreground">
    By continuing, you agree to our <AckLink href={routes.terms}>Terms</AckLink>{' '}
    and <AckLink href={routes.privacy}>Privacy Policy</AckLink>.
  </div>
)

export default function SignUpPage() {
  const router = useRouter()
  const session = useSession()

  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      username: '',
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data: SignUpInput) => {
    const result = await signUpAction(data)

    if (result.success) {
      session.refetch()
      router.push(routes.home)
    } else if (result.errors) {
      if (result.errors.name) {
        form.setError('name', { message: result.errors.name[0] })
      }
      if (result.errors.username) {
        form.setError('username', { message: result.errors.username[0] })
      }
      if (result.errors.email) {
        form.setError('email', { message: result.errors.email[0] })
      }
      if (result.errors.password) {
        form.setError('password', { message: result.errors.password[0] })
      }
      if (result.errors.general) {
        form.setError('root', { message: result.errors.general[0] })
      }
    }
  }

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <BrandLogo className="h-12 w-12" />
          </div>
          <CardTitle className="text-2xl font-bold">
            Welcome to ClickIn
          </CardTitle>
          <CardDescription>
            Please fill in the details to get started.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {form.formState.errors.root && (
                <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                  {form.formState.errors.root.message}
                </div>
              )}

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Choose a username"
                        autoComplete="username"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        autoComplete="email"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Create a password"
                        autoComplete="new-password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-2 pt-2">
                <Acknowledgment />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting
                    ? 'Creating account...'
                    : 'Continue'}
                </Button>
              </div>
            </form>
          </Form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link
                href="/sign-in"
                className="font-medium text-primary hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
