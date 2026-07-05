export default function Categories() {

  const categories = [
    "📱 موبايلات",
    "💻 لابتوبات",
    "🎧 سماعات",
    "⌨️ كيبورد",
    "🖥️ شاشات",
    "⌚ ساعات ذكية",
  ];

  return (
    <section className="py-16 bg-gray-100">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-10">
          الأقسام
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

          {categories.map((item) => (
            <div
              key={item}
              className="bg-white rounded-xl p-8 text-center shadow hover:shadow-xl hover:scale-105 transition cursor-pointer"
            >
              <h3 className="text-2xl font-bold">{item}</h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}