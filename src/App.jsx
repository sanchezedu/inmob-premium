import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const [faqOpen, setFaqOpen] = useState(null)
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  useEffect(() => {
    // Hero animations
    gsap.fromTo('.gsap-hero', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out' }
    )
    
    // Stats counter
    gsap.utils.toArray('.stat-number').forEach(stat => {
      const target = parseInt(stat.dataset.target)
      gsap.fromTo(stat, 
        { textContent: 0 },
        { 
          textContent: target, 
          duration: 2, 
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: { trigger: stat, start: 'top 85%' }
        }
      )
    })
    
    // Scroll animations
    gsap.utils.toArray('.gsap-scroll').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out'
      })
    })
    
    // Bento cards stagger
    gsap.from('.bento-card', {
      scrollTrigger: { trigger: '.bento-grid', start: 'top 80%' },
      y: 50, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out'
    })
    
    // Service cards
    gsap.from('.service-card', {
      scrollTrigger: { trigger: '.services-grid', start: 'top 80%' },
      y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out'
    })
    
    // Testimonials
    gsap.from('.testimonial-card', {
      scrollTrigger: { trigger: '.testimonial-grid', start: 'top 80%' },
      y: 40, opacity: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out'
    })
  }, [])
  
  const properties = [
    { id: 1, title: 'Villa Premium La Carolina', price: '$2,450,000', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800', tag: 'Destacada', large: true, beds: 5, baths: 4, size: '450m²' },
    { id: 2, title: 'Depto Moderno', price: '$320,000', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600', tag: 'Venta', beds: 2, baths: 2, size: '120m²' },
    { id: 3, title: 'Casa Familiar', price: '$485,000', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600', tag: 'Nueva', beds: 3, baths: 2, size: '200m²' },
    { id: 4, title: 'Penthouse Terraza', price: '$1,850,000', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', tag: 'Exclusive', wide: true, beds: 4, baths: 3, size: '320m²' },
    { id: 5, title: 'Terreno Comercial', price: '$890,000', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600', tag: 'Inversi&oacute;n', size: '1200m²' },
  ]
  
  const services = [
    { icon: 'fa-home', title: 'Compra de Propiedades', desc: 'Te ayudamos a encontrar la propiedad perfecta.' },
    { icon: 'fa-key', title: 'Venta de Propiedades', desc: 'Vendemos tu propiedad al mejor precio.' },
    { icon: 'fa-hand-holding-usd', title: 'Inversiones', desc: 'Maximizamos el retorno de tu inversi&oacute;n.' },
    { icon: 'fa-file-contract', title: 'Gesti&oacute;n Legal', desc: 'Asesor&iacute;a legal completa.' },
    { icon: 'fa-building', title: 'Administraci&oacute;n', desc: 'Gestionamos tu propiedad en alquiler.' },
    { icon: 'fa-search-location', title: 'Tasaciones', desc: 'Valoraciones profesionales.' },
  ]
  
  const testimonials = [
    { name: 'Juan L&oacute;pez', role: 'Comprador de Villa', text: 'Excelente servicio. Encontramos nuestra casa de sue&ntilde;o.', initials: 'JL' },
    { name: 'Mar&iacute;a Rodr&iacute;guez', role: 'Venta de Departamento', text: 'Vendimos en menos de 2 semanas. Totalmente recomendados.', initials: 'MR' },
    { name: 'Pedro Castro', role: 'Inversionista', text: 'Inversi&oacute;n con excelente retorno. Gran equipo.', initials: 'PC' },
  ]
  
  const agents = [
    { name: 'Carlos Mendoza', role: 'Director General', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400' },
    { name: 'Mar&iacute;a Garc&iacute;a', role: 'Agente Senior', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400' },
    { name: 'Roberto S&aacute;nchez', role: 'Comercial', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400' },
    { name: 'Ana L&oacute;pez', role: 'Asesora Legal', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400' },
  ]
  
  const faqs = [
    { q: '&iquest;C&oacute;mo inicio el proceso de compra?', a: 'Cont&aacute;ctanos y un agente especializado te guiar&aacute;.' },
    { q: '&iquest;Qu&eacute; documentos necesito?', a: 'Depende del tipo de transacci&oacute;n. Te informamos.' },
    { q: '&iquest;Cu&aacute;nto tiempo toma?', a: 'Generalmente 30-60 d&iacute;as.' },
    { q: '&iquest;Ofrecen financiamiento?', a: 'Tenemos alianzas con los principales bancos.' },
  ]
  
  const filters = ['all', 'casas', 'departamentos', 'villas', 'terrenos']
  
  const filteredProperties = activeFilter === 'all' ? properties : properties.filter(p => 
    activeFilter === 'casas' && p.title.toLowerCase().includes('casa') ||
    activeFilter === 'departamentos' && p.title.toLowerCase().includes('depto') ||
    activeFilter === 'villas' && p.title.toLowerCase().includes('villa') ||
    activeFilter === 'terrenos' && p.title.toLowerCase().includes('terreno')
  )

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Floating WhatsApp */}
      <a href="https://wa.me/593999999999" className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-green-500 to-teal-600 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl shadow-lg hover:scale-110 transition-transform">
        <i className="fab fa-whatsapp"></i>
      </a>

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0a]/98 py-3 shadow-lg' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3">
            <i className="fas fa-building text-[#d4af37] text-2xl"></i>
            <span className="text-xl font-bold">INMOBILIARIA<span className="text-[#d4af37]">PREMIUM</span></span>
          </a>
          <nav className="hidden md:flex gap-8 items-center">
            <a href="#propiedades" className="text-white/80 hover:text-[#d4af37] transition-colors">Propiedades</a>
            <a href="#servicios" className="text-white/80 hover:text-[#d4af37] transition-colors">Servicios</a>
            <a href="#agentes" className="text-white/80 hover:text-[#d4af37] transition-colors">Agentes</a>
            <a href="#testimonios" className="text-white/80 hover:text-[#d4af37] transition-colors">Testimonios</a>
            <a href="#contacto" className="bg-gradient-to-r from-[#d4af37] to-[#b8962e] text-[#0a0a0a] px-6 py-3 rounded-lg font-semibold hover:-translate-y-1 hover:shadow-xl transition-all">Cont&aacute;ctanos</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="min-h-screen flex items-center pt-20 relative" style={{ background: 'linear-gradient(180deg, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.85) 100%), url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920) center/cover' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/5 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="gsap-hero inline-flex items-center gap-2 bg-[#d4af37]/15 border border-[#d4af37]/30 px-4 py-2 rounded-full text-[#d4af37] text-xs uppercase tracking-widest mb-6">
            <i className="fas fa-star"></i> #1 en Bienes Ra&iacute;ces de Lujo
          </div>
          <h1 className="gsap-hero text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Encuentra el Hogar<br/>
            <span className="text-[#d4af37]">de tus Sue&ntilde;os</span>
          </h1>
          <p className="gsap-hero text-lg text-white/70 mb-8 max-w-xl">
            Expertos en propiedades premium, inversiones inmobiliarias y gesti&oacute;n de bienes ra&iacute;ces. Transformamos tu visi&oacute;n en realidad.
          </p>
          <div className="gsap-hero flex gap-4 flex-wrap mb-12">
            <a href="#propiedades" className="bg-gradient-to-r from-[#d4af37] to-[#b8962e] text-[#0a0a0a] px-8 py-4 rounded-lg font-semibold hover:-translate-y-1 hover:shadow-xl transition-all">Ver Propiedades</a>
            <a href="#contacto" className="border border-white/30 text-white px-8 py-4 rounded-lg font-semibold hover:border-[#d4af37] hover:text-[#d4af37] transition-all">Programar Visita</a>
          </div>
          <div className="gsap-hero flex gap-12 pt-8 border-t border-white/10">
            <div><div className="text-4xl font-bold text-[#d4af37]">500+</div><div className="text-xs text-white/50 uppercase tracking-wider">Propiedades</div></div>
            <div><div className="text-4xl font-bold text-[#d4af37]">150M</div><div className="text-xs text-white/50 uppercase tracking-wider">Millones USD</div></div>
            <div><div className="text-4xl font-bold text-[#d4af37]">98%</div><div className="text-xs text-white/50 uppercase tracking-wider">Satisfacci&oacute;n</div></div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"><div className="w-1 h-3 bg-[#d4af37] rounded-full animate-pulse"></div></div>
          Scroll
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[{ n: 500, l: 'Propiedades' }, { n: 150, l: 'Millones USD' }, { n: 15, l: 'A&ntilde;os Exp.' }, { n: 98, l: '% Satisfacci&oacute;n' }].map((s, i) => (
              <div key={i} className="gsap-scroll text-center p-8 bg-white/5 border border-white/5 rounded-2xl hover:border-[#d4af37]/30 hover:bg-[#d4af37]/5 transition-all">
                <div className="stat-number text-5xl font-bold text-[#d4af37]" data-target={s.n}>0</div>
                <div className="text-sm text-white/50 uppercase tracking-wider mt-3">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Properties */}
      <section id="propiedades" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#d4af37] uppercase tracking-widest text-sm">Nuestras Propiedades</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Propiedades Exclusivas</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 mb-12 p-4 bg-white/5 rounded-xl border border-white/5">
            {filters.map(f => (
              <button key={f} onClick={() => setActiveFilter(f)} className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === f ? 'bg-[#d4af37] text-[#0a0a0a]' : 'border border-white/20 text-white/60 hover:border-[#d4af37]'}`}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          
          <div className="bento-grid grid grid-cols-1 md:grid-cols-4 gap-5" style={{ gridTemplateRows: 'repeat(2, 300px)' }}>
            {filteredProperties.map((p, i) => (
              <div key={p.id} className={`bento-card relative rounded-2xl overflow-hidden cursor-pointer ${p.large ? 'md:col-span-2 md:row-span-2' : p.wide ? 'md:col-span-2' : ''}`}>
                <img src={p.image} alt={p.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                <span className="absolute top-4 left-4 bg-[#d4af37] text-[#0a0a0a] px-3 py-1 rounded text-xs font-bold uppercase">{p.tag}</span>
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 hover:translate-y-0 hover:opacity-100 transition-all">
                  <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                  <div className="text-2xl font-bold text-[#d4af37] mb-3">{p.price}</div>
                  {(p.beds || p.size) && (
                    <div className="flex gap-4 text-sm text-white/60 pt-3 border-t border-white/10">
                      {p.beds && <span><i className="fas fa-bed mr-1"></i>{p.beds}</span>}
                      {p.baths && <span><i className="fas fa-bath mr-1"></i>{p.baths}</span>}
                      {p.size && <span><i className="fas fa-ruler-combined mr-1"></i>{p.size}</span>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="py-24 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#d4af37] uppercase tracking-widest text-sm">Qu&eacute; Ofrecemos</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Servicios Premium</h2>
          </div>
          <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={i} className="service-card group bg-white/5 border border-white/8 rounded-2xl p-8 hover:-translate-y-2 hover:border-[#d4af37]/30 hover:bg-[#d4af37]/5 transition-all relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#d4af37] scale-x-0 group-hover:scale-x-100 transition-transform"></div>
                <div className="w-16 h-16 bg-[#d4af37]/15 rounded-xl flex items-center justify-center text-[#d4af37] text-2xl mb-6">
                  <i className={`fas ${s.icon}`}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-white/60 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents */}
      <section id="agentes" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#d4af37] uppercase tracking-widest text-sm">Nuestro Equipo</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Agentes Expertos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {agents.map((a, i) => (
              <div key={i} className="group bg-[#111111] rounded-2xl overflow-hidden hover:-translate-y-2 transition-all">
                <div className="relative h-72 overflow-hidden">
                  <img src={a.image} alt={a.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0a0a0a] to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
                    <div className="flex gap-2 justify-center">
                      <a href="#" className="w-10 h-10 bg-[#d4af37] rounded-full flex items-center justify-center text-[#0a0a0a]"><i className="fab fa-whatsapp"></i></a>
                      <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all"><i className="fab fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold">{a.name}</h3>
                  <div className="text-[#d4af37] text-xs uppercase tracking-wider">{a.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonios" className="py-24 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#d4af37] uppercase tracking-widest text-sm">Testimonios</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Qu&eacute; Dicen Nuestros Clientes</h2>
          </div>
          <div className="testimonial-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card bg-white/5 border border-white/8 rounded-2xl p-8">
                <div className="text-[#d4af37] text-5xl font-serif opacity-30">&ldquo;</div>
                <p className="text-white/80 italic my-4">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center text-[#0a0a0a] font-bold">{t.initials}</div>
                  <div><div className="font-bold">{t.name}</div><div className="text-xs text-white/50">{t.role}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.1)_0%,_transparent_60%)]"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">&iquest;Listo para encontrar tu hogar ideal?</h2>
          <p className="text-white/70 mb-8 text-lg">Cont&aacute;ctanos hoy y descubre las mejores propiedades del mercado.</p>
          <a href="#contacto" className="inline-block bg-gradient-to-r from-[#d4af37] to-[#b8962e] text-[#0a0a0a] px-10 py-4 rounded-lg font-semibold text-lg hover:-translate-y-1 hover:shadow-xl transition-all">Agendar Consulta Gratis</a>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#d4af37] uppercase tracking-widest text-sm">Preguntas</span>
            <h2 className="text-4xl font-bold mt-4">Preguntas Frecuentes</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className={`bg-white/5 border ${faqOpen === i ? 'border-[#d4af37]' : 'border-white/10'} rounded-xl overflow-hidden`}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full p-5 text-left flex justify-between items-center">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-[#d4af37] text-xl">{faqOpen === i ? '−' : '+'}</span>
                </button>
                {faqOpen === i && <div className="px-5 pb-5 text-white/60 text-sm">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-24 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <span className="text-[#d4af37] uppercase tracking-widest text-sm">Contacto</span>
              <h2 className="text-4xl font-bold mt-4 mb-6">Hablemos</h2>
              <p className="text-white/60 mb-8">Estamos listos para ayudarte a encontrar tu propiedad perfecta.</p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#d4af37]/15 rounded-xl flex items-center justify-center text-[#d4af37] text-xl"><i className="fas fa-map-marker-alt"></i></div>
                  <div><div className="font-medium">Direcci&oacute;n</div><div className="text-white/60 text-sm">Av. Principal 123, Quito, Ecuador</div></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#d4af37]/15 rounded-xl flex items-center justify-center text-[#d4af37] text-xl"><i className="fas fa-phone"></i></div>
                  <div><div className="font-medium">Tel&eacute;fono</div><div className="text-white/60 text-sm">+593 99 999 9999</div></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#d4af37]/15 rounded-xl flex items-center justify-center text-[#d4af37] text-xl"><i className="fas fa-envelope"></i></div>
                  <div><div className="font-medium">Email</div><div className="text-white/60 text-sm">info@inmopremium.com</div></div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert('Gracias por contactarnos!'); }}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><label className="block text-sm text-white/60 mb-2">Nombre</label><input type="text" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#d4af37] focus:outline-none" placeholder="Tu nombre" /></div>
                  <div><label className="block text-sm text-white/60 mb-2">Tel&eacute;fono</label><input type="tel" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#d4af37] focus:outline-none" placeholder="Tu tel&eacute;fono" /></div>
                </div>
                <div><label className="block text-sm text-white/60 mb-2">Email</label><input type="email" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#d4af37] focus:outline-none" placeholder="tu@email.com" /></div>
                <div><label className="block text-sm text-white/60 mb-2">Mensaje</label><textarea className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#d4af37] focus:outline-none h-32" placeholder="&iquest;En qu&eacute; podemos ayudarte?"></textarea></div>
                <button type="submit" className="w-full bg-gradient-to-r from-[#d4af37] to-[#b8962e] text-[#0a0a0a] py-4 rounded-lg font-semibold hover:-translate-y-1 hover:shadow-xl transition-all">Enviar Mensaje</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#050505] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <a href="#" className="flex items-center gap-3 mb-4">
                <i className="fas fa-building text-[#d4af37] text-2xl"></i>
                <span className="text-xl font-bold">INMOBILIARIA<span className="text-[#d4af37]">PREMIUM</span></span>
              </a>
              <p className="text-white/50 text-sm mb-6">L&iacute;deres en bienes ra&iacute;ces de lujo en Ecuador.</p>
              <div className="flex gap-3">
                {['facebook-f', 'instagram', 'linkedin-in', 'youtube'].map(s => (
                  <a key={s} href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all"><i className={`fab fa-${s}`}></i></a>
                ))}
              </div>
            </div>
            <div><h4 className="font-bold mb-4">Enlaces</h4><ul className="space-y-3 text-white/50 text-sm">{['Propiedades', 'Servicios', 'Agentes', 'Contacto'].map(l => <li key={l}><a href="#" className="hover:text-[#d4af37] transition-colors">{l}</a></li>)}</ul></div>
            <div><h4 className="font-bold mb-4">Servicios</h4><ul className="space-y-3 text-white/50 text-sm">{['Compra', 'Venta', 'Alquiler', 'Tasaciones'].map(l => <li key={l}><a href="#" className="hover:text-[#d4af37] transition-colors">{l}</a></li>)}</ul></div>
            <div><h4 className="font-bold mb-4">Legal</h4><ul className="space-y-3 text-white/50 text-sm">{['T&eacute;rminos', 'Privacidad', 'Cookies'].map(l => <li key={l}><a href="#" className="hover:text-[#d4af37] transition-colors">{l}</a></li>)}</ul></div>
          </div>
          <div className="border-t border-white/5 mt-12 pt-8 text-center text-white/40 text-sm">
            &copy; 2026 Inmobiliaria Premium. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
