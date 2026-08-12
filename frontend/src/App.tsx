import { useEffect } from 'react'
import { useAuth } from '@clerk/react'
import { api, registerGetToken } from './lib/axios'
import AppRoutes from './routes/AppRoutes'

function App() {
  const { isLoaded, isSignedIn, getToken } = useAuth()

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return

    async function syncUser() {
      try {
        registerGetToken(getToken)
        await api.post('/auth/sync-user')
      } catch (error) {
        console.error(error)
      }
    }

    syncUser()
  }, [isLoaded, isSignedIn, getToken])

  return <AppRoutes />
}

export default App
