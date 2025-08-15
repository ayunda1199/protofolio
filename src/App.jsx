import './App.css'
import avatar from './assets/ayn.jpg'
import logo from './assets/react.svg' // pakai file yang ada

const projects = [
  {
    title: 'Nebula Dashboard',
    desc: 'Dashboard analytics dengan charts interaktif dan mode realtime.',
    tags: ['React', 'Vite', 'Chart'],
    link: '#',
    img: 'https://images.unsplash.com/photo-1543286386-2e659306cd6c?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Darkfolio Landing',
    desc: 'Landing page bertema gelap, fokus tipografi & animasi halus.',
    tags: ['React', 'CSS'],
    link: '#',
    img: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Snappy Notes',
    desc: 'Aplikasi catatan ringan dengan local storage & PWA.',
    tags: ['PWA', 'LocalStorage'],
    link: '#',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Pixel Shop',
    desc: 'Mock e-commerce dengan cart & filter produk.',
    tags: ['React', 'State'],
    link: '#',
    img: 'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?q=80&w=1200&auto=format&fit=crop'
  }
]

export default function App(){
  return (
    <>
      {/* NAV */}
      <header className="nav">
        <div className="container nav-inner">
          <a href="#" style={{display:'flex', alignItems:'center', gap:10}}>
            <img className="logo-spin" src={logo} width="28" height="28" alt="Logo"/>
            <strong>Ayunda Syifa</strong>
          </a>
          <nav style={{display:'flex', gap:8}}>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero container">
        <div>
          <div className="tag" style={{marginBottom:12}}>Available for freelance</div>
          <h1>Hi, aku <span style={{color:'var(--brand)'}}>Ayunda Syifa</span> — Front-End Developer</h1>
          <p>Membangun antarmuka web yang cepat, gelap, dan elegan. Fokus pada performa, aksesibilitas, dan developer experience yang nikmat.</p>
          <div style={{display:'flex', gap:10}}>
            <a className="btn" href="#projects">Lihat Projects</a>
            <a className="btn" href="#contact" style={{background:'transparent'}}>Kontak Saya</a>
          </div>
          
        </div>

        <div className="hero-visual">
          <img className="hero-avatar" src={avatar} alt="Avatar" style={{
            borderRadius: '50%',
            objectFit: 'cover',
            width: '80%',
            aspectRatio: '1/1',
            border: '3px solid var(--border)'
          }}/>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">Tentang Saya</h2>
          <p className="section-lead">3+ tahun ngulik React & CSS. Suka membuat komponen reusable, animasi halus, dan tooling yang rapi (Vite, ESLint). Saat ini tertarik pada DX dan desain sistem.</p>

          <div className="grid" style={{gridTemplateColumns:'repeat(3, 1fr)'}}>
            <div className="card">
              <h3>Front-End</h3>
              <p className="section-lead">React, Vite, Router, Context, Hooks</p>
            </div>
            <div className="card">
              <h3>Styling</h3>
              <p className="section-lead">CSS modern, Grid/Flex, Animations</p>
            </div>
            <div className="card">
              <h3>Tooling</h3>
              <p className="section-lead">ESLint, Prettier, Git, CI</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <p className="section-lead">Beberapa karya pilihan. Source code tersedia by request.</p>

          <div className="grid projects">
            {projects.map((p, i)=>(
              <article key={i} className="project-card">
                <a className="project-thumb" href={p.link} target="_blank" rel="noreferrer">
                  <img src={p.img} alt={p.title} style={{width:'100%', height:'100%', objectFit:'cover'}}/>
                </a>
                <div className="card">
                  <h3 style={{margin:'0 0 6px'}}>{p.title}</h3>
                  <p className="section-lead" style={{margin:'0 0 12px'}}>{p.desc}</p>
                  <div className="project-meta">
                    {p.tags.map((t, j)=> <span key={j} className="tag">{t}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="container card">
          <h2 className="section-title">Hubungi Saya</h2>
          <p className="section-lead">Punya ide atau project? Ayo kolab!</p>
          <div style={{display:'flex', gap:10, flexWrap:'wrap'}}>
            <a className="btn" href="karangsari0380@gmail.com">Email</a>
            <a className="btn" href="https://wa.me/6289658539010" target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="btn" href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} AYUNDA SYIFA
        </div>
      </footer>

      {/* shortcut ke projects */}
      <ScriptKeys />
    </>
  )
}

function ScriptKeys(){
  return (
    <script dangerouslySetInnerHTML={{
      __html: `
        (function(){
          window.addEventListener('keydown', function(e){
            if(e.key.toLowerCase()==='g'){
              const el = document.getElementById('projects');
              if(el){ el.scrollIntoView({behavior:'smooth'}); }
            }
          });
        })();
      `
    }}/>
  )
}
