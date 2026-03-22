// components/ProductCard.tsx
import * as React from 'react';
import { Card, Typography, Box } from '@mui/joy';
import Image from 'next/image';
import NextLink from 'next/link';

interface ProductCardProps {
  title: string;
  price: number;
  description: string;
  imageUrl: string;
//   href: string; // Adicione a propriedade href que será usada para navegação
}

const ProductCard: React.FC<ProductCardProps> = ({
  title,
  price,
  description,
  imageUrl,
//   href
}) => {
  return (
    <Box sx={{ width: 'calc(50% - 16px)', marginBottom: '16px', '&:nth-of-type(odd)': { marginRight: '16px' } }}>
      <NextLink href="#" passHref style={{ textDecoration: 'none' }}>
        {/* <a style={{ textDecoration: 'none', color: 'inherit' }}> Remova todos os estilos de bloco ou largura que possam interferir */}
          <Card variant="outlined" sx={{
            backgroundColor: '#ffffffff',
            borderRadius: '2px',
            padding: '10px',
            borderColor: '#ffffffff',
            boxShadow: '0 1px 3px rgba(128, 128, 128, 0.1), 0 1px 2px rgba(128, 128, 128, 0.15)',
            boxSizing: 'border-box',
            // Não defina width aqui, pois ele é controlado pelo Box pai
            '&:hover': {
              boxShadow: '0 4px 20px rgba(48, 26, 65, 0.1), 0 1px 3px rgba(48, 26, 65, 0.07);',
            }
            // Outros estilos permanecem os mesmos
          }}>
            {/* Flex container para título, preço e imagem */}
            <Box sx={{ display: 'flex', flexDirection: ['column', 'row'], gap: 2, padding: 0 }}>
              <Box sx={{ flex: '1 1 auto', textAlign: 'left', padding: '23px', alignSelf: 'left' }}>
                <Typography
                  level="h2"
                  component="h2"
                  sx={{
                    color: '#100915ff',
                    fontSize: '1.4rem',
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    marginBottom: '0.5rem'
                  }}>
                  {title}
                </Typography>
                <Typography sx={{ color: '#502c6c', fontSize: '0.875rem', fontWeight: 550 }}>
                  From ${price.toFixed(2)}
                </Typography>
              </Box>

              <Box sx={{ flex: '1 1 auto', maxWidth: '250px' }}>
                <Image
                  src="/tea-garden-001.webp"
                  alt={title}
                  width={280} // 350
                  height={120} // 150
                  objectFit="cover"
                  layout="intrinsic"
                />
              </Box>
            </Box>
            <Typography
              sx={{
                padding: 0,
                color: '#301a41',
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '0.875rem'
              }}>
              {description}
            </Typography>
          </Card>
      </NextLink>
    </Box>
  );
};

export default ProductCard;
