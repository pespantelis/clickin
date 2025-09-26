'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface Props {
  username: string
}

const UsernameForm = ({ username }: Props) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="username">Username</Label>
      <Input id="username" value={username} disabled className="bg-muted" />
      <p className="text-sm text-muted-foreground">
        Username cannot be changed after account creation.
      </p>
    </div>
  )
}

export { UsernameForm }
