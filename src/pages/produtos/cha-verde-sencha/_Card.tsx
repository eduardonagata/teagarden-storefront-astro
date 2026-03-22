import ProductCard from '../../../components/ProductCard';

export default function ChaVerdeSenchaCard() {
  return (
    <ProductCard
      title="Chá Verde Sencha Japonês"
      price={42.90}
      description="Sencha de primeira colheita com notas vegetais delicadas e um leve dulçor natural. Cultivado nas montanhas de Shizuoka, Japão."
      imageUrl="/images/tea-garden-001.webp"
      href="/produtos/cha-verde-sencha/detalhes"
    />
  );
}
