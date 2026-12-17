import { useEffect, useState } from 'react'
import './App.css'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  (import.meta.env.DEV
    ? ''
    : 'https://apitekera-c8atgfakc0ggb0fw.westus3-01.azurewebsites.net')
const SITE_ID = 'TEKERA-0000001'

interface SiteProduct {
  siteID: string
  price: number
  taxable: boolean
}

interface ProductTypeItem {
  prodTypeItemID: number
  name: string
  isActive: boolean
  siteProdTypeItems: SiteProduct[]
}

interface ProductType {
  prodTypeID: number
  prodTypeName: string
  isActive: boolean
  prodTypeItems: ProductTypeItem[]
}

interface Product {
  prodID: number
  prodName: string
  detail: string
  isActive: boolean
  prodTypes: ProductType[]
}

const productsBySite = new Map<string, Product[]>()

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Cakes', href: '#cakes' },
  { label: 'Specials', href: '#specials' },
  { label: 'Feedback', href: '#feedback' },
  { label: 'Visit Us', href: '#visit' },
]

const categories = [
  {
    title: 'Ice Cream',
    image: '/images/home/ice-cream.jpg',
    alt: 'Scoops of ice cream with a selection of flavors',
    href: '#menu',
    className: 'category-ice-cream',
  },
  {
    title: 'Tea',
    image: '/images/home/tea.jpg',
    alt: 'Colorful bubble tea drinks',
    href: '#menu',
    className: 'category-tea',
  },
  {
    title: 'Cakes',
    image: '/images/home/cakes.jpg',
    alt: 'Celebration cake decorated with frosting and sprinkles',
    href: '#cakes',
    className: 'category-cakes',
  },
  {
    title: 'Novelties',
    image: '/images/home/novelties.jpg',
    alt: 'Assorted novelty ice cream treats',
    href: '#menu',
    className: 'category-novelties',
  },
]

const specials = [
  {
    day: 'Tuesday',
    offer: 'All Tea Half Price',
    image: '/images/home/tuesday-tea.jpg',
    alt: 'Iced bubble tea',
    icon: <CalendarIcon />,
  },
  {
    day: 'Wednesday',
    offer: 'Sundae',
    detail: 'Buy One Get One FREE',
    image: '/images/home/wednesday-sundae.jpg',
    alt: 'Ice cream sundae with whipped cream and a cherry',
    icon: <CalendarIcon />,
  },
  {
    day: 'Daily',
    offer: 'Birthday Treat',
    detail: 'Free Ice Cream or Tea',
    note: '(with valid ID)',
    image: '/images/home/daily-birthday.jpg',
    alt: 'Birthday cupcake topped with frosting and sprinkles',
    icon: <GiftIcon />,
  },
]

function CartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M3 4h2l2.2 11h10.9l2.1-7.5H6" />
      <circle cx="9" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </svg>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13H4V6a1 1 0 0 1 1-1Z" />
      <path d="M8 13h2v2H8zm6 0h2v2h-2z" />
    </svg>
  )
}

function GiftIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M3 10h18v11H3zM2 7h20v3H2zM12 7v14" />
      <path d="M12 7H8.5a2.5 2.5 0 1 1 2.3-3.5L12 7Zm0 0h3.5a2.5 2.5 0 1 0-2.3-3.5L12 7Z" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M6.5 3.5 9 3l2 5-2.2 2a15 15 0 0 0 5.2 5.2l2-2.2 5 2-.5 2.5a3 3 0 0 1-3.3 2.4A17.5 17.5 0 0 1 4.1 6.8 3 3 0 0 1 6.5 3.5Z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      <path d="M13.5 20v-7h2.4l.4-2.8h-2.8V8.4c0-.8.3-1.4 1.4-1.4h1.5V4.5c-.7-.1-1.5-.2-2.3-.2-2.3 0-3.9 1.4-3.9 4v1.9H8V13h2.2v7h3.3Z" fill="#85001c" stroke="none" />
    </svg>
  )
}

function Header({ activeHash }: { activeHash: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Swirl & Tea home">
          <img src="/images/logo.png" alt="Swirl & Tea — Ice Cream, Tea, Cakes & Novelties" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>

        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              className={
                (item.href === '#home' && (!activeHash || activeHash === '#home'))
                  || activeHash === item.href
                  ? 'nav-link is-active'
                  : 'nav-link'
              }
              href={item.href}
              aria-current={
                ((item.href === '#home' && (!activeHash || activeHash === '#home'))
                  || activeHash === item.href)
                  ? 'page'
                  : undefined
              }
              key={item.label}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="order-button header-order" href="#ordering">
          <CartIcon />
          <span>Order Online</span>
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-banner" id="home" aria-labelledby="hero-title">
      <img
        className="hero-products"
        src="/images/home/hero-treats.jpg"
        alt="Soft-serve ice cream, bubble tea, green tea, and traditional hot tea"
        fetchPriority="high"
      />
      <div className="hero-copy">
        <h1 id="hero-title">Ice Cream, Tea, Cakes &amp; Novelties</h1>
        <span className="hero-underline" aria-hidden="true" />
        <div className="hero-location">
          <PinIcon />
          <p>Your Local Treat Shop in Ridgefield, CT</p>
        </div>
        <p className="hero-description">
          A cozy, welcoming place for friends,
          <br />
          families, and tea lovers of all ages.
        </p>
        <a className="order-button pickup-button" href="#ordering">
          <CartIcon />
          <span>Order Online for Pickup</span>
          <span aria-hidden="true" className="button-chevron">›</span>
        </a>
      </div>
    </section>
  )
}

function CategorySection() {
  return (
    <section className="category-section content-width" id="menu" aria-label="Product menu">
      <div className="category-grid">
        {categories.map((category) => (
          <a
            className={`category-card ${category.className}`}
            href={category.href}
            key={category.title}
          >
            <img src={category.image} alt={category.alt} loading="lazy" />
            <span className="category-label">
              {category.title}
              <span aria-hidden="true">›</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

function StoreInterior() {
  return (
    <section className="store-scene" aria-label="Inside Swirl & Tea">
      <img
        src="/images/home/store-interior.jpg"
        alt="Friends and families enjoying tea and ice cream in Swirl & Tea's welcoming shop."
        loading="lazy"
      />
    </section>
  )
}

function SectionHeading({ children }: { children: string }) {
  return (
    <div className="section-heading">
      <span aria-hidden="true" />
      <h2>{children}</h2>
      <span aria-hidden="true" />
    </div>
  )
}

function SpecialsSection() {
  return (
    <section className="specials-section content-width" id="specials">
      <SectionHeading>Weekly Specials</SectionHeading>
      <div className="specials-grid">
        {specials.map((special) => (
          <article className="special-card" key={special.day}>
            <img className="special-image" src={special.image} alt={special.alt} loading="lazy" />
            <div className="special-day">
              {special.icon}
              <h3>{special.day}</h3>
            </div>
            <div className="special-copy">
              <p>{special.offer}</p>
              {special.detail && <p className="special-detail">{special.detail}</p>}
              {special.note && <p className="special-note">{special.note}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function ComingSoonSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: string
}) {
  return (
    <section className="coming-soon-card" id={id}>
      <h2>{title}</h2>
      <p>{children}</p>
      <span>Coming soon</span>
    </section>
  )
}

function InformationSections() {
  return (
    <div className="more-information content-width">
      <ComingSoonSection id="cakes" title="Cake Gallery">
        Our cake gallery is not available yet. Please check back soon.
      </ComingSoonSection>
      <ComingSoonSection id="feedback" title="Customer Feedback">
        Customer feedback is not available on this site yet.
      </ComingSoonSection>
      <ComingSoonSection id="ordering" title="Online Pickup Ordering">
        Online ordering is not available yet. No orders or payments are processed here.
      </ComingSoonSection>
    </div>
  )
}

function VisitSection() {
  return (
    <footer className="contact-footer" id="visit">
      <div className="contact-inner">
        <a
          className="contact-item address-item"
          href="https://www.google.com/maps/dir/?api=1&destination=113+Danbury+Road%2C+Unit+01%2C+Ridgefield%2C+CT+06877"
          target="_blank"
          rel="noopener noreferrer"
        >
          <PinIcon />
          <span>
            113 Danbury Road, Unit 01
            <br />
            Ridgefield, CT 06877
          </span>
        </a>
        <a className="contact-item phone-item" href="tel:+12034387424">
          <PhoneIcon />
          <span>203-438-7424</span>
        </a>
        <div className="contact-item hours-item">
          <ClockIcon />
          <span>
            Sun – Thu: 11:00 AM – 9:30 PM
            <br />
            Fri – Sat: 11:00 AM – 10:00 PM
          </span>
        </div>
        <div className="social-icons" aria-hidden="true">
          <FacebookIcon />
          <InstagramIcon />
        </div>
      </div>
    </footer>
  )
}

function ProductDetails({ product }: { product: Product }) {
  const activeTypes = product.prodTypes.filter((type) => type.isActive)

  return (
    <>
      <h2>{product.prodName}</h2>
      {product.detail && <p className="menu-detail">{product.detail}</p>}
      {activeTypes.length === 0 ? (
        <p className="menu-empty">Menu items are not available for this category yet.</p>
      ) : (
        <div className="menu-type-list">
          {activeTypes.map((type) => {
            const items = type.prodTypeItems.filter((item) => item.isActive)

            return (
              <section className="menu-type" key={type.prodTypeID}>
                <h3>{type.prodTypeName}</h3>
                {items.length > 0 ? (
                  <ul>
                    {items.map((item) => {
                      const siteItem = item.siteProdTypeItems.find(
                        (entry) => entry.siteID === SITE_ID,
                      )

                      return (
                        <li key={item.prodTypeItemID}>
                          <span>{item.name}</span>
                          {siteItem && (
                            <span className="menu-price">
                              {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: 'USD',
                              }).format(siteItem.price)}
                            </span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="menu-empty">Items are not available yet.</p>
                )}
              </section>
            )
          })}
        </div>
      )}
    </>
  )
}

function MenuPage({
  products,
  loading,
  error,
}: {
  products: Product[]
  loading: boolean
  error: string
}) {
  const activeProducts = products.filter((product) => product.isActive)
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)
  const selectedProduct =
    activeProducts.find((product) => product.prodID === selectedProductId) ??
    activeProducts[0]

  return (
    <main className="menu-page">
      <div className="menu-content">
        <h1>Menu</h1>
        {loading && <p role="status">Loading menu…</p>}
        {error && <p className="menu-error" role="alert">{error}</p>}
        {!loading && !error && activeProducts.length === 0 && (
          <p className="menu-empty">Menu items are not available yet.</p>
        )}
        {selectedProduct && (
          <>
            <div className="menu-tabs" role="tablist" aria-label="Product categories">
              {activeProducts.map((product) => (
                <button
                  aria-controls={`product-panel-${product.prodID}`}
                  aria-selected={product.prodID === selectedProduct.prodID}
                  className={
                    product.prodID === selectedProduct.prodID
                      ? 'menu-tab is-selected'
                      : 'menu-tab'
                  }
                  id={`product-tab-${product.prodID}`}
                  key={product.prodID}
                  onClick={() => setSelectedProductId(product.prodID)}
                  role="tab"
                  type="button"
                >
                  {product.prodName}
                </button>
              ))}
            </div>
            <section
              aria-labelledby={`product-tab-${selectedProduct.prodID}`}
              className="menu-panel"
              id={`product-panel-${selectedProduct.prodID}`}
              role="tabpanel"
              tabIndex={0}
            >
              <ProductDetails product={selectedProduct} />
            </section>
          </>
        )}
      </div>
    </main>
  )
}

function OnlineOrderPage({
  products,
  loading,
  error,
}: {
  products: Product[]
  loading: boolean
  error: string
}) {
  const activeProducts = products.filter((product) => product.isActive)
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)
  const selectedProduct =
    activeProducts.find((product) => product.prodID === selectedProductId) ??
    activeProducts[0]
  const featuredProducts: Product[] = []

  return (
    <main className="online-order-page" id="ordering">
      <div className="online-order-content">
        <h1>Order Online</h1>
        {featuredProducts.length > 0 && (
          <section className="featured-products" aria-label="Featured items">
            {featuredProducts.map((product) => (
              <article key={product.prodID}>{product.prodName}</article>
            ))}
          </section>
        )}
        {loading && <p role="status">Loading menu…</p>}
        {error && <p className="menu-error" role="alert">{error}</p>}
        {!loading && !error && activeProducts.length === 0 && (
          <p className="menu-empty">Menu items are not available yet.</p>
        )}
        {activeProducts.length > 0 && (
          <nav className="order-category-sticky" aria-label="Product categories">
            <div className="order-categories">
              {activeProducts.map((product) => (
                <button
                  aria-pressed={product.prodID === selectedProduct?.prodID}
                  className={
                    product.prodID === selectedProduct?.prodID
                      ? 'order-category is-selected'
                      : 'order-category'
                  }
                  key={product.prodID}
                  onClick={() => setSelectedProductId(product.prodID)}
                  type="button"
                >
                  {product.prodName}
                </button>
              ))}
            </div>
          </nav>
        )}
        {selectedProduct && (
          <section className="menu-panel order-product-panel">
            <ProductDetails product={selectedProduct} />
          </section>
        )}
      </div>
    </main>
  )
}

function App() {
  const [activeHash, setActiveHash] = useState(window.location.hash)
  const [products, setProducts] = useState<Product[]>(
    () => productsBySite.get(SITE_ID) ?? [],
  )
  const [productsLoading, setProductsLoading] = useState(
    () => !productsBySite.has(SITE_ID),
  )
  const [productsError, setProductsError] = useState('')

  useEffect(() => {
    let active = true
    const cachedProducts = productsBySite.get(SITE_ID)

    if (cachedProducts) {
      return () => {
        active = false
      }
    }

    fetch(`${API_BASE_URL}/api/sites/${encodeURIComponent(SITE_ID)}/products`)
      .then(async (response) => {
        if (!response.ok) {
          const details = await response.text()
          throw new Error(details || `The menu request failed (${response.status}).`)
        }

        return (await response.json()) as Product[]
      })
      .then((loadedProducts) => {
        if (active) {
          productsBySite.set(SITE_ID, loadedProducts)
          setProducts(loadedProducts)
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setProductsError(
            error instanceof Error ? error.message : 'Could not load the menu.',
          )
        }
      })
      .finally(() => {
        if (active) setProductsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const handleHashChange = () => setActiveHash(window.location.hash)

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (!activeHash || activeHash === '#menu') {
      return
    }

    window.requestAnimationFrame(() => {
      document.querySelector(activeHash)?.scrollIntoView()
    })
  }, [activeHash])

  return (
    <div className="site-shell">
      <Header activeHash={activeHash} />
      {activeHash === '#menu' ? (
        <MenuPage
          products={products}
          loading={productsLoading}
          error={productsError}
        />
      ) : activeHash === '#ordering' ? (
        <OnlineOrderPage
          products={products}
          loading={productsLoading}
          error={productsError}
        />
      ) : (
        <main>
          <Hero />
          <StoreInterior />
          <CategorySection />
          <SpecialsSection />
        </main>
      )}
      <VisitSection />
      {activeHash !== '#menu' && activeHash !== '#ordering' && <InformationSections />}
    </div>
  )
}

export default App
