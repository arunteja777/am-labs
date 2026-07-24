"use client"

import { useCallback, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Camera, ImageIcon, UploadCloud } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Uploader({ onImage }: { onImage: (dataUrl: string) => void }) {
  const galleryRef = useRef<HTMLInputElement>(null)
  const cameraRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  const handleFile = useCallback(
    (file?: File | null) => {
      if (!file || !file.type.startsWith("image/")) return
      const reader = new FileReader()
      reader.onload = () => onImage(reader.result as string)
      reader.readAsDataURL(file)
    },
    [onImage],
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleFile(e.dataTransfer.files?.[0])
      }}
      className={`glass-strong flex flex-col items-center justify-center gap-6 rounded-3xl border-2 border-dashed p-8 text-center transition-colors sm:p-14 ${
        dragging ? "border-primary bg-primary/5" : "border-border"
      }`}
    >
      <div className="grid h-20 w-20 place-items-center rounded-3xl bg-primary/10">
        <UploadCloud className="h-10 w-10 text-primary" />
      </div>
      <div>
        <h2 className="text-xl font-semibold">Upload a photo to begin</h2>
        <p className="mt-2 max-w-sm text-pretty text-sm text-muted-foreground">
          Drag and drop an image here, choose from your gallery, or take a new photo with your
          camera.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg" onClick={() => galleryRef.current?.click()}>
          <ImageIcon className="h-4 w-4" />
          Choose from gallery
        </Button>
        <Button size="lg" variant="glass" onClick={() => cameraRef.current?.click()}>
          <Camera className="h-4 w-4" />
          Take a photo
        </Button>
      </div>

      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </motion.div>
  )
}
