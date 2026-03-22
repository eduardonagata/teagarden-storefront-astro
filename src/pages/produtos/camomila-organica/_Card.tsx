import ProductCard from '../../../components/ProductCard';

export default function CamomilaOrganicaCard() {
  return (
    <ProductCard
      title="Camomila Orgânica"
      price={29.90}
      description="Flores de camomila orgânica inteiras, selecionadas para um chá suave e aromático. Ideal para relaxamento e momentos de tranquilidade."
      imageUrl="/images/tea-garden-001.webp"
      href="/produtos/camomila-organica/detalhes"
    />
  );
}
