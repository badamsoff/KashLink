"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Download, Zap } from "lucide-react"

interface PosterGeneratorProps {
  title: string
  price: number
  currency: string
  qrCode: string
  url: string
}

export function PosterGenerator({ title, price, currency, qrCode, url }: PosterGeneratorProps) {
  const posterRef = useRef<HTMLDivElement>(null)

  const downloadPoster = async () => {
    if (!posterRef.current) return

    try {
      // Using html2canvas would be ideal here, but for simplicity we'll use a different approach
      // You can install html2canvas: bun add html2canvas
      alert("Fonctionnalité de téléchargement d'affiche disponible avec html2canvas")
    } catch (error) {
      console.error("Error generating poster:", error)
    }
  }

  return (
    <div className="space-y-4">
      <div
        ref={posterRef}
        className="bg-gradient-to-br from-kash-dark to-kash-dark/90 p-8 rounded-2xl aspect-square max-w-md mx-auto"
      >
        <div className="h-full flex flex-col justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="bg-kash-mint rounded-lg p-1.5">
              <Zap className="w-5 h-5 text-kash-dark" />
            </div>
            <span className="font-bold text-xl">KashLink</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-bold leading-tight">{title}</h2>

            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-kash-mint">
                {price.toLocaleString()}
              </span>
              <span className="text-2xl text-white/70">
                {currency === 'XOF' ? 'FCFA' : currency}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {qrCode && (
              <div className="bg-white p-4 rounded-xl w-fit mx-auto">
                <img src={qrCode} alt="QR Code" className="w-32 h-32" />
              </div>
            )}

            <div className="text-center">
              <p className="text-sm text-white/70 mb-1">Scanner pour payer</p>
              <p className="text-xs font-mono text-kash-mint break-all">
                {url}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Button
        onClick={downloadPoster}
        className="w-full bg-kash-mint text-kash-dark hover:bg-kash-mint/90"
      >
        <Download className="w-4 h-4 mr-2" />
        Télécharger l'affiche
      </Button>
    </div>
  )
}
