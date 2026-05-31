import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: SaraHomeMed,
})

function SaraHomeMed() {
  return (
    <div style={{ background: '#f5f9fc', color: '#333', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Hero Premium / Acasă */}
      <section id="acasa" className="hero-premium">
        {/* Decorative background circles */}
        <div className="hero-deco" style={{ width: 380, height: 380, top: '-90px', right: '-70px' }} />
        <div className="hero-deco" style={{ width: 240, height: 240, bottom: '50px', left: '-60px' }} />
        <div className="hero-deco" style={{ width: 130, height: 130, bottom: '200px', right: '18%' }} />

        <div className="hero-overlay">
          {/* Logo */}
          <img src="/logo.png" className="hero-logo" alt="SaraHome MED logo" />

          <h1>SaraHome MED</h1>
          <h2>Îngrijire Medicală la Domiciliu cu Profesionalism și Empatie</h2>
          <p>Onorăm viața la orice vârstă și aducem sănătatea direct în confortul casei dumneavoastră.</p>

          <div className="hero-buttons">
            <a href="#servicii" className="btn-primary">Serviciile Noastre</a>
            <a href="#suport" className="btn-secondary">Contactează-ne</a>
          </div>
        </div>
      </section>

      {/* Nav */}
      <nav style={{
        background: '#083d78',
        padding: '15px',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}>
        <ul style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          listStyle: 'none',
          gap: '20px',
        }}>
          {[
            { href: '#acasa', label: 'Acasă' },
            { href: '#despre', label: 'Despre Noi' },
            { href: '#misiune', label: 'Misiunea Noastră' },
            { href: '#servicii', label: 'Servicii' },
            { href: '#suport', label: 'Suport Clienți' },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', transition: '0.3s' }}
                onMouseOver={e => (e.currentTarget.style.color = '#4de1a6')}
                onMouseOut={e => (e.currentTarget.style.color = 'white')}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Despre */}
      <section id="despre" style={{ padding: '70px 10%', minHeight: '100vh' }}>
        <Card>
          <h2 style={{ color: '#0a4f99', marginBottom: '20px' }}>Despre Fondator</h2>
          <p>
            <strong>Ioniță Georgiana Emilia</strong> este fondatoarea și managerul SaraHome MED.
          </p>
          <br />
          <p>
            Cu o experiență de peste <strong>18 ani în domeniul medical</strong>,
            Georgiana Emilia și-a dedicat cariera îngrijirii pacienților și
            susținerii familiilor aflate în nevoie.
          </p>
          <br />
          <p>
            Mamă a <strong>trei copii</strong>, ea înțelege importanța sănătății,
            siguranței și confortului oferit în propriul cămin.
          </p>
          <br />
          <p>
            Din dorința de a aduce servicii medicale profesioniste direct
            la domiciliul pacienților, a creat SaraHome MED,
            având un obiectiv clar:{' '}
            <strong>să aducă sănătatea în orice casă românească.</strong>
          </p>
        </Card>
      </section>

      {/* Misiune */}
      <section id="misiune" style={{ padding: '70px 10%', minHeight: '100vh' }}>
        <Card>
          <h2 style={{ color: '#0a4f99', marginBottom: '20px' }}>Misiunea Noastră</h2>

          <h3 style={{ color: '#333', fontStyle: 'italic', marginBottom: '20px' }}>
            „Onorăm viața la orice vârstă. Oferim zâmbete și sănătate în fiecare cămin."
          </h3>

          <h2 style={{ color: '#0a4f99', marginBottom: '15px' }}>🌟 Cine Suntem</h2>
          <p>
            SaraHome MED este o companie de îngrijiri medicale la domiciliu
            născută din dorința de a aduce excelența medicală direct în
            confortul casei dumneavoastră.
          </p>
          <br />
          <p>
            Într-o lume în care timpul și liniștea sunt prețioase,
            noi venim în sprijinul familiilor cu un suport complet,
            adaptat fiecărei etape a vieții.
          </p>
          <br />
          <p>
            Ne ghidăm după standarde profesionale riguroase,
            dar ne desfășurăm activitatea cu empatie,
            respect profund și optimism.
          </p>
          <br />

          <h2 style={{ color: '#0a4f99', marginBottom: '15px' }}>💎 Valorile Noastre</h2>
          <p>
            <strong>Respect pentru Viață:</strong>{' '}
            abordăm fiecare pacient cu demnitate și responsabilitate maximă.
            Pentru noi, fiecare viață este o poveste care merită onorată
            prin servicii impecabile.
          </p>
          <br />
          <p>
            <strong>Profesionalism și Promptitudine:</strong>{' '}
            suntem o echipă dinamică, pregătită să ofere răspunsuri rapide și
            sigure la orice nevoie medicală.
          </p>
          <br />
          <p>
            <strong>Empatie și Grijă:</strong>{' '}
            nu aducem doar tratamente, ci și o stare de bine.
            Credem cu tărie că un zâmbet și o vorbă caldă sunt o parte
            esențială a procesului de vindecare și confort.
          </p>
        </Card>
      </section>

      {/* Servicii */}
      <section id="servicii" style={{ padding: '70px 10%', minHeight: '100vh' }}>
        <h2 style={{ textAlign: 'center', color: '#0a4f99', marginBottom: '40px', fontSize: '2rem' }}>
          Serviciile Noastre
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '25px',
        }}>
          {services.map((s) => (
            <ServiceCard key={s.title} title={s.title} description={s.description} />
          ))}
        </div>
      </section>

      {/* Suport */}
      <section id="suport" style={{ padding: '70px 10%', minHeight: '100vh' }}>
        <Card>
          <h2 style={{ color: '#0a4f99', marginBottom: '20px' }}>Suport Clienți</h2>
          <p><strong>Email:</strong> SaraHome.med@gmail.com</p>
          <br />
          <p><strong>Telefon:</strong> 0763 667 907</p>
          <br />
          <p><strong>Sediu:</strong> Str. Aviatorilor nr. 15A, Păsărea, Ilfov</p>
        </Card>
      </section>

      {/* Footer */}
      <footer style={{ background: '#083d78', color: 'white', textAlign: 'center', padding: '25px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '30px',
          marginBottom: '20px',
        }}>
          <ContactBox icon="📍" label="Sediu" lines={['Str. Aviatorilor nr. 15A', 'Păsărea, Ilfov']} />
          <ContactBox icon="📞" label="Telefon" lines={['0763 667 907']} />
          <ContactBox icon="✉" label="Email" lines={['SaraHome.med@gmail.com']} />
        </div>
        <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
          © 2025 SaraHome MED • Îngrijiri medicale la domiciliu
        </p>
      </footer>
    </div>
  )
}

/* ── Sub-components ─────────────────────────────────────────── */

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '15px',
      padding: '30px',
      marginTop: '25px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    }}>
      {children}
    </div>
  )
}

function ServiceCard({ title, description }: { title: string; description: string }) {
  return (
    <div
      style={{
        background: 'white',
        borderRadius: '15px',
        padding: '25px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
        transition: 'transform 0.3s',
        cursor: 'default',
      }}
      onMouseOver={e => ((e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)')}
      onMouseOut={e => ((e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)')}
    >
      <h3 style={{ color: '#0a4f99', marginBottom: '15px' }}>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

function ContactBox({ icon, label, lines }: { icon: string; label: string; lines: string[] }) {
  return (
    <div style={{
      background: 'white',
      color: '#083d78',
      padding: '15px',
      borderRadius: '10px',
      minWidth: '250px',
      textAlign: 'center',
    }}>
      <strong style={{ color: '#2bc48a' }}>{icon} {label}</strong>
      {lines.map((line) => (
        <div key={line}>{line}</div>
      ))}
    </div>
  )
}

/* ── Data ───────────────────────────────────────────────────── */

const services = [
  {
    title: 'Asistență Medicală Generală',
    description: 'Tratamente, injecții, perfuzii, pansamente și îngrijiri medicale profesionale la domiciliu.',
  },
  {
    title: 'Monitorizare Medicală',
    description: 'Monitorizarea funcțiilor vitale și managementul bolilor cronice.',
  },
  {
    title: 'Recuperare Post-Operatorie',
    description: 'Suport și îngrijire pentru o recuperare rapidă și sigură acasă.',
  },
  {
    title: 'Îngrijire Paliativă',
    description: 'Îngrijire specializată și suport emoțional pentru pacient și familie.',
  },
  {
    title: 'Îngrijire pentru Toate Vârstele',
    description: 'Servicii adaptate copiilor, adulților și persoanelor vârstnice.',
  },
  {
    title: 'Consiliere și Suport',
    description: 'Îndrumare medicală și sprijin pentru familii, cu respect și profesionalism.',
  },
]
