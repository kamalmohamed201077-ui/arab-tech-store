export default function Hero() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">

        <div>
          <h2 className="text-6xl font-bold">
            مستقبل التقنية يبدأ هنا 🚀
          </h2>

          <p className="mt-6 text-xl text-gray-300 max-w-xl">
            اكتشف أحدث الهواتف واللابتوبات والإكسسوارات بأفضل الأسعار.
          </p>

          <button className="mt-8 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl text-xl">
            ابدأ التسوق
          </button>
        </div>

        <div className="text-9xl">
          💻
        </div>

      </div>
    </section>
  );
}