"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Zap, LayoutDashboard, Link2, Receipt, Settings, LogOut } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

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
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-border bg-card p-6 flex flex-col">
      <Link href="/dashboard" className="flex items-center gap-2 mb-8">
        <div className="bg-kash-mint rounded-lg p-1.5">
          <Zap className="w-5 h-5 text-kash-dark" />
        </div>
        <span className="font-bold text-xl">KashLink</span>
      </Link>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start ${
                  isActive ? "bg-kash-mint/10 text-kash-mint hover:bg-kash-mint/20" : ""
                }`}
              >
                <item.icon className="w-4 h-4 mr-3" />
                {item.title}
              </Button>
            </Link>
          )
        })}
      </nav>

      <Button
        variant="ghost"
        className="w-full justify-start text-muted-foreground hover:text-destructive"
        onClick={handleLogout}
      >
        <LogOut className="w-4 h-4 mr-3" />
        Déconnexion
      </Button>
    </aside>
  )
}
