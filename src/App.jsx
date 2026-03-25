import { useState } from 'react'

const BASE = '/site-ipest-solutions'

const COMPANY = {
  name: 'iPest Solutions',
  tagline: 'Waco\'s Most Trusted Pest Control — Protecting Your Home & Family',
  rating: 4.9,
  reviewCount: 439,
  phone: '(254) 855-6647',
  phoneRaw: '2548556647',
  address: 'Waco, TX',
  mapsLink: 'https://www.google.com/maps/place/iPest+Solutions/',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108000!2d-97.15!3d31.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2siPest+Solutions!5e0!3m2!1sen!2sus',
}

const SERVICES = [
  {
    title: 'Termite Treatment',
    desc: 'Comprehensive termite inspections and treatments to protect your biggest investment. We use advanced baiting systems and liquid barriers for lasting protection.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    title: 'Mosquito Control',
    desc: 'Take back your yard with our targeted mosquito reduction programs. Monthly treatments that dramatically reduce mosquito populations around your property.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-1.5 4.5H6.5L5 14.5m14 0H5" />
      </svg>
    ),
  },
  {
    title: 'Rodent Removal',
    desc: 'Expert rodent exclusion and removal services. We seal entry points, set strategic traps, and ensure your home stays rodent-free long-term.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    title: 'Ant & Spider Control',
    desc: 'Eliminate ant colonies and spider infestations with our proven treatment methods. Interior and exterior barrier protection for year-round defense.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
]

const PROCESS_STEPS = [
  { step: '1', title: 'Free Inspection', desc: 'We thoroughly inspect your property to identify pest activity, entry points, and conditions that attract pests.' },
  { step: '2', title: 'Custom Plan', desc: 'Our experts design a targeted treatment plan specific to your home, your pests, and your family\'s needs.' },
  { step: '3', title: 'Expert Treatment', desc: 'Licensed technicians apply safe, effective treatments using the latest products and techniques in the industry.' },
  { step: '4', title: 'Ongoing Protection', desc: 'Regular follow-up visits and preventive treatments keep your home pest-free year-round. Guaranteed results.' },
]

const REVIEWS = [
  {
    name: 'Jessica M.',
    rating: 5,
    text: 'iPest Solutions saved our home from a serious termite problem. They were thorough, professional, and reasonably priced. Highly recommend to anyone in the Waco area!',
  },
  {
    name: 'David R.',
    rating: 5,
    text: 'We\'ve used iPest for two years now and couldn\'t be happier. Our mosquito problem is completely under control and their technicians are always friendly and on time.',
  },
  {
    name: 'Sarah K.',
    rating: 5,
    text: 'Fast response, fair pricing, and they actually solved our ant problem after two other companies failed. The team really knows what they\'re doing.',
  },
  {
    name: 'Michael T.',
    rating: 5,
    text: 'Best pest control service in Waco hands down. They explained everything clearly, showed up when they said they would, and the results speak for themselves.',
  },
]

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i <= rating ? 'text-gold-400' : 'text-dark-700'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function PhoneButton({ className = '', children, size = 'lg' }) {
  const sizeClasses = size === 'lg' ? 'px-8 py-4 text-lg' : 'px-6 py-3 text-base'
  return (
    <a
      href={`tel:${COMPANY.phoneRaw}`}
      className={`inline-flex items-center gap-3 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-full transition-colors shadow-lg hover:shadow-xl ${sizeClasses} ${className}`}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
      {children}
    </a>
  )
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dark-950 text-dark-100 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-dark-950/80 backdrop-blur-md border-b border-dark-800/50">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <a href="#" className="font-display text-xl font-bold text-brand-400">iPest Solutions</a>
          <div className="hidden md:flex items-center gap-6 text-sm text-dark-300">
            <a href="#about" className="hover:text-brand-400 transition-colors">About</a>
            <a href="#services" className="hover:text-brand-400 transition-colors">Services</a>
            <a href="#process" className="hover:text-brand-400 transition-colors">Our Process</a>
            <a href="#reviews" className="hover:text-brand-400 transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-brand-400 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <PhoneButton size="sm" className="hidden sm:inline-flex !px-4 !py-2 !text-sm">Call Now</PhoneButton>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-dark-300 hover:text-brand-400 transition-colors p-2"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-dark-950/95 backdrop-blur-md border-t border-dark-800/50 px-4 py-4 space-y-3">
            {['About', 'Services', 'Process', 'Reviews', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-dark-300 hover:text-brand-400 transition-colors py-2 text-lg"
              >
                {item === 'Process' ? 'Our Process' : item}
              </a>
            ))}
            <PhoneButton size="sm" className="w-full justify-center mt-2">
              {COMPANY.phone}
            </PhoneButton>
          </div>
        )}
      </nav>

      {/* Hero */}
      <header className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 via-dark-950/80 to-dark-950" />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/10">
              <Stars rating={5} />
              <span className="text-dark-200 text-sm font-medium">{COMPANY.rating} on Google ({COMPANY.reviewCount}+ reviews)</span>
            </div>
          </div>
          <h1 className="animate-fade-in-up delay-100 font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
            Waco&apos;s #1 Rated<br />
            <span className="text-brand-400">Pest Control</span>
          </h1>
          <p className="animate-fade-in-up delay-200 text-dark-300 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
            {COMPANY.tagline}
          </p>
          <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row gap-4 justify-center">
            <PhoneButton>
              Free Inspection — {COMPANY.phone}
            </PhoneButton>
            <a
              href="#services"
              className="inline-flex items-center gap-3 border-2 border-white/20 hover:border-white/40 text-white font-semibold rounded-full px-8 py-4 text-lg transition-colors"
            >
              Our Services
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-dark-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </header>

      {/* Trust Bar */}
      <section className="py-6 bg-dark-900/80 border-y border-dark-800/40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-400">{COMPANY.reviewCount}+</p>
              <p className="text-dark-400 text-xs sm:text-sm">5-Star Reviews</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-400">15+</p>
              <p className="text-dark-400 text-xs sm:text-sm">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-400">100%</p>
              <p className="text-dark-400 text-xs sm:text-sm">Satisfaction Guarantee</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-400">Same Day</p>
              <p className="text-dark-400 text-xs sm:text-sm">Service Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">About iPest Solutions</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
                Waco&apos;s trusted pest control experts
              </h2>
              <div className="space-y-4 text-dark-300 leading-relaxed">
                <p>
                  iPest Solutions has been protecting homes and businesses across Waco and Central Texas for over 15 years. We combine cutting-edge pest control technology with old-fashioned customer service to deliver results you can count on.
                </p>
                <p>
                  Our licensed technicians are trained to handle everything from termite colonies to mosquito infestations, rodent invasions to ant problems. We don&apos;t just treat symptoms — we find the root cause and eliminate it for good.
                </p>
                <p>
                  With a 4.9-star rating on Google and over 439 reviews, our commitment to quality speaks for itself. Every service comes with our satisfaction guarantee — if pests come back, so do we, at no extra charge.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl shadow-2xl w-full aspect-[4/3] bg-gradient-to-br from-brand-800/30 via-brand-900/20 to-dark-900 flex items-center justify-center border border-brand-700/20">
                <div className="text-center px-8">
                  <svg className="w-20 h-20 mx-auto text-brand-500/40 mb-4" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                    <path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  <p className="text-brand-400/60 font-display text-xl font-bold">Licensed & Insured</p>
                  <p className="text-dark-500 text-sm mt-1">Texas Pest Control License</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-600 text-white rounded-xl px-6 py-4 shadow-xl">
                <p className="text-3xl font-bold">{COMPANY.rating}</p>
                <p className="text-sm opacity-90">Google Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 sm:py-28 bg-dark-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Our Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((item) => (
              <div
                key={item.title}
                className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6 hover:border-brand-600/40 transition-colors group"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-600/10 flex items-center justify-center text-brand-400 mb-5 group-hover:bg-brand-600/20 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <PhoneButton>Get a Free Quote — {COMPANY.phone}</PhoneButton>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">How It Works</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Our 4-Step Process</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="relative bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-brand-600 text-white text-xl font-bold flex items-center justify-center mx-auto mb-5">
                  {item.step}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 sm:py-28 bg-dark-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">What Our Customers Say</h2>
            <div className="flex items-center justify-center gap-3">
              <Stars rating={5} />
              <span className="text-dark-300">{COMPANY.rating} on Google — {COMPANY.reviewCount}+ reviews</span>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((review, i) => (
              <div key={i} className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6">
                <Stars rating={review.rating} />
                <p className="text-dark-300 text-sm leading-relaxed mt-4 mb-5">&ldquo;{review.text}&rdquo;</p>
                <p className="text-white font-semibold text-sm">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section id="contact" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">Serving Central Texas</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Service Area</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-dark-800/60 aspect-video">
              <iframe
                src={COMPANY.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '320px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="iPest Solutions service area"
              />
            </div>
            <div className="space-y-6">
              <div className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-lg">Contact Us</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-brand-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    <a href={`tel:${COMPANY.phoneRaw}`} className="text-dark-300 text-sm hover:text-brand-400 transition-colors font-medium">
                      {COMPANY.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-brand-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    <div>
                      <p className="text-dark-300 text-sm">{COMPANY.address}</p>
                      <a href={COMPANY.mapsLink} target="_blank" rel="noopener noreferrer" className="text-brand-400 text-sm hover:text-brand-300 transition-colors">
                        View on Google Maps
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-lg">Areas We Serve</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {['Waco', 'Hewitt', 'Woodway', 'Robinson', 'Bellmead', 'Lacy-Lakeview', 'McGregor', 'Lorena'].map((city) => (
                    <div key={city} className="flex items-center gap-2 text-dark-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                      {city}
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-lg">Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-2 border-b border-dark-800/40">
                    <span className="text-dark-300">Monday – Friday</span>
                    <span className="text-white font-medium">8 AM – 5 PM</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-dark-800/40">
                    <span className="text-dark-300">Saturday</span>
                    <span className="text-white font-medium">By Appointment</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-dark-300">Sunday</span>
                    <span className="text-white font-medium">Closed</span>
                  </div>
                  <p className="text-dark-500 text-xs pt-2">Emergency services available 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-brand-900 via-brand-800 to-dark-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to live pest-free?
          </h2>
          <p className="text-brand-100/80 text-lg mb-10 max-w-xl mx-auto">
            Get your free inspection today. Our experts will assess your property and provide a no-obligation treatment plan. Same-day service available.
          </p>
          <PhoneButton className="text-lg">
            Call Now — {COMPANY.phone}
          </PhoneButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-950 border-t border-dark-800/50 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="font-display text-xl font-bold text-brand-400 mb-1">{COMPANY.name}</p>
              <p className="text-dark-500 text-sm">Professional Pest Control — {COMPANY.address}</p>
            </div>
            <div className="flex items-center gap-4">
              <a href={`tel:${COMPANY.phoneRaw}`} className="text-dark-500 hover:text-brand-400 transition-colors" aria-label="Call us">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </a>
              <a href={COMPANY.mapsLink} target="_blank" rel="noopener noreferrer" className="text-dark-500 hover:text-brand-400 transition-colors" aria-label="Google Maps">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-dark-800/40 text-center">
            <p className="text-dark-600 text-xs">Developed by <span className="text-dark-500 font-medium">Trion Marketing</span></p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
