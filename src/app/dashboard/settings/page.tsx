"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { User, Key } from "lucide-react"

export default function SettingsPage() {
  const [profileData, setProfileData] = useState({
    name: "",
    email: ""
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  })

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement profile update
    console.log("Update profile:", profileData)
  }

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement password update
    console.log("Update password")
  }

  return (
    <div className="flex min-h-screen bg-secondary/20">
      <DashboardSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Paramètres</h1>
            <p className="text-muted-foreground">Gérez vos informations personnelles</p>
          </div>

          <div className="space-y-6">
            <Card className="p-6 border-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-kash-mint/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-kash-mint" />
                </div>
                <div>
                  <h2 className="font-semibold text-lg">Profil</h2>
                  <p className="text-sm text-muted-foreground">Vos informations personnelles</p>
                </div>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom complet</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    placeholder="Votre nom"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    placeholder="votre@email.com"
                  />
                </div>

                <Button
                  type="submit"
                  className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold"
                >
                  Enregistrer les modifications
                </Button>
              </form>
            </Card>

            <Card className="p-6 border-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-kash-mint/10 flex items-center justify-center">
                  <Key className="w-5 h-5 text-kash-mint" />
                </div>
                <div>
                  <h2 className="font-semibold text-lg">Sécurité</h2>
                  <p className="text-sm text-muted-foreground">Modifier votre mot de passe</p>
                </div>
              </div>

              <form onSubmit={handleUpdatePassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Mot de passe actuel</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    placeholder="••••••••"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">Nouveau mot de passe</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    placeholder="••••••••"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmer le nouveau mot de passe</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                  />
                </div>

                <Button
                  type="submit"
                  className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold"
                >
                  Modifier le mot de passe
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
