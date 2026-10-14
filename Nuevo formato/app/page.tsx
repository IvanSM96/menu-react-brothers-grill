'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight, ChevronDown, MapPin, MessageCircle, Search, Utensils } from 'lucide-react'
import { menuData } from '@/lib/menu-data'

const categories = [...menuData.left, ...menuData.right]

function MenuSection({ section }: { section: (typeof categories)[number] }) {
  const [open, setOpen] = useState(true)

  return (
    <section id={section.id} className="menu-section">
      <button className="section-heading" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>
          <span className="section-title">{section.title}</span>
          {section.subtitle?.map((line) => <span className="section-subtitle" key={line}>{line}</span>)}
        </span>
        <ChevronDown className={open ? 'rotate-180' : ''} size={22} aria-hidden="true" />
      </button>
      {open && <div className="menu-items">
        {section.items.map((item, index) => item.type === 'subtitle' ? (
          <div className="note-row" key={`${item.name}-${index}`}>
            <strong>{item.label || item.name}</strong><span>{item.subtitle?.join(' ')}</span>
          </div>
        ) : (
          <article className="menu-item" key={`${item.name}-${index}`}>
            <div className="item-copy">
              <h3>{item.name} {item.badge && <span className="badge">{item.badge}</span>}</h3>
              {item.subtitle?.map((line) => <p key={line}>{line}</p>)}
            </div>
            <strong className="price">${item.price}</strong>
          </article>
        ))}
      </div>}
    </section>
  )
}

export default function Page() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('todos')
  const filteredCategories = useMemo(() => {
    const term = query.toLowerCase().trim()
    return categories.filter((category) => active === 'todos' || category.id === active).map((category) => ({
      ...category,
      items: term ? category.items.filter((item) => `${item.name} ${item.subtitle?.join(' ')}`.toLowerCase().includes(term)) : category.items,
    })).filter((category) => !term || category.items.length > 0)
  }, [active, query])

  return <main>
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Brother's Grill inicio"><img src="/bg-mono.svg" alt="Brother's Grill" /></a>
      <nav aria-label="Navegación del menú">
        <a href="#menu">MENÚ</a><a href="#ubicacion">UBICACIÓN</a><a href="https://brothersgrill.com.mx">SITIO PRINCIPAL</a>
      </nav>
      <a className="order-button" href={menuData.qr.order.url} target="_blank" rel="noreferrer"><MessageCircle size={18} /> PEDIR AHORA</a>
    </header>

    <section className="hero" id="inicio">
      <div className="hero-pattern" />
      <div className="hero-content">
        <p className="eyebrow">MENÚ DIGITAL · 2026</p>
        <img className="hero-logo" src="/bg-logo.svg" alt="Brother's Grill" />
        <h1>Tradición mexicana,<br /><em>hecha al momento.</em></h1>
        <p className="hero-intro">Sabor casero, porciones bien servidas y los antojitos que siempre se antojan.</p>
        <a className="hero-cta" href="#menu">VER EL MENÚ <ArrowUpRight size={18} /></a>
      </div>
      <div className="hero-stamp">HECHO<br /><span>AL MOMENTO</span></div>
    </section>

    <section className="menu-shell" id="menu">
      <div className="menu-intro"><div><p className="eyebrow gold">NUESTRO MENÚ</p><h2>Elige tu antojo</h2></div><p>Todo se prepara al momento<br />con ingredientes que se notan.</p></div>
      <div className="controls"><div className="search-box"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar en el menú" aria-label="Buscar en el menú" /></div><div className="category-tabs" role="tablist" aria-label="Categorías del menú"><button className={active === 'todos' ? 'active' : ''} onClick={() => setActive('todos')}>TODO</button>{categories.map((category) => <button key={category.id} className={active === category.id ? 'active' : ''} onClick={() => setActive(category.id)}>{category.title}</button>)}</div></div>
      <div className="menu-grid">
        <div className="menu-column">{filteredCategories.filter((section) => menuData.left.some((item) => item.id === section.id)).map((section) => <MenuSection key={section.id} section={section} />)}</div>
        <div className="menu-column">{filteredCategories.filter((section) => menuData.right.some((item) => item.id === section.id)).map((section) => <MenuSection key={section.id} section={section} />)}</div>
      </div>
    </section>

    <section className="visit" id="ubicacion"><div><p className="eyebrow gold">VISÍTANOS</p><h2>Ven con hambre.<br /><em>Nosotros ponemos el sabor.</em></h2></div><div className="visit-card"><MapPin size={20} /><div><strong>Clavería, Ciudad de México</strong><p>Norte 79-A 123 Local B<br />Azcapotzalco, CDMX · CP 02080</p><a href="https://brothersgrill.com.mx/#ubicacion">Ver cómo llegar <ArrowUpRight size={14} /></a></div></div></section>
    <footer><img src="/bg-mono.svg" alt="Brother's Grill" /><p>Precios en pesos mexicanos · Pregunta por promociones del día</p><a href={menuData.qr.order.url} target="_blank" rel="noreferrer"><MessageCircle size={16} /> PEDIR POR WHATSAPP</a></footer>
  </main>
}
