'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import imageCompression from 'browser-image-compression'
import { UploadIcon, XIcon } from 'lucide-react'
import { useRouter } from 'nextjs-toploader/app'
import { type FileRejection } from 'react-dropzone'
import { useInstantSearch } from 'react-instantsearch'
import { toast } from 'sonner'

import routes from '@/app/routes'
import { uploadShotAction } from '@/app/upload/actions'
import DropzoneArea from '@/app/upload/dropzone-area'
import TagSelector from '@/app/upload/tag-selector'
import { Button } from '@/components/ui/button'
import { FILE_UPLOAD, VALIDATION } from '@/lib/constants'
import { captureException } from '@/lib/error'

const UploadPage = () => {
  const router = useRouter()
  const { refresh } = useInstantSearch()
  const [file, setFile] = useState<File>()
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [preview, setPreview] = useState<string | null>()
  const [loading, setLoading] = useState(false)
  const tagsRef = useRef<HTMLDivElement>(null)

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      if (rejectedFiles.length > 0) {
        rejectedFiles.forEach(({ errors }) => {
          const codes = errors.map((error) => error.code)

          if (codes.includes('file-invalid-type')) {
            toast.error('File type must be image/jpeg.')
            return
          }

          errors.map((error) => captureException(error))

          toast.error(`File was rejected.`)
        })
      }

      if (acceptedFiles.length === 0) {
        return
      }

      setPreview(URL.createObjectURL(acceptedFiles[0]))

      const options = {
        maxSizeMB: FILE_UPLOAD.MAX_SIZE_MB,
        maxWidthOrHeight: FILE_UPLOAD.MAX_WIDTH_OR_HEIGHT,
        useWebWorker: true,
        fileType: 'image/jpeg',
        initialQuality: FILE_UPLOAD.INITIAL_QUALITY,
      }

      imageCompression(acceptedFiles[0], options)
        .then(setFile)
        .catch((error) => {
          captureException(error)
          toast.error(`An error occurred. Please try again.`)
        })
    },
    []
  )

  const onUpload = async () => {
    if (
      selectedTags.length < VALIDATION.MIN_TAGS ||
      selectedTags.length > VALIDATION.MAX_TAGS
    ) {
      tagsRef.current?.scrollIntoView({ behavior: 'smooth' })
      return toast.error(
        `Please select ${VALIDATION.MIN_TAGS}-${VALIDATION.MAX_TAGS} tags.`
      )
    }

    if (!file) return

    setLoading(true)

    const formData = new FormData()
    formData.append('image', file)
    formData.append('tags', JSON.stringify(selectedTags))

    const promise = uploadShotAction(formData)

    toast.promise(promise, {
      loading: 'Uploading...',
      success: async ({ id }) => {
        refresh()
        router.push(routes.shot(id))
        return 'Your image uploaded successfully!'
      },
      error: (error) => {
        captureException(error)
        return 'Failed to upload the image.'
      },
      finally: () => setLoading(false),
    })
  }

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview)
    },
    [preview]
  )

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-2 sm:px-4 lg:px-8">
      <div className="sticky top-0 z-20 flex h-24 items-center justify-between bg-background">
        <Button variant="outline" onClick={() => router.back()}>
          <XIcon className="opacity-60" aria-hidden="true" />
          Cancel
        </Button>
        <Button
          className="upload-icon-transition"
          onClick={onUpload}
          disabled={loading || !file}
        >
          Upload
          <UploadIcon className="opacity-60" aria-hidden="true" />
        </Button>
      </div>

      {preview ? (
        <div className="mx-auto mt-20 flex max-w-5xl flex-col">
          <Image
            src={preview}
            alt="Preview"
            className="h-auto w-auto rounded-md"
            sizes="100vw"
            width={0}
            height={0}
          />

          <div ref={tagsRef} className="my-12">
            <TagSelector
              selectedTags={selectedTags}
              onTagsChange={setSelectedTags}
            />
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-center text-4xl font-medium">
            What are you thinking to upload?
          </h1>
          <DropzoneArea onDrop={onDrop} />
        </>
      )}
    </div>
  )
}

export default UploadPage
