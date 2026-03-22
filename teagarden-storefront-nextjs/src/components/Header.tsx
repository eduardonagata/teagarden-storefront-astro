// components/Header.tsx
import * as React from 'react';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Box, Container, CssVarsProvider, IconButton, Sheet, Typography, Menu, MenuItem, MenuList, Button } from '@mui/joy';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
// Certifique-se de substituir a importação do Logo pelo caminho correto para seu logo em SVG

// teagarden
// Herbs & spices
const categories = [
    {
        title: 'Chás',
        subcategories: ['Verde', 'Preto', 'Herbal', 'Oolong', 'Branco'],
    },
    {
        title: 'Utensílios',
        subcategories: ['Chaleiras', 'Infusores', 'Xícaras', 'Potes'],
    },
    {
        title: 'Ervas e especiarias',
        subcategories: ['Ervas aromáticas e culinárias', 'Ervas medicinais', 'Pimentas', 'Para doces, chás e sobremesas']
    },
    {
        title: 'Receitas',
        subcategories: ['Doces', 'Salgados', 'Bebidas'],
    },
    {
        title: 'Blog',
        subcategories: ['Dicas', 'Histórias', 'Saúde'],
    },
    {
        title: 'Sobre nós',
        subcategories: ['Nossa História', 'Missão', 'Equipe'],
    },
];


const Header: React.FC = () => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [openSubmenu, setOpenSubmenu] = React.useState<string | null>(null);
    const handleMouseEnter = (category: string) => {
        setOpenSubmenu(category);
    };

    const handleMouseLeave = () => {
        setAnchorEl(null);
        setOpenSubmenu(null);
    };
    return (
        <>
            {/* O Container aqui limita a largura de todo o conteúdo do cabeçalho */}
            <Sheet
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: '#ffffffff',
                    // paddingY: 2,
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {/* Links das Redes Sociais */}
                    {/* Adicione aqui os ícones com links para suas redes sociais */}
                </Box>

                {/* Logo centralizado */}
                <Box sx={{ display: 'flex', alignItems: 'center', flex: '1' }}>
                {/* <Box> */}
                    <img src="/logo/Captura de tela de 2024-06-27 20-26-20.png" width={100} style={{ marginLeft: '80px'}} />
                </Box>
                {/* Substitua com o componente Logo importado */}

                <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    marginRight: '27px'
                }}>
                    {/* Ícone do Carrinho */}
                    <IconButton 
                        aria-label="Carrinho"
                        sx={{

                        }}    
                    >
                        <ShoppingCartIcon />
                    </IconButton>
                </Box>
            </Sheet>

            {/* Menu de categorias abaixo do cabeçalho */}
            <Sheet
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    backgroundColor: '#ffffffff'
                }}
            >
                <ul style={{ display: 'flex', listStyle: 'none', padding: 0, margin: 0 }}>
                    {categories.map((category) => (
                        <li
                            key={category.title}
                            style={{ margin: '0 30px', position: 'relative' }}
                            onMouseEnter={() => handleMouseEnter(category.title)}
                            onMouseLeave={handleMouseLeave}
                        >
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    padding: '14px 5px',
                                    color: '#2C1D37', // Cor padrão
                                    '&:hover': {
                                        color: '#718336', // Aplica a cor ao texto e ícone no hover do container
                                    },
                                    '& .MuiSvgIcon-root': {
                                        transition: 'transform 0.3s ease, color 0.3s ease',
                                        color: 'inherit', // Herda a cor do container
                                    },
                                }}
                            >
                                <Typography
                                    component="a"
                                    href="#"
                                    sx={{
                                        color: 'inherit', // Herda a cor do container
                                        fontSize: '.675em',
                                        fontWeight: '600',
                                        letterSpacing: '5.5px',
                                        whiteSpace: 'nowrap',
                                        textTransform: 'uppercase',
                                        fontFamily: 'Montserrat, sans-serif',
                                        textDecoration: 'none', // Removendo o sublinhado
                                    }}
                                >
                                    {category.title}
                                </Typography>
                                <ExpandMoreIcon
                                    sx={{
                                        marginLeft: '5px',
                                        transform: openSubmenu === category.title ? 'rotate(180deg)' : 'rotate(0deg)',
                                    }}
                                />
                            </Box>

                            
                            {openSubmenu === category.title && (
                                <ol style={{
                                    position: 'absolute',
                                    top: '100%',
                                    left: 0,
                                    borderBottom: '1px solid',
                                    borderLeft: '1px solid',
                                    borderRight: '1px solid',
                                    borderColor: '#E0E0E0', // Altera a cor da borda
                                    backgroundColor: '#ffffff',
                                    padding: '10px',
                                    margin: 0,
                                    listStyle: 'none',
                                    zIndex: 1000,
                                    width: '230px'
                                }}>
                                    {category.subcategories.map((subcategory) => (
                                        <li key={subcategory} style={{ margin: '5px 0' }}>
                                            <Typography component="a" href="#" 
                                                sx={{ 
                                                    color: '#6c4787', 
                                                    textDecoration: 'none',
                                                    fontFamily: 'Montserrat, sans-serif',
                                                    fontWeight: 400,
                                                    fontSize: '14px',
                                                    // fontSize: '1rem',
                                                    // fontSize: '.675em',
                                                    
                                                    '&:hover': {
                                                        color: '#2C1D37',
                                                        fontWeight: '450',
                                                    },
                                                    fontStyle: 'normal',
                                                    lineHeight: 1.6,
                                                    WebkitTextSizeAdjust: '100%',
                                                    WebkitFontSmoothing: 'antialiased'
                                                }}>
                                                {subcategory}
                                            </Typography>
                                        </li>
                                    ))}
                                </ol>
                            )}
                        </li>
                    ))}
                </ul>
            </Sheet>
        </>
    );
};

export default Header;
