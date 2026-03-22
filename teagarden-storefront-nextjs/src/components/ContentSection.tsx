import * as React from 'react';
import { Sheet, Typography } from '@mui/joy';

const ContentSection: React.FC = () => {
  return (
    <Sheet
      sx={{
        padding: '2rem',
        backgroundColor: '#ffffff', // Correção do código hexadecimal para branco
        // Define estilos comuns aqui para que sejam herdados
      }}
    >
      <Typography
        sx={{
          fontFamily: "'Montserrat', sans-serif", // Garantindo aplicação da fonte
          fontSize: '2rem', // Tamanho maior para o título
          fontStyle: 'normal', // Estilo da fonte padrão
          lineHeight: 1.6, // Altura da linha padrão
          marginBottom: '1rem', // Espaço abaixo do título
          color: '#100915',
        }}>
        Título da Seção
      </Typography>
      <Typography
        sx={{
          fontFamily: "'Montserrat', sans-serif", // Aplicação da fonte
          fontWeight: 400, // Peso da fonte para o texto normal
          fontSize: '1rem', // Tamanho da fonte padrão para o texto normal
          fontStyle: 'normal', // Estilo da fonte padrão
          lineHeight: 1.6, // Altura da linha padrão,
          color: '#301a41'
        }}>
        Na seção de chás pretos da sua loja virtual, os amantes da bebida quente encontrarão uma seleção requintada que promete uma experiência sensorial única. Originários de diversas regiões produtoras, nossos chás pretos são cuidadosamente selecionados para garantir qualidade e sabor incomparáveis. Desde os robustos e encorpados chás de Assam até os delicados e aromáticos Darjeelings, cada variedade oferece uma viagem pelo mundo das nuances de sabor e aroma. Os chás pretos são conhecidos por sua riqueza e complexidade, com notas que vão desde o malte até o floral, proporcionando uma infusão reconfortante e revigorante a qualquer hora do dia. Explore nossa coleção e descubra o chá preto perfeito para desfrutar em momentos de relaxamento ou para acompanhar suas refeições favoritas.
      </Typography>
      {/* Você pode adicionar mais componentes ou conteúdo aqui conforme necessário */}
    </Sheet>
  );
};

export default ContentSection;
