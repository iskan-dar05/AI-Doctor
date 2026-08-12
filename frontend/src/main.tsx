import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/react'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'

const clerkAppearance = {
  variables: {
    colorPrimary: 'var(--app-color-primary)',
    colorText: 'var(--app-color-foreground)',
    colorBackground: 'var(--app-color-surface)',
    colorInputBackground: 'var(--app-color-surface)',
    colorInputText: 'var(--app-color-foreground)',
    colorTextSecondary: 'var(--app-color-text-muted)',
    borderRadius: '0.75rem',
  },
  elements: {
    card: 'border border-[var(--app-color-border)] bg-[var(--app-color-surface)] shadow-sm',
    footerActionLink: 'text-[var(--app-color-primary)]',
    formButtonPrimary: 'bg-[var(--app-color-primary)] hover:bg-[var(--app-color-primary-strong)]',
  },
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY} appearance={clerkAppearance}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ClerkProvider>
  </StrictMode>,
)
