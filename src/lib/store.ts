"use client"

import { PaymentLink, Transaction } from "./supabase"

// Generate unique ID
export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

// Generate unique slug from title
export function generateSlug(title: string): string {
  const baseSlug = title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

  const randomSuffix = Math.random().toString(36).substring(2, 6)
  return `${baseSlug}-${randomSuffix}`
}

// Storage keys
const STORAGE_KEYS = {
  LINKS: "kashlink_payment_links",
  TRANSACTIONS: "kashlink_transactions",
  USER: "kashlink_user"
}

// Demo user
export interface DemoUser {
  id: string
  email: string
  name: string
}

// Get demo user
export function getDemoUser(): DemoUser | null {
  if (typeof window === "undefined") return null
  const stored = localStorage.getItem(STORAGE_KEYS.USER)
  return stored ? JSON.parse(stored) : null
}

// Set demo user
export function setDemoUser(user: DemoUser): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
}

// Clear demo user
export function clearDemoUser(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEYS.USER)
}

// Get all payment links
export function getPaymentLinks(): PaymentLink[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEYS.LINKS)
  return stored ? JSON.parse(stored) : []
}

// Get user's payment links
export function getUserPaymentLinks(userId: string): PaymentLink[] {
  return getPaymentLinks().filter(link => link.user_id === userId)
}

// Get payment link by slug
export function getPaymentLinkBySlug(slug: string): PaymentLink | null {
  const links = getPaymentLinks()
  return links.find(link => link.slug === slug && link.is_active) || null
}

// Get payment link by ID
export function getPaymentLinkById(id: string): PaymentLink | null {
  const links = getPaymentLinks()
  return links.find(link => link.id === id) || null
}

// Create payment link
export function createPaymentLink(data: {
  user_id: string
  title: string
  description: string
  price: number
  currency: string
  image_url?: string
}): PaymentLink {
  const links = getPaymentLinks()

  const newLink: PaymentLink = {
    id: generateId(),
    user_id: data.user_id,
    title: data.title,
    description: data.description,
    price: data.price,
    currency: data.currency,
    slug: generateSlug(data.title),
    image_url: data.image_url,
    is_active: true,
    created_at: new Date().toISOString()
  }

  links.push(newLink)
  localStorage.setItem(STORAGE_KEYS.LINKS, JSON.stringify(links))

  return newLink
}

// Update payment link
export function updatePaymentLink(id: string, updates: Partial<PaymentLink>): PaymentLink | null {
  const links = getPaymentLinks()
  const index = links.findIndex(link => link.id === id)

  if (index === -1) return null

  links[index] = { ...links[index], ...updates }
  localStorage.setItem(STORAGE_KEYS.LINKS, JSON.stringify(links))

  return links[index]
}

// Delete payment link
export function deletePaymentLink(id: string): boolean {
  const links = getPaymentLinks()
  const filtered = links.filter(link => link.id !== id)

  if (filtered.length === links.length) return false

  localStorage.setItem(STORAGE_KEYS.LINKS, JSON.stringify(filtered))
  return true
}

// Get all transactions
export function getTransactions(): Transaction[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)
  return stored ? JSON.parse(stored) : []
}

// Get user's transactions
export function getUserTransactions(userId: string): Transaction[] {
  return getTransactions().filter(tx => tx.user_id === userId)
}

// Create transaction
export function createTransaction(data: {
  user_id: string
  payment_link_id: string
  amount: number
  currency: string
  customer_email?: string
  customer_name?: string
}): Transaction {
  const transactions = getTransactions()

  const newTransaction: Transaction = {
    id: generateId(),
    user_id: data.user_id,
    payment_link_id: data.payment_link_id,
    amount: data.amount,
    currency: data.currency,
    status: "pending",
    reference: `KL-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    customer_email: data.customer_email,
    customer_name: data.customer_name,
    created_at: new Date().toISOString()
  }

  transactions.push(newTransaction)
  localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions))

  return newTransaction
}

// Update transaction status
export function updateTransactionStatus(
  id: string,
  status: "pending" | "completed" | "failed"
): Transaction | null {
  const transactions = getTransactions()
  const index = transactions.findIndex(tx => tx.id === id)

  if (index === -1) return null

  transactions[index].status = status
  localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions))

  return transactions[index]
}

// Get statistics
export function getUserStats(userId: string) {
  const links = getUserPaymentLinks(userId)
  const transactions = getUserTransactions(userId)

  const completedTransactions = transactions.filter(tx => tx.status === "completed")
  const totalRevenue = completedTransactions.reduce((sum, tx) => sum + tx.amount, 0)

  return {
    totalRevenue,
    totalLinks: links.length,
    activeLinks: links.filter(l => l.is_active).length,
    totalTransactions: transactions.length,
    completedTransactions: completedTransactions.length,
    pendingTransactions: transactions.filter(tx => tx.status === "pending").length,
    conversionRate: links.length > 0
      ? Math.round((completedTransactions.length / links.length) * 100)
      : 0
  }
}

// Format currency
export function formatCurrency(amount: number, currency: string): string {
  const formatters: Record<string, Intl.NumberFormat> = {
    XOF: new Intl.NumberFormat("fr-FR", { style: "decimal", minimumFractionDigits: 0 }),
    USD: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }),
    EUR: new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" })
  }

  const formatter = formatters[currency] || formatters.XOF

  if (currency === "XOF") {
    return `${formatter.format(amount)} FCFA`
  }

  return formatter.format(amount)
}
