// components/CenteredBox.tsx
import { Box, Sheet } from '@mui/joy';
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <>
            <Box
                sx={{
                    padding: '60px 0px 0px',
                    font: '14px Montserrat, sans-serif',
                    background: '#f7f8fa',
                    fontWeight: 400,
                    fontStyle: 'normal',
                    color: '#6c4787',
                    lineHeight: 1.6,
                }}>
                <Box
                    sx={{
                        margin: '0px 110px',
                        padding: '0px 30px',
                        height: '350px',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        
                    }}>
                    <Box
                        sx={{
                            flex: '1 1 30%', // Cada Box ocupa 30% do espaço disponível, ajustável conforme necessário
                            paddingLeft: '30px',
                            boxSizing: 'border-box',
                        }}>
                        {/* Conteúdo do primeiro container */}
                        <ul
                            style={{
                                margin: '80px 0px 15px',
                                padding: 0,
                                listStyleType: 'none',
                                textAlign: 'right',
                            }}>
                            <li>Item 1</li>
                            <li>Item 2</li>
                            <li>Item 3</li>
                        </ul>
                    </Box>
                    <Box
                        sx={{
                            flex: '1 1 30%',
                            paddingLeft: '30px',
                            boxSizing: 'border-box',
                        }}>
                        {/* Conteúdo do segundo container */}
                        <ul
                            style={{
                                margin: '80px 0px 15px',
                                padding: 0,
                                listStyleType: 'none',
                                textAlign: 'right',
                            }}>
                            <li>Sobre nós</li>
                            <li>Perguntas Frequentes</li>
                            <li>Reviews</li>
                            <li>Política de troca</li>
                            <li>Conta</li>
                            <li>Contato</li>
                            <li>Política de privacidade</li>
                        </ul>
                    </Box>
                    <Box
                        sx={{
                            flex: '1 1 30%',
                            paddingLeft: '30px',
                            boxSizing: 'border-box',
                        }}>
                        {/* Conteúdo do terceiro container */}
                        <ul
                            style={{
                                margin: '80px 0px 15px',
                                padding: 0,
                                listStyleType: 'none',
                                textAlign: 'right',
                            }}>
                            <li>Branco</li>
                            <li>Preto</li>
                            <li>Verde</li>
                            <li>Oolong</li>
                            <li>Pu-erh</li>
                            <li>Amarelo</li>
                            <li>Clássicos</li>
                            <li>Utensílios</li>
                            <li>Blog</li>
                        </ul>
                    </Box>
                </Box>
            </Box>
        </>
    );
}

