import { useState } from 'react';

interface ProductCardProps {
  title: string;
  price: number;
  description: string;
  imageUrl: string;
  href: string;
}

export default function ProductCard({ title, price, description, imageUrl, href }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      style={{
        ...cardStyles.wrapper,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          ...cardStyles.card,
          boxShadow: hovered
            ? '0 4px 20px rgba(48, 26, 65, 0.1), 0 1px 3px rgba(48, 26, 65, 0.07)'
            : '0 1px 3px rgba(128, 128, 128, 0.1), 0 1px 2px rgba(128, 128, 128, 0.15)',
        }}
      >
        <div style={cardStyles.inner}>
          <div style={cardStyles.textArea}>
            <h3 style={cardStyles.title}>{title}</h3>
            <p style={cardStyles.price}>A partir de R$ {price.toFixed(2).replace('.', ',')}</p>
          </div>
          <div style={cardStyles.imageArea}>
            <img src={imageUrl} alt={title} style={cardStyles.image} />
          </div>
        </div>
        <p style={cardStyles.description}>{description}</p>
      </div>
    </a>
  );
}

const cardStyles: Record<string, React.CSSProperties> = {
  wrapper: {
    width: 'calc(50% - 8px)',
    textDecoration: 'none',
    color: 'inherit',
    display: 'block',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '2px',
    padding: '10px',
    border: '1px solid #ffffff',
    transition: 'box-shadow 0.3s ease',
  },
  inner: {
    display: 'flex',
    gap: '16px',
    padding: 0,
  },
  textArea: {
    flex: '1 1 auto',
    textAlign: 'left' as const,
    padding: '23px',
  },
  title: {
    color: '#100915',
    fontSize: '1.4rem',
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 600,
    marginBottom: '0.5rem',
    margin: '0 0 0.5rem',
    lineHeight: 1.3,
  },
  price: {
    color: '#502c6c',
    fontSize: '0.875rem',
    fontWeight: 550,
    margin: 0,
    fontFamily: "'Montserrat', sans-serif",
  },
  imageArea: {
    flex: '0 0 auto',
    maxWidth: '250px',
  },
  image: {
    width: '280px',
    height: '120px',
    objectFit: 'cover' as const,
  },
  description: {
    padding: '0 10px',
    color: '#301a41',
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 400,
    fontSize: '0.875rem',
    margin: '8px 0 0',
    lineHeight: 1.6,
  },
};
