type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <div className="bg-zinc-900 rounded-2xl p-5 hover:scale-105 transition duration-300 shadow-lg">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-52 object-contain bg-white rounded-xl p-3"
      />

      <h3 className="mt-4 font-bold line-clamp-2 text-white">
        {product.title}
      </h3>

      <div className="flex justify-between mt-3 text-sm text-gray-400">
        <span>⭐ {product.rating.rate}</span>
        <span>{product.rating.count} مراجعة</span>
      </div>

      <div className="mt-4">
        <span className="text-2xl font-bold text-orange-500">
          ${product.price}
        </span>
      </div>

      <button className="w-full mt-5 bg-orange-500 hover:bg-orange-600 py-3 rounded-xl font-bold text-white transition">
        🛒 أضف إلى السلة
      </button>
    </div>
  );
}