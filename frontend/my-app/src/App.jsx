import { useEffect, useState } from 'react'
import AppRoutes from './routes/AppRoutes'
import Loader from './components/Loader/Loader'
import { BlogProvider } from './context/BlogContext'

const App = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1200)

    return () => clearTimeout(timer)
  }, [])

  return isLoading ? <Loader /> : (
    <BlogProvider>
      <AppRoutes />
    </BlogProvider>
  )
}

export default App