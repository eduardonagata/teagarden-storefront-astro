import { useState, useRef, useEffect } from 'react';

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  );
}

function ChevronDown({ rotated }: { rotated: boolean }) {
  return (
    <svg
      width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ marginLeft: 5, transition: 'transform 0.3s ease', transform: rotated ? 'rotate(180deg)' : 'rotate(0deg)' }}
    >
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  );
}

const categories = [
  {
    title: 'Chás',
    href: '/chas',
    subcategories: [
      { name: 'Verde', href: '/chas/verde' },
      { name: 'Preto', href: '/chas/preto' },
      { name: 'Herbal', href: '/chas/herbal' },
      { name: 'Oolong', href: '/chas/oolong' },
      { name: 'Branco', href: '/chas/branco' },
    ],
  },
  {
    title: 'Ervas e especiarias',
    href: '/ervas-e-especiarias',
    subcategories: [
      { name: 'Ervas aromáticas e culinárias', href: '/ervas-e-especiarias#aromaticas' },
      { name: 'Ervas medicinais', href: '/ervas-e-especiarias#medicinais' },
      { name: 'Pimentas', href: '/ervas-e-especiarias#pimentas' },
      { name: 'Para doces, chás e sobremesas', href: '/ervas-e-especiarias#doces' },
    ],
  },
  {
    title: 'Receitas',
    href: '/receitas',
    subcategories: [
      { name: 'Doces', href: '/receitas#doces' },
      { name: 'Salgados', href: '/receitas#salgados' },
      { name: 'Bebidas', href: '/receitas#bebidas' },
    ],
  },
  {
    title: 'Blog',
    href: '/blog',
    subcategories: [
      { name: 'Dicas', href: '/blog#dicas' },
      { name: 'Histórias', href: '/blog#historias' },
      { name: 'Saúde', href: '/blog#saude' },
    ],
  },
  {
    title: 'Sobre nós',
    href: '/sobre-nos',
    subcategories: [
      { name: 'Nossa História', href: '/sobre-nos#historia' },
      { name: 'Missão', href: '/sobre-nos#missao' },
      { name: 'Equipe', href: '/sobre-nos#equipe' },
    ],
  },
];

export default function Header() {
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenSubmenu(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <header ref={navRef}>
      {/* Top bar: logo + cart */}
      <div style={styles.topBar}>
        <a href="/" style={styles.logoLink}>
          <img
            src="/logo/Captura de tela de 2024-06-27 20-26-20.png"
            alt="Tea Garden"
            style={styles.logo}
          />
        </a>
        <button
          style={styles.mobileToggle}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          <span style={styles.hamburger} />
          <span style={styles.hamburger} />
          <span style={styles.hamburger} />
        </button>
        <a href="#" style={styles.cartButton} aria-label="Carrinho">
          <CartIcon />
        </a>
      </div>

      {/* Navigation */}
      <nav
        style={{
          ...styles.nav,
          ...(mobileMenuOpen ? styles.navOpen : {}),
        }}
      >
        <ul style={styles.menuList}>
          {categories.map((cat) => (
            <li
              key={cat.title}
              style={styles.menuItem}
              onMouseEnter={() => setOpenSubmenu(cat.title)}
              onMouseLeave={() => setOpenSubmenu(null)}
            >
              <a href={cat.href} style={styles.menuLink}>
                <span className="nav-link-text">{cat.title}</span>
                <ChevronDown rotated={openSubmenu === cat.title} />
              </a>

              {openSubmenu === cat.title && (
                <ol style={styles.submenu}>
                  {cat.subcategories.map((sub) => (
                    <li key={sub.name} style={styles.submenuItem}>
                      <a href={sub.href} className="submenu-link">
                        {sub.name}
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <style>{`
        .nav-link-text {
          color: #2C1D37;
          font-size: .675em;
          font-weight: 600;
          letter-spacing: 5.5px;
          white-space: nowrap;
          text-transform: uppercase;
          font-family: 'Montserrat', sans-serif;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .nav-link-text:hover,
        li:hover .nav-link-text {
          color: #718336;
        }
        .submenu-link {
          color: #6c4787;
          text-decoration: none;
          font-family: 'Montserrat', sans-serif;
          font-weight: 400;
          font-size: 14px;
          line-height: 1.6;
          transition: color 0.3s ease;
        }
        .submenu-link:hover {
          color: #2C1D37;
          font-weight: 450;
        }
        @media (max-width: 768px) {
          .nav-link-text {
            font-size: 0.8em;
            letter-spacing: 2px;
          }
        }
      `}</style>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: '8px 20px',
  },
  logoLink: {
    display: 'flex',
    alignItems: 'center',
    flex: 1,
    marginLeft: '60px',
  },
  logo: {
    width: 100,
  },
  cartButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
    color: '#2C1D37',
    marginRight: '27px',
    display: 'flex',
    alignItems: 'center',
  },
  mobileToggle: {
    display: 'none',
    flexDirection: 'column' as const,
    gap: '4px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
  },
  hamburger: {
    display: 'block',
    width: '22px',
    height: '2px',
    backgroundColor: '#2C1D37',
  },
  nav: {
    display: 'flex',
    justifyContent: 'center',
    borderBottom: '1px solid #e0e0e0',
    backgroundColor: '#ffffff',
  },
  navOpen: {},
  menuList: {
    display: 'flex',
    listStyle: 'none',
    padding: 0,
    margin: 0,
    flexWrap: 'wrap' as const,
    justifyContent: 'center',
  },
  menuItem: {
    margin: '0 30px',
    position: 'relative' as const,
  },
  menuLink: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '14px 5px',
    textDecoration: 'none',
  },
  chevron: {
    marginLeft: '5px',
    fontSize: 16,
    color: '#2C1D37',
    transition: 'transform 0.3s ease',
  },
  submenu: {
    position: 'absolute' as const,
    top: '100%',
    left: 0,
    borderBottom: '1px solid #E0E0E0',
    borderLeft: '1px solid #E0E0E0',
    borderRight: '1px solid #E0E0E0',
    backgroundColor: '#ffffff',
    padding: '10px',
    margin: 0,
    listStyle: 'none',
    zIndex: 1000,
    width: '230px',
  },
  submenuItem: {
    margin: '5px 0',
  },
};
