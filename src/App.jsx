import { useEffect, useRef, useState } from 'react'

function ParticleBackground() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = (canvas.width = innerWidth)
    let h = (canvas.height = innerHeight)
    const particles = Array.from({ length: 60 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 3,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      alpha: 0.2 + Math.random() * 0.6
    }))

    function resize() { w = canvas.width = innerWidth; h = canvas.height = innerHeight }
    window.addEventListener('resize', resize)

    let raf
    function draw() {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0
        ctx.beginPath()
        ctx.fillStyle = `rgba(255,184,0,${p.alpha})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="particle-canvas" />
}

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-dark-red flex items-center justify-center shadow-lg glow-gold">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L15 8H9L12 2Z" fill="#FFD27A" />
          <circle cx="12" cy="14" r="6" fill="#FF1E1E" />
        </svg>
      </div>
      <div>
        <div className="text-2xl font-bold tracking-wider">RANGILO LUDO</div>
        <div className="text-xs text-gold">Play • Win • Rule</div>
      </div>
    </div>
  )
}

function StickyDownload({ onClick, version }){
  return (
    <div className="sticky-download">
      <button onClick={onClick} className="px-4 py-3 rounded-full bg-gradient-to-r from-primary to-dark-red text-white shadow-xl neon-border glass flex items-center gap-3">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3v10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 13l5 5 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Download APK
        <span className="ml-2 text-xs opacity-80">{version}</span>
      </button>
    </div>
  )
}

export default function App() {
  const [downloads, setDownloads] = useState(123456)
  const [showVersion, setShowVersion] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  useEffect(()=>{
    const t = setInterval(()=> setDownloads(d=>d+Math.floor(Math.random()*3)), 2500)
    return ()=> clearInterval(t)
  },[])

  function handleDownload(){
    // Direct APK download from GitHub releases
    const link = 'https://github.com/codewithvikash11-cloud/vikash/releases/download/v1.0.0/app-release.apk'
    const a = document.createElement('a')
    a.href = link
    a.download = 'Rangilo-Ludo-v1.0.0.apk'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">
      <ParticleBackground />
      <header className="relative z-20 max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-4">
          <a href="#features" className="text-sm opacity-80">Features</a>
          <a href="#tournaments" className="text-sm opacity-80">Tournaments</a>
          <a href="#download" className="px-3 py-2 bg-[rgba(255,255,255,0.03)] rounded-md text-sm">Download</a>
        </nav>
        <div className="md:hidden flex items-center gap-2">
          <button onClick={()=>setMobileMenu(m=>!m)} aria-label="Toggle menu" className="p-2 rounded-md bg-[rgba(255,255,255,0.03)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
          </button>
        </div>
      </header>

      {mobileMenu && (
        <div className="md:hidden z-30 fixed inset-0 bg-black/70 p-6" onClick={()=>setMobileMenu(false)}>
          <div className="bg-[var(--card)] glass rounded-xl p-6 w-full max-w-sm" onClick={(e)=>e.stopPropagation()}>
            <a href="#features" className="block py-2">Features</a>
            <a href="#tournaments" className="block py-2">Tournaments</a>
            <a href="#download" className="block py-2">Download</a>
          </div>
        </div>
      )}

      <main className="relative z-20">
        <section className="min-h-[80vh] flex items-center" id="hero">
          <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">RANGILO LUDO</h1>
              <p className="text-xl opacity-90">Play tournaments · Create battles · Win rewards</p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button onClick={handleDownload} className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-primary to-dark-red text-white shadow-2xl glass">Download APK</button>
                <button className="w-full sm:w-auto px-5 py-3 rounded-2xl border border-[rgba(255,255,255,0.06)] text-sm">Join Tournament</button>
                <button onClick={()=>setShowVersion(s=>!s)} className="w-full sm:w-auto px-3 py-2 text-xs bg-[rgba(255,255,255,0.02)] rounded">Show APK version</button>
              </div>

              <div className="mt-4 flex items-center gap-6">
                <div className="p-4 glass rounded-lg neon-border">
                  <div className="text-sm opacity-80">Version</div>
                  <div className="font-semibold">v1.0.0</div>
                </div>
                <div className="p-4 glass rounded-lg neon-border">
                  <div className="text-sm opacity-80">APK size</div>
                  <div className="font-semibold">45 MB</div>
                </div>
                <div className="p-4 glass rounded-lg neon-border">
                  <div className="text-sm opacity-80">Downloads</div>
                  <div className="font-semibold live-counter">{downloads.toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="w-[320px] h-[560px] relative glass neon-border rounded-3xl p-6">
                <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-gradient-to-br from-primary to-dark-red opacity-30 blur-3xl"></div>
                <div className="absolute top-4 left-1/2 -translate-x-1/2 text-gold">🏆</div>
                <div className="h-full flex flex-col items-center justify-center gap-6">
                  <div className="w-40 h-40 bg-[url('/src/assets/hero.png')] bg-center bg-cover rounded-2xl opacity-90" />
                  <div className="text-center">
                    <div className="text-lg font-bold">Royal Gaming</div>
                    <div className="text-sm opacity-80">Crown effects · Dice animations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-6">Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Create custom tables','Play via room code','Tournament battles','Wallet system','Withdraw rewards','Leaderboard','Referral rewards','Daily missions','Winner verification','Live battles'].map((t,i)=> (
                <div key={i} className="p-4 glass rounded-lg neon-border">
                  <div className="text-sm opacity-80">{t}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="tournaments" className="py-16 bg-[rgba(255,255,255,0.02)]">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-6">Live Tournaments</h2>
            <div className="flex gap-4 overflow-x-auto pb-2 h-snap">
              {[
                ['Royal Clash Cup','₹19'],['Thunder Arena','₹29'],['Crown Battle League','₹49'],['Diamond Royale','₹79'],['Mega Victory Cup','₹99'],['Legends Tournament','₹149'],['Pro Master League','₹199'],['Elite Arena Cup','₹299'],['King Of Ludo','₹499'],['Grand Prize Showdown','₹999']
              ].map((it, idx)=> (
                <div key={idx} className="min-w-[220px] p-4 glass rounded-xl neon-border snap-item">
                  <div className="text-sm opacity-80">{it[0]}</div>
                  <div className="text-xl font-bold text-gold">{it[1]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="screenshots" className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-6">App Screenshots</h2>
            <div className="flex gap-4 overflow-x-auto h-snap">
              {['Home','Wallet','Tournament','Create table','Winner claim','Leaderboard'].map((s,i)=>(
                <div key={i} className="w-48 h-96 rounded-2xl bg-gradient-to-b from-[#0f0f0f] to-[#151515] flex-shrink-0 glass p-4 snap-item">
                  <div className="h-full bg-[rgba(255,255,255,0.03)] rounded-lg flex items-center justify-center">{s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="download" className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="p-6 glass rounded-2xl neon-border flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-bold">Download Rangilo Ludo</h3>
                <div className="mt-2 text-sm opacity-80">v1.0.0 · Updated 26 May 2026 · Android 7.0+</div>
                <div className="mt-4 flex gap-3">
                  <button onClick={handleDownload} className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-dark-red">Download APK</button>
                  <a href="#install" className="hidden sm:inline-block px-4 py-3 rounded-xl border">Install Guide</a>
                  <a href="https://t.me/rangiloludo" className="w-full sm:w-auto px-4 py-3 rounded-xl bg-[#2A9BF0] text-center">Telegram</a>
                </div>
              </div>
              <div className="w-40 flex-shrink-0">
                <div className="p-4 glass rounded-xl text-center">
                  <div className="text-sm opacity-80">APK size</div>
                  <div className="font-bold">45 MB</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="install" className="py-16 bg-[rgba(255,255,255,0.01)]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-6">How to install</h2>
            <div className="space-y-4">
              {['Download APK','Allow unknown sources','Install app','Start playing'].map((s,i)=> (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[rgba(255,184,0,0.12)] flex items-center justify-center text-gold">{i+1}</div>
                  <div>{s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-6">FAQ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['How to create table?','How to join?','Minimum withdrawal?','Tournament rules?'].map((q,i)=> (
                <details key={i} className="p-4 glass rounded-lg">
                  <summary className="cursor-pointer">{q}</summary>
                  <div className="mt-2 text-sm opacity-80">Answer for {q}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <footer className="py-8">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-bold">Rangilo Ludo</div>
              <div className="text-sm opacity-80">Play • Win • Rule</div>
            </div>
            <div className="flex gap-4">
              <a href="https://t.me/rangiloludo" className="text-sm">Telegram</a>
              <a href="#support" className="text-sm">Support</a>
              <a href="#privacy" className="text-sm">Privacy</a>
              <a href="#terms" className="text-sm">Terms</a>
            </div>
          </div>
        </footer>
      </main>

      <div className="hidden md:block">
        <StickyDownload onClick={handleDownload} version={'v1.0.0'} />
      </div>
      <div className="sticky-download-mobile md:hidden">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-3">
          <div className="flex-1">
            <div className="text-sm opacity-80">v1.0.0 • 45 MB</div>
            <div className="font-semibold">Rangilo Ludo</div>
          </div>
          <div>
            <button onClick={handleDownload} className="px-4 py-3 rounded-xl bg-gradient-to-r from-primary to-dark-red text-white">Download</button>
          </div>
        </div>
      </div>
    </div>
  )
}
