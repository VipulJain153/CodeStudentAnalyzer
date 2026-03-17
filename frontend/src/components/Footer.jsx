import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 text-center font-mono text-xl px-3">
      <p>&copy; {new Date().getFullYear()} CodeAnalyzer. All rights reserved.</p>
    </footer>
  )
}

export default Footer
