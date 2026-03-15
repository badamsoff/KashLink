// Flutterwave Payment Integration

export interface FlutterwaveConfig {
  public_key: string
  tx_ref: string
  amount: number
  currency: string
  payment_options: string
  customer: {
    email: string
    name: string
  }
  customizations: {
    title: string
    description: string
    logo?: string
  }
  callback?: (response: any) => void
  onclose?: () => void
}

declare global {
  interface Window {
    FlutterwaveCheckout: (config: FlutterwaveConfig) => void
  }
}

export const initFlutterwavePayment = (config: FlutterwaveConfig) => {
  if (typeof window !== 'undefined' && window.FlutterwaveCheckout) {
    window.FlutterwaveCheckout(config)
  } else {
    console.error('Flutterwave SDK not loaded')
  }
}

export const generateTransactionRef = () => {
  return `KL-${Date.now()}-${Math.random().toString(36).substring(7)}`
}

export const loadFlutterwaveScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window !== 'undefined' && typeof window.FlutterwaveCheckout !== 'undefined') {
      resolve()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.flutterwave.com/v3.js'
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load Flutterwave SDK'))
    document.head.appendChild(script)
  })
}
