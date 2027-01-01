import { useAuthStore } from "./features/auth/useAuthStore"
import { useEffect } from "react"
import Router from "./app/Router/Router"
import Header from "./app/Layouts/Header/Header"
import { useLocation } from "react-router"


function App() {

  const location = useLocation()

  const initAuth = useAuthStore(state => state.initAuth)

  useEffect(() => {
    return initAuth()
}, [initAuth])

  return (
    <>
    <Header />
      <div className={location.pathname === '/register'? 'pageBackground' : 'pageBackgroundMain'}>
            <Router />
      </div>

    </>
  )
}

export default App
