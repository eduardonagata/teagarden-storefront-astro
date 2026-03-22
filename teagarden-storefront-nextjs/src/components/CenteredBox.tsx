// components/CenteredBox.tsx
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button, Input } from '@mui/joy';
import CloseIcon from '@mui/icons-material/Close';

const CenteredContent: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);
    const boxRef = useRef<HTMLDivElement>(null);

    const handleClose = () => {
        setIsVisible(false);
    };

    const handleClickOutside = (event: MouseEvent) => {
        if (boxRef.current && !boxRef.current.contains(event.target as Node)) {
            setIsVisible(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <>
            <Box
                onClick={handleClose}
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    zIndex: 999,
                }}
            />
            <Box
                ref={boxRef}
                sx={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '570px',
                    height: '460px',
                    padding: 4,
                    backgroundColor: 'transparent',
                    boxShadow: '0px 3px 5px -1px rgba(0,0,0,0.2), 0px 6px 10px 0px rgba(0,0,0,0.14), 0px 1px 18px 0px rgba(0,0,0,0.12)',
                    borderRadius: '4px',
                    border: '2px solid rgb(0, 0, 0)',
                    textAlign: 'center',
                    zIndex: 1000,
                    backgroundImage: 'url("/bg-images/istockphoto-1550071750-1024x1024.jpg")', // Substitua pelo caminho da sua imagem
                    backgroundSize: '150%', // Ajuste o valor para aumentar o zoom
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '50% center',
                    //   backgroundPosition: 'center',
                    color: '#FFF8DC', // Usando um tom claro de amarelo
                }}
            >
                <Button
                    onClick={handleClose}
                    sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        backgroundColor: 'transparent', // Remover a cor de fundo azul
                        color: 'transparent', // Remover a cor padrão do texto do botão
                        '&:hover': {
                            backgroundColor: 'transparent', // Manter transparente ao passar o mouse
                        },
                    }}
                >
                    <CloseIcon sx={{ color: 'black' }} /> {/* Definir a cor do ícone como preto */}
                </Button>
                <Box sx={{ padding: 2, marginTop: '0px' }}>
                    <Typography
                        level="h4"
                        gutterBottom
                        sx={{
                            fontFamily: 'Lato',
                            color: '#080808',
                            fontSize: '26px',
                            fontWeight: 700,

                        }}>
                        Get 10% off your first tea order!
                    </Typography>
                    <Typography
                        gutterBottom
                        sx={{
                            fontFamily: 'Open Sans',
                            color: '#0c0b0b',
                            fontSize: '16px',
                            fontWeight: 700,

                        }}>
                        Simply sign up for our news and exclusive offers
                    </Typography>
                    <Input placeholder="Email" sx={{ margin: '20px 0', width: '80%', backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '4px' }} />
                    <Button
                        variant="solid"
                        sx={{
                            backgroundColor: "#09450a",
                        }}>
                        Claim Now!
                    </Button>
                </Box>
            </Box>
        </>
    );
};

export default CenteredContent;
