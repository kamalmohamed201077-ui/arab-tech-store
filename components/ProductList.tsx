"use client";

import { useEffect, useState } from "react";

import ProductCard from "./ProductCard";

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

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=8")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <section className="bg-black text-white py-16 px-8">
      <h2 className="text-4xl font-bold text-center mb-10">
        أحدث المنتجات
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-zinc-900 rounded-2xl p-5 hover:scale-105 transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-52 object-contain bg-white rounded-xl p-3"
            />

            <h3 className="mt-4 font-bold line-clamp-2">
              {product.title}
            </h3>

            <p className="text-orange-500 text-2xl mt-3">
              ${product.price}
            </p>

            <button className="w-full mt-5 bg-orange-500 py-3 rounded-xl hover:bg-orange-600">
              أضف إلى السلة
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}