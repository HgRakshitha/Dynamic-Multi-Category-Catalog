import './globals.css'

export const metadata = {
  title: 'Dynamic Multi-Category Catalog',
  description: 'A premium product catalog with dynamic category rendering and detailed item properties.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
