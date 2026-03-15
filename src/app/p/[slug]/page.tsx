"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap, CheckCircle2, User, Mail, ArrowLeft, Download } from "lucide-react"
import QRCode from "qrcode"

interface PaymentLink {
  id: string
  title: string
  description: string
  price: number
  currency: string
  slug: string
  image_url?: string
  user: {
    name: string
  }
}

export default function PaymentPage() {
  const params = useParams()
  const slug = params.slug as string

  const [paymentLink, setPaymentLink] = useState<PaymentLink | null>(null)
  const [loading, setLoading] = useState(true)
  const [customerName, setCustomerName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [qrCode, setQrCode] = useState("")

  useEffect(() => {
    // TODO: Fetch payment link from Supabase
    // For now, using mock data
    setTimeout(() => {
      setPaymentLink({
        id: "1",
        title: "Logo Design Professionnel",
        description: "Un logo unique et professionnel pour votre marque. Livraison sous 3 jours avec 3 révisions incluses.",
        price: 25000,
        currency: "XOF",
        slug: slug,
        user: {
          name: "Alice Design"
        }
      })
      setLoading(false)
    }, 500)

    // Generate QR code
    const url = typeof window !== 'undefined' ? window.location.href : ''
    QRCode.toDataURL(url, { width: 300 })
      .then(url => setQrCode(url))
      .catch(err => console.error(err))
  }, [slug])

  const handlePayment = async () => {
    if (!customerName || !customerEmail) {
      alert("Veuillez remplir vos informations")
      return
    }

    if (!paymentLink) return

    try {
      // Load Flutterwave script dynamically
      const { loadFlutterwaveScript, initFlutterwavePayment, generateTransactionRef } = await import('@/lib/flutterwave')

      await loadFlutterwaveScript()

      const txRef = generateTransactionRef()

      // Create transaction record in database first
      // TODO: Add to Supabase

      initFlutterwavePayment({
        public_key: process.env.NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY || 'FLWPUBK_TEST-XXXXX',
        tx_ref: txRef,
        amount: paymentLink.price,
        currency: paymentLink.currency,
        payment_options: 'card,mobilemoney,ussd,banktransfer',
        customer: {
          email: customerEmail,
          name: customerName,
        },
        customizations: {
          title: paymentLink.title,
          description: paymentLink.description,
          logo: 'https://kashlink.app/logo.png',
        },
        callback: (response: any) => {
          console.log('Payment response:', response)
          if (response.status === 'successful') {
            alert('Paiement réussi ! Vous allez recevoir une confirmation par email.')
          }
        },
        onclose: () => {
          console.log('Payment modal closed')
        },
      })
    } catch (error) {
      console.error('Payment error:', error)
      alert('Une erreur est survenue. Veuillez réessayer.')
    }
  }

  const downloadQR = () => {
    const link = document.createElement('a')
    link.download = `kashlink-${slug}-qr.png`
    link.href = qrCode
    link.click()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-kash-mint border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!paymentLink) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 max-w-md w-full text-center">
          <h1 className="text-2xl font-bold mb-2">Lien introuvable</h1>
          <p className="text-muted-foreground mb-6">
            Ce lien de paiement n'existe pas ou a été désactivé.
          </p>
          <Link href="/">
            <Button className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90">
              Retour à l'accueil
            </Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary/20 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 mb-8 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Payment Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-8 border-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-kash-mint rounded-lg p-1.5">
                  <Zap className="w-5 h-5 text-kash-dark" />
                </div>
                <span className="font-bold text-xl">KashLink</span>
              </div>

              {paymentLink.image_url && (
                <img
                  src={paymentLink.image_url}
                  alt={paymentLink.title}
                  className="w-full h-48 object-cover rounded-lg mb-6"
                />
              )}

              <div className="space-y-4 mb-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{paymentLink.title}</h1>
                  <p className="text-muted-foreground">{paymentLink.description}</p>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>Par {paymentLink.user.name}</span>
                </div>
              </div>

              <div className="border-t border-border pt-6 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg text-muted-foreground">Montant à payer</span>
                  <span className="text-4xl font-bold">
                    {paymentLink.price.toLocaleString()} {paymentLink.currency === 'XOF' ? 'FCFA' : paymentLink.currency}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-6">
                <CheckCircle2 className="w-3 h-3 text-kash-mint" />
                <span>Paiement sécurisé par Flutterwave</span>
              </div>
            </Card>

            {/* QR Code */}
            {qrCode && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="p-6 border-2 mt-6">
                  <h3 className="font-semibold mb-4 text-center">Scanner pour payer</h3>
                  <div className="flex justify-center mb-4">
                    <img src={qrCode} alt="QR Code" className="w-48 h-48" />
                  </div>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={downloadQR}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger le QR Code
                  </Button>
                </Card>
              </motion.div>
            )}
          </motion.div>

          {/* Payment Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-8 border-2">
              <h2 className="text-2xl font-bold mb-6">Vos informations</h2>

              <form onSubmit={(e) => { e.preventDefault(); handlePayment() }} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom complet</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Jean Dupont"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="jean@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Votre reçu sera envoyé à cette adresse
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold h-12 text-lg mt-6"
                >
                  Payer maintenant
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-border">
                <h3 className="font-semibold mb-3 text-sm">Moyens de paiement acceptés</h3>
                <div className="grid grid-cols-3 gap-3 text-xs text-center text-muted-foreground">
                  <div className="p-3 bg-secondary rounded-lg">
                    <div className="font-semibold mb-1">Carte</div>
                    <div>Visa, Mastercard</div>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg">
                    <div className="font-semibold mb-1">Mobile Money</div>
                    <div>MTN, Moov</div>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg">
                    <div className="font-semibold mb-1">Virement</div>
                    <div>Bancaire</div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
