export default function Products() {
  const products = [
    {
      name: "iPhone 16 Pro",
      price: "$999",
      image: "📱",
    },
    {
      name: "MacBook Pro",
      price: "$1999",
      image: "💻",
    },
    {
      name: "Apple Watch",
      price: "$399",
      image: "⌚",
    },
    {
      name: "AirPods Pro",
      price: "$249",
      image: "🎧",
    },
  ];

  return (
    <section className="py-20 bg-black text-white">
      <h2 className="text-4xl font-bold text-center mb-12">
        المنتجات المميزة
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-8">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-2xl p-6 hover:scale-105 transition"
          >
            <div className="text-7xl text-center mb-4">
              {product.image}
            </div>

            <h3 className="text-xl font-bold text-center">
              {product.name}
            </h3>

            <div className="flex justify-between items-center mt-3 text-sm text-gray-400">
  <span>⭐ {product.rating.rate}</span>
  <span>{product.rating.count} مراجعة</span>
</div>

            <div className="mt-3">
  <span className="text-2xl text-orange-500 font-bold">
    ${product.price}
  </span>

  <span className="text-gray-500 line-through ml-3">
    ${(product.price * 1.25).toFixed(2)}
  </span>
</div>

            <button className="mt-6 w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-xl">
              أضف إلى السلة
            <button className="w-full mt-5 bg-orange-500 hover:bg-orange-600 py-3 rounded-xl font-bold transition duration-300">
  🛒 أضف إلى السلة
</button>
          </div>
        ))}
      </div>
    </section>
  );
}