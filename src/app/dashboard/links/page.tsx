"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  Plus,
  Link2,
  QrCode,
  MoreVertical,
  ExternalLink,
  Copy,
  Trash2,
  Eye,
  ImagePlus,
  X,
  Check,
  Download,
  Share2
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import {
  getUserPaymentLinks,
  createPaymentLink,
  deletePaymentLink,
  formatCurrency,
  PaymentLink
} from "@/lib/store"
import QRCode from "qrcode"

export default function LinksPage() {
  const { user } = useAuth()
  const [links, setLinks] = useState<PaymentLink[]>([])
  const [open, setOpen] = useState(false)
  const [qrDialogOpen, setQrDialogOpen] = useState(false)
  const [selectedLink, setSelectedLink] = useState<PaymentLink | null>(null)
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("")
  const [copied, setCopied] = useState(false)
  const [imagePreview, setImagePreview] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    currency: "XOF",
    image_url: ""
  })

  // Load links on mount
  useEffect(() => {
    if (user) {
      const userLinks = getUserPaymentLinks(user.id)
      setLinks(userLinks)
    }
  }, [user])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setImagePreview(base64)
        setFormData({ ...formData, image_url: base64 })
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImagePreview("")
    setFormData({ ...formData, image_url: "" })
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleCreateLink = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) return

    const newLink = createPaymentLink({
      user_id: user.id,
      title: formData.title,
      description: formData.description,
      price: Number.parseFloat(formData.price),
      currency: formData.currency,
      image_url: formData.image_url || undefined
    })

    setLinks([newLink, ...links])
    setOpen(false)
    setFormData({ title: "", description: "", price: "", currency: "XOF", image_url: "" })
    setImagePreview("")
  }

  const handleDeleteLink = (id: string) => {
    deletePaymentLink(id)
    setLinks(links.filter(link => link.id !== id))
  }

  const handleShowQR = async (link: PaymentLink) => {
    setSelectedLink(link)
    const url = `${window.location.origin}/p/${link.slug}`
    const qr = await QRCode.toDataURL(url, {
      width: 300,
      margin: 2,
      color: {
        dark: "#0F172A",
        light: "#FFFFFF"
      }
    })
    setQrCodeUrl(qr)
    setQrDialogOpen(true)
  }

  const copyLink = (slug: string) => {
    const url = `${window.location.origin}/p/${slug}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadQR = () => {
    if (qrCodeUrl && selectedLink) {
      const link = document.createElement("a")
      link.download = `kashlink-${selectedLink.slug}.png`
      link.href = qrCodeUrl
      link.click()
    }
  }

  return (
    <DashboardLayout title="Mes liens de paiement" subtitle="Créez et gérez vos liens de paiement">
      {/* Header with action button */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="bg-kash-mint/10 text-kash-mint border-kash-mint/20">
            {links.length} lien{links.length > 1 ? "s" : ""}
          </Badge>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold">
              <Plus className="w-4 h-4 mr-2" />
              Nouveau lien
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Créer un lien de paiement</DialogTitle>
              <DialogDescription>
                Remplissez les informations de votre service ou produit
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleCreateLink} className="space-y-5 mt-4">
              {/* Image Upload */}
              <div className="space-y-2">
                <Label>Image du produit (optionnel)</Label>
                <div className="flex items-center gap-4">
                  {imagePreview ? (
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden border-2 border-border">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-1 right-1 w-6 h-6 bg-destructive rounded-full flex items-center justify-center text-white hover:bg-destructive/90"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-24 h-24 rounded-xl border-2 border-dashed border-border hover:border-kash-mint hover:bg-kash-mint/5 transition-colors flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-kash-mint"
                    >
                      <ImagePlus className="w-6 h-6" />
                      <span className="text-xs">Ajouter</span>
                    </button>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="flex-1 text-sm text-muted-foreground">
                    <p>Formats: JPG, PNG, GIF</p>
                    <p>Taille max: 2 MB</p>
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Titre du service *</Label>
                <Input
                  id="title"
                  placeholder="Ex: Logo Design Professionnel"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Décrivez votre service ou produit..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  required
                />
              </div>

              {/* Price and Currency */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Prix *</Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="25000"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Devise</Label>
                  <Select
                    value={formData.currency}
                    onValueChange={(value) => setFormData({ ...formData, currency: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Devise" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="XOF">FCFA (XOF)</SelectItem>
                      <SelectItem value="USD">Dollar (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      <SelectItem value="XAF">FCFA (XAF)</SelectItem>
                      <SelectItem value="GHS">Cedi (GHS)</SelectItem>
                      <SelectItem value="NGN">Naira (NGN)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setOpen(false)
                    setImagePreview("")
                    setFormData({ title: "", description: "", price: "", currency: "XOF", image_url: "" })
                  }}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold"
                >
                  Créer le lien
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Links List */}
      {links.length === 0 ? (
        <Card className="p-8 border-2 border-dashed">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-kash-mint/20 to-kash-mint/5 flex items-center justify-center mb-6">
              <Link2 className="w-10 h-10 text-kash-mint" />
            </div>
            <h3 className="font-semibold text-xl mb-2">Aucun lien de paiement</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Créez votre premier lien de paiement pour commencer à recevoir des paiements de vos clients
            </p>
            <Button
              className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold"
              onClick={() => setOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Créer mon premier lien
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-4">
          {links.map((link) => (
            <Card
              key={link.id}
              className="p-5 border-2 hover:border-kash-mint/30 transition-colors group"
            >
              <div className="flex items-start gap-4">
                {/* Image */}
                {link.image_url ? (
                  <div className="w-20 h-20 rounded-xl overflow-hidden border border-border flex-shrink-0">
                    <img
                      src={link.image_url}
                      alt={link.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-kash-mint/20 to-kash-mint/5 flex items-center justify-center flex-shrink-0">
                    <Link2 className="w-8 h-8 text-kash-mint" />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1 truncate">{link.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {link.description}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xl font-bold text-kash-mint">
                        {formatCurrency(link.price, link.currency)}
                      </p>
                      <Badge
                        variant={link.is_active ? "default" : "secondary"}
                        className={link.is_active ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}
                      >
                        {link.is_active ? "Actif" : "Inactif"}
                      </Badge>
                    </div>
                  </div>

                  {/* Link URL */}
                  <div className="flex items-center gap-2 mt-3 p-2 bg-secondary/50 rounded-lg">
                    <Link2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm text-muted-foreground truncate flex-1">
                      {window.location.origin}/p/{link.slug}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 hover:bg-kash-mint/10 hover:text-kash-mint"
                      onClick={() => copyLink(link.slug)}
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="hover:bg-kash-mint/10 hover:text-kash-mint hover:border-kash-mint"
                      onClick={() => handleShowQR(link)}
                    >
                      <QrCode className="w-4 h-4 mr-2" />
                      QR Code
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`/p/${link.slug}`, "_blank")}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Aperçu
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (navigator.share) {
                          navigator.share({
                            title: link.title,
                            url: `${window.location.origin}/p/${link.slug}`
                          })
                        } else {
                          copyLink(link.slug)
                        }
                      }}
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Partager
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="ml-auto">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => window.open(`/p/${link.slug}`, "_blank")}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Ouvrir le lien
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => copyLink(link.slug)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Copier le lien
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleDeleteLink(link.id)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* QR Code Dialog */}
      <Dialog open={qrDialogOpen} onOpenChange={setQrDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>QR Code</DialogTitle>
            <DialogDescription>
              Scannez ce code pour accéder à la page de paiement
            </DialogDescription>
          </DialogHeader>

          {selectedLink && (
            <div className="flex flex-col items-center py-6">
              <div className="bg-white p-4 rounded-2xl shadow-lg mb-4">
                {qrCodeUrl && (
                  <img src={qrCodeUrl} alt="QR Code" className="w-64 h-64" />
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4 text-center">
                {selectedLink.title}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => copyLink(selectedLink.slug)}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copier le lien
                </Button>
                <Button
                  className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90"
                  onClick={downloadQR}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}
