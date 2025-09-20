import ChromaGrid from './Products'

const ProductsSection = () => {
  const items = [
    {
      image: "https://picsum.photos/id/1018/400/400",
      borderColor: "#3B82F6"
    },
    {
      image: "https://picsum.photos/id/1025/400/400",
      borderColor: "#10B981"
    },
    {
      image: "https://picsum.photos/id/1035/400/400",
            borderColor: "#F59E0B"
    }
  ];

  return (
    <section className="w-full py-20 bg-white">
      <div className="container mx-auto px-4">
        <div style={{ height: '400px', position: 'relative' }}>
          <ChromaGrid 
            items={items}
            radius={300}
            damping={0.45}
            fadeOut={0.6}
            ease="power3.out"
          />
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;