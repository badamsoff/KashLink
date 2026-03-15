"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { LayoutDashboard, Link2, Receipt, Settings, LogOut, Plus } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

const menuItems = [
  {
    title: "Vue générale",
    icon: LayoutDashboard,
    href: "/dashboard"
  },
  {
    title: "Mes liens",
    icon: Link2,
    href: "/dashboard/links"
  },
  {
    title: "Transactions",
    icon: Receipt,
    href: "/dashboard/transactions"
  },
  {
    title: "Paramètres",
    icon: Settings,
    href: "/dashboard/settings"
  }
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { logout } = useAuth()

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-border bg-card flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link href="/dashboard">
          <Logo size="md" />
        </Link>
      </div>

      {/* Quick action */}
      <div className="p-4">
        <Link href="/dashboard/links">
          <Button className="w-full bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold">
            <Plus className="w-4 h-4 mr-2" />
            Nouveau lien
          </Button>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start ${
                  isActive
                    ? "bg-kash-mint/10 text-kash-mint hover:bg-kash-mint/20 border border-kash-mint/20"
                    : "hover:bg-secondary"
                }`}
              >
                <item.icon className="w-4 h-4 mr-3" />
                {item.title}
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={logout}
        >
          <LogOut className="w-4 h-4 mr-3" />
          Déconnexion
        </Button>
      </div>
    </aside>
  )
}
