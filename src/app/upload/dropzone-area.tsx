import Image from 'next/image'
import Dropzone, { DropzoneProps } from 'react-dropzone'

import CameraImage from '@/app/upload/camera.svg'
import { cn } from '@/lib/utils'

interface Props {
  onDrop: DropzoneProps['onDrop']
}

const DropzoneArea = ({ onDrop }: Props) => (
  <Dropzone
    onDrop={onDrop}
    accept={{ 'image/jpeg': [] }}
    maxFiles={1}
    multiple={false}
    disabled={false}
  >
    {({ getRootProps, getInputProps, isDragActive }) => (
      <div
        {...getRootProps()}
        className="relative my-10 flex w-full flex-1 cursor-pointer flex-col justify-center px-12 py-24 text-center"
      >
        <input {...getInputProps()} />
        <Image
          src={CameraImage}
          alt="Camera"
          width={128}
          height={128}
          className="mx-auto"
        />
        <span className="mt-2 block font-medium text-foreground">
          {isDragActive
            ? 'Release to upload your image.'
            : 'Drag and drop an image here, or click to choose one.'}
        </span>
        <div
          className={cn(
            'mt-4 flex flex-col space-y-1 text-sm font-light',
            isDragActive ? 'text-transparent' : 'text-muted-foreground'
          )}
        >
          <span>Minimum 1200px width or height recommended.</span>
          <span>JPEG only</span>
        </div>
        <span className="mt-16 block text-lg font-light text-muted-foreground">
          Only upload images you own the rights to.
        </span>
        <div className="absolute bottom-0 left-0 h-full w-full rounded-lg border-2 border-dashed border-slate-300 hover:border-slate-400" />
        <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-background to-transparent" />
      </div>
    )}
  </Dropzone>
)

export default DropzoneArea
