export default function SearchBar() {
  return (
    <section className="bg-white py-10 shadow-md">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold mb-6 text-center">
          ابحث عن أي منتج
        </h2>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="ابحث عن موبايل، لابتوب، سماعة..."
            className="flex-1 border rounded-xl px-5 py-4 text-lg outline-none focus:border-orange-500"
          />

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 rounded-xl">
            🔍 بحث
          </button>
        </div>

      </div>
    </section>
  );
}