import { useState } from 'react'
import HomePage from './HomePage.jsx'
import CoreComponentsPage from './CoreComponentsPage.jsx'
import PeripheralsPage from './PeripheralsPage.jsx'

const pages = [
  { id: 'home', label: 'Home' },
  { id: 'core', label: 'Core Components' },
  { id: 'peripherals', label: 'Peripherals' },
]

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  function changePage(pageId) {
    setCurrentPage(pageId)
    window.scrollTo(0, 0)
  }

  function showPage() {
    if (currentPage === 'core') return <CoreComponentsPage />
    if (currentPage === 'peripherals') return <PeripheralsPage />
    return <HomePage />
  }

  return (
    <div className="app">
      <header className="header">
        <nav className="nav">
          {pages.map((page) => (
            <button
              key={page.id}
              type="button"
              className="nav-button"
              onClick={() => changePage(page.id)}>
              {page.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="main">{showPage()}</main>
    </div>
  )
}