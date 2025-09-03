import './globals.css'

export const metadata = {
  title: 'School Portal',
  description: 'Add and view schools'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container">
            <h1 className="logo"><a href="/">School Portal</a></h1>
            <nav>
              <a href="/addSchool">Add School</a>
              <a href="/showSchools">Show Schools</a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">© School Portal</div>
        </footer>
      </body>
    </html>
  )
}
