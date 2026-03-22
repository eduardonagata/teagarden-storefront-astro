import * as React from 'react';
import { Box, Button } from '@mui/joy';
import ContentSection from '@/components/ContentSection';
import ProductCard from '@/components/ProductCard';
import CenteredContent from '@/components/CenteredBox';
// https://www.meimeitea.com/collections/tea-classes-and-tastings-tea-education-workshops-seminar-va

// Tea Garden
// Tea, herbs & spices
// https://teagarden.com.br
// Eduardo H. Nagata
// ehnagata@teagarden.com.br
// ehnagata@terraerp.com.br
const Home: React.FC = () => {
    return (
        <Box sx={{
            display: 'flex',
            flexWrap: 'wrap', // Assegura que os cards se ajustarão ao redimensionar
            gap: '16px', // Espaçamento entre os cards e também entre as linhas
            justifyContent: 'center', // Centraliza os cards quando não preenchem toda a linha
            // padding: '16px', // Espaçamento interno do container
            // Outros estilos permanecem os mesmos
        }}>
            <CenteredContent />
            <ContentSection />
            <ProductCard
                title="Artisan Jian Shui Purple Clay Rubbings Relief with Thread Teapot"
                price={220.00}
                description="Jian Shui Purple Clay Pottery is one of the four famous classes of Chinese pottery. Jian Shui clay is extracted from..."
                imageUrl="/path-to-your-image.jpg" // Substitua pelo caminho correto da imagem
            />
            <ProductCard
                title="Artisan Jian Shui Purple Clay Rubbings Relief with Thread Teapot"
                price={220.00}
                description="Jian Shui Purple Clay Pottery is one of the four famous classes of Chinese pottery. Jian Shui clay is extracted from..."
                imageUrl="/path-to-your-image.jpg" // Substitua pelo caminho correto da imagem
            />
            <ProductCard
                title="Artisan Jian Shui Purple Clay Rubbings Relief with Thread Teapot"
                price={220.00}
                description="Jian Shui Purple Clay Pottery is one of the four famous classes of Chinese pottery. Jian Shui clay is extracted from..."
                imageUrl="/path-to-your-image.jpg" // Substitua pelo caminho correto da imagem
            />
            <ProductCard
                title="Artisan Jian Shui Purple Clay Rubbings Relief with Thread Teapot"
                price={220.00}
                description="Jian Shui Purple Clay Pottery is one of the four famous classes of Chinese pottery. Jian Shui clay is extracted from..."
                imageUrl="/path-to-your-image.jpg" // Substitua pelo caminho correto da imagem
            />
            <ProductCard
                title="Artisan Jian Shui Purple Clay Rubbings Relief with Thread Teapot"
                price={220.00}
                description="Jian Shui Purple Clay Pottery is one of the four famous classes of Chinese pottery. Jian Shui clay is extracted from..."
                imageUrl="/path-to-your-image.jpg" // Substitua pelo caminho correto da imagem
            />
            <ProductCard
                title="Artisan Jian Shui Purple Clay Rubbings Relief with Thread Teapot"
                price={220.00}
                description="Jian Shui Purple Clay Pottery is one of the four famous classes of Chinese pottery. Jian Shui clay is extracted from..."
                imageUrl="/path-to-your-image.jpg" // Substitua pelo caminho correto da imagem
            />
            <Button variant="solid">Veja nossos chás</Button>
        </Box>
    );
}

export default Home;