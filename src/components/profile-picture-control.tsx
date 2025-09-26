'use client'

import { ChangeEvent, useRef, useState } from 'react'
import Image from 'next/image'
import { LoaderCircleIcon } from 'lucide-react'
import { Area } from 'react-easy-crop'
import { useInstantSearch } from 'react-instantsearch'
import { toast } from 'sonner'

import {
  removeAvatarAction,
  uploadAvatarAction,
} from '@/app/(shared)/settings/(profile)/actions'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useCropImageDialog } from '@/hooks/use-crop-image-dialog'
import { useSession } from '@/lib/auth-client'
import { cn } from '@/lib/utils'

const getCroppedImg = async (imageSrc: string, crop: Area): Promise<Blob> =>
  new Promise<Blob>((resolve, reject) => {
    const image = new window.Image()

    image.addEventListener('load', () => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')!

      // Set canvas size
      canvas.width = crop.width
      canvas.height = crop.height

      // Draw the cropped image onto the canvas
      ctx.drawImage(
        image,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        canvas.width,
        canvas.height
      )

      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob)
        } else {
          reject(new Error('Failed to create image blob'))
        }
      }, 'image/jpeg')
    })

    image.addEventListener('error', () =>
      reject(new Error('Failed to load the image'))
    )

    image.src = imageSrc
  })

const ProfilePictureControl = () => {
  const fileInput = useRef<HTMLInputElement>(null)
  const { data: session, isPending } = useSession()
  const { refresh } = useInstantSearch()
  const openCropImageDialog = useCropImageDialog()
  const [isUploading, setIsUploading] = useState(false)

  if (isPending) return null
  if (!session?.user?.id) return null

  const hasImage = Boolean(session.user.image)

  const onSelectImage = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const preview = URL.createObjectURL(event.target.files[0])

      openCropImageDialog(
        preview,
        async (crop: Area) => {
          setIsUploading(true)

          try {
            const croppedBlob = await getCroppedImg(preview, crop)
            const file = new File([croppedBlob], 'avatar.jpg', {
              type: 'image/jpeg',
            })

            const formData = new FormData()
            formData.append('avatar', file)

            await uploadAvatarAction(formData)
            await refresh()

            toast.success('Profile picture updated successfully!')
          } catch (error) {
            console.error('Avatar upload failed:', error)
            toast.error('Failed to upload the photo.')
          } finally {
            setIsUploading(false)
          }

          URL.revokeObjectURL(preview)
        },
        () => URL.revokeObjectURL(preview)
      )
    }
  }

  const removePhoto = async () => {
    setIsUploading(true)

    try {
      await removeAvatarAction()
      await refresh()
      toast.success('Profile picture removed successfully!')
    } catch (error) {
      console.error('Remove photo failed:', error)
      toast.error('Failed to remove the photo.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="relative h-40 w-40">
      <input
        type="file"
        onChange={onSelectImage}
        ref={fileInput}
        accept="image/*"
        className="hidden"
      />
      <Avatar className="h-full w-full border">
        <Image
          className="aspect-square size-full object-cover"
          src={session.user.image!}
          alt={session.user.name}
          width={320}
          height={320}
          onLoad={() => setIsUploading(false)}
        />
        <div
          className={cn(
            'absolute flex size-full items-center justify-center backdrop-blur-sm transition-opacity duration-1000',
            isUploading ? 'opacity-100' : 'opacity-0'
          )}
        >
          <LoaderCircleIcon className="size-8 animate-spin" />
        </div>
      </Avatar>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="absolute bottom-2"
          >
            Edit photo
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="min-w-48"
          align="start"
          side="right"
          forceMount
        >
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => fileInput.current?.click()}>
              Upload a {hasImage && 'new'} photo...
            </DropdownMenuItem>
            <DropdownMenuItem onClick={removePhoto} disabled={!hasImage}>
              Remove photo
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { ProfilePictureControl }
