export default function Header() {
  return (
    <header className="bg-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h1 className="text-3xl font-bold text-orange-500">
          Arab Tech Store
        </h1>

        <nav className="flex items-center gap-6">
          <a href="#" className="hover:text-orange-400 transition">
            الرئيسية
          </a>

          <a href="#" className="hover:text-orange-400 transition">
            المنتجات
          </a>

          <a href="#" className="hover:text-orange-400 transition">
            العروض
          </a>

          <a href="#" className="hover:text-orange-400 transition">
            تواصل معنا
          </a>
        </nav>

        <button className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg transition">
          🛒 السلة
        </button>

      </div>
    </header>
  );
}