import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black dark:bg-gray-900 dark:text-white">      <Header />
      <main className="flex-1 p-6 text-center">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout