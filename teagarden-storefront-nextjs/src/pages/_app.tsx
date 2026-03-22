// pages/_app.tsx
import * as React from 'react';
import { AppProps } from 'next/app';
import { CssVarsProvider, Container, Sheet, Box } from '@mui/joy';
import Header from '../components/Header';
import '../styles/globals.css';
import { Footer } from '@/components/Footer';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <CssVarsProvider>
      <Sheet sx={{
        // margin: '0px auto', // Margens automáticas para centralizar o container
        marginTop: '0px',
        marginLeft: 'auto',
        marginRight: 'auto',
        marginBottom: '20px',
        maxWidth: '1400px', // Largura máxima para o conteúdo central
        padding: '30px 0px 0px',
        borderLeft: '1px solid #e0e0e0', // Borda esquerda
        borderRight: '1px solid #e0e0e0', // Borda direita
        borderBottom: '1px solid #e0e0e0',
        borderBottomLeftRadius: '4px',
        borderBottomRightRadius: '4px',
        // minHeight: 'calc(100vh - 20px)', // Altura mínima para ocupar a altura da janela menos 20px
        flexDirection: 'column',
        backgroundColor: 'white', // Cor de fundo para o Sheet
      }}>
        <Header />
        <Box
            sx={{
                margin: '0px 110px',
                padding: '0px 30px',
            }}>
            <Component {...pageProps} />    
        </Box>
        <Footer />
      </Sheet>
    </CssVarsProvider>
  );
}

export default MyApp;
