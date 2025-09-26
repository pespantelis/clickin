'use client'

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from 'react'

import {
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogPortal,
} from '@/components/ui/alert-dialog'

interface GlobalAlertDialogContextType {
  isOpen: boolean
  openDialog: (content: ReactNode) => void
  closeDialog: () => void
  content: ReactNode | null
}

const GlobalAlertDialogContext = createContext<
  GlobalAlertDialogContextType | undefined
>(undefined)

export const GlobalAlertDialogProvider = ({
  children,
}: {
  children: ReactNode
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [content, setContent] = useState<ReactNode | null>(null)

  const openDialog = useCallback((newContent: ReactNode) => {
    setContent(newContent)
    setIsOpen(true)
  }, [])

  const closeDialog = useCallback(() => {
    setIsOpen(false)
    setContent(null)
  }, [])

  const value = { isOpen, openDialog, closeDialog, content }

  return (
    <GlobalAlertDialogContext.Provider value={value}>
      {children}

      <GlobalAlertDialog />
    </GlobalAlertDialogContext.Provider>
  )
}

const GlobalAlertDialog = () => {
  const { isOpen, content, closeDialog } = useGlobalAlertDialog()

  return (
    <AlertDialog open={isOpen} onOpenChange={closeDialog}>
      <AlertDialogPortal>
        <AlertDialogOverlay />
        {content}
      </AlertDialogPortal>
    </AlertDialog>
  )
}

export const useGlobalAlertDialog = () => {
  const context = useContext(GlobalAlertDialogContext)
  if (context === undefined) {
    throw new Error(
      'useGlobalAlertDialog must be used within GlobalAlertDialogProvider'
    )
  }
  return context
}
