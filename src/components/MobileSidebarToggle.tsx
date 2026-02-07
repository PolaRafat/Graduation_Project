import { Menu, X } from 'lucide-react'
import { useState } from 'react'

interface MobileSidebarToggleProps {
  children: React.ReactNode
  sidebar: React.ReactNode
}

const MobileSidebarToggle = ({ children, sidebar }: MobileSidebarToggleProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all duration-200"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`lg:hidden fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {sidebar}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        {sidebar}
      </div>

      {/* Main Content */}
      <div className="w-full lg:mr-72">
        {children}
      </div>
    </>
  )
}

export default MobileSidebarToggle

