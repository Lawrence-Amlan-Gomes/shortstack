// Frontend-only demo. There is no backend: links are not stored and the generated
// short URL does not redirect. The UI matches the production app.

import { useState } from 'react'

// Math.random is fine here: this is a visual placeholder, not a real identifier.
function makeDemoSlug(): string {
  return Math.random().toString(36).slice(2, 8)
}

export default function App() {
  const [url, setUrl] = useState('')
  const [shortUrl, setShortUrl] = useState('')
  const [copied, setCopied] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setShortUrl(`shortstack.demo/${makeDemoSlug()}`)
    setUrl('')
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(shortUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <section className="hero">
        <main className="container">
          <h1>ShortStack</h1>
          <p className="subtitle">Paste a long URL, get a short one.</p>

          <form onSubmit={handleSubmit} className="form">
            <input
              type="url"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://example.com/very/long/url"
              required
              className="input"
            />
            <button type="submit" className="btn btn-primary">Shorten</button>
          </form>

          {shortUrl && (
            <div className="result">
              <span className="short-url">{shortUrl}</span>
              <button onClick={handleCopy} className="btn btn-copy">
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <p className="subtitle">Demo only: this link is not stored and will not redirect.</p>
            </div>
          )}
        </main>
      </section>

      <section className="architecture">
        <h2 className="architecture-title">System Architecture</h2>
        <img
          src="/system-architecture-diagram.png"
          alt="ShortStack system architecture diagram"
          className="architecture-img"
        />
      </section>
    </>
  )
}
