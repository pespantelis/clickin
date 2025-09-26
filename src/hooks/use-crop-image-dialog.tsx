'use client'

import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  useState,
} from 'react'
import Cropper, { Area } from 'react-easy-crop'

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

const CropImageDialog = forwardRef<
  ElementRef<typeof AlertDialogContent>,
  ComponentPropsWithoutRef<typeof AlertDialogContent> & {
    image: string
    onImageSubmit: (crop: Area) => void
    onCancel: () => void
  }
>(({ image, onImageSubmit, onCancel, ...props }, ref) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [pixels, setPixels] = useState<Area>()

  const onCropComplete = (_: Area, croppedAreaPixels: Area) => {
    setPixels(croppedAreaPixels)
  }

  const onSubmit = async () => {
    if (pixels) {
      onImageSubmit(pixels)
    }
  }

  return (
    <AlertDialogContent ref={ref} className="max-w-md" {...props}>
      <AlertDialogHeader>
        <AlertDialogTitle>Crop your new profile picture</AlertDialogTitle>
        <AlertDialogDescription>
          Drag, zoom, or pinch to adjust your crop. Ensure your image fits
          perfectly within the frame.
        </AlertDialogDescription>
      </AlertDialogHeader>

      <hr />

      <div className="relative aspect-square">
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={1}
          cropShape="round"
          showGrid={false}
          onCropChange={setCrop}
          onCropComplete={onCropComplete}
          onZoomChange={setZoom}
          objectFit="cover"
          classes={{
            cropAreaClassName: '!size-full',
          }}
        />
      </div>

      <AlertDialogFooter>
        <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={onSubmit}>Submit</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  )
})
CropImageDialog.displayName = 'CropImageDialog'

export const useCropImageDialog = () => {
  const { openDialog } = useGlobalAlertDialog()

  return (
    image: string,
    onImageSubmit: (crop: Area) => void,
    onCancel: () => void
  ) =>
    openDialog(
      <CropImageDialog
        image={image}
        onImageSubmit={onImageSubmit}
        onCancel={onCancel}
      />
    )
}
