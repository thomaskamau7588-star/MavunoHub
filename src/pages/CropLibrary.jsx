
import { useState } from "react";

const crops = [
  {
    id: 1,
    name: "Maize",
    category: "Cereals",
    description: "A major food crop grown for flour and animal feed.",
    season: "Rainy season",
    duration: "3–5 months",
    image: "/images/crops/maize.jpg",
  },
  {
    id: 2,
    name: "Beans",
    category: "Legumes",
    description: "A nutritious crop rich in protein and fibre.",
    season: "Rainy season",
    duration: "2–3 months",
    image: "/images/crops/beans.jpg",
  },
  {
    id: 3,
    name: "Tomatoes",
    category: "Vegetables",
    description: "A popular vegetable used in many Kenyan meals.",
    season: "All year with irrigation",
    duration: "3–4 months",
    image: "/images/crops/tomatoes.jpg",
  },
  {
    id: 4,
    name: "Spinach",
    category: "Vegetables",
    description: "A leafy vegetable rich in vitamins and minerals.",
    season: "All year with water",
    duration: "1–2 months",
    image: "/images/crops/spinanch.jpg",
  },
  {
    id: 5,
    name: "Potatoes",
    category: "Tubers",
    description: "An important food crop grown in many Kenyan counties.",
    season: "Rainy season",
    duration: "3–4 months",
    image: "/images/crops/potatoes.jpg",
  },
  {
    id: 6,
    name: "Sukuma Wiki",
    category: "Vegetables",
    description: "A popular leafy vegetable with regular market demand.",
    season: "All year with water",
    duration: "2–3 months",
    image: "/images/crops/sukuma-wiki.jpg",
  },
  {
    id: 7,
    name: "Groundnuts",
    category: "Legumes",
    description: "A legume grown for its edible and oil-rich seeds.",
    season: "Rainy season",
    duration: "3–5 months",
    image: "/images/crops/groundnuts.jpg",
  },
  {
    id: 8,
    name: "Rice",
    category: "Cereals",
    description: "A cereal crop grown in suitable irrigated areas.",
    season: "Depends on water supply",
    duration: "3–6 months",
    image: "/images/crops/rice.jpg",
  },
];

function CropLibrary() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Cereals",
    "Legumes",
    "Vegetables",
    "Tubers",
  ];

  const filteredCrops = crops.filter((crop) => {
    const matchesSearch = crop.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || crop.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#F1F4F3]">
      <header className="bg-[#176B70] px-6 py-5 text-white">
        <h1 className="text-2xl font-bold">MavunoHub</h1>
        <p className="mt-1 text-sm text-white/80">
          Growing smarter, harvesting better.
        </p>
      </header>

      <main className="mx-auto max-w-7xl p-6 md:p-10">
        <section className="mb-8">
          <p className="font-medium text-[#E87961]">
            EXPLORE AND LEARN
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#293638]">
            Crop Library
          </h2>

          <p className="mt-3 text-gray-600">
            Discover different crops and learn more about growing them successfully.
          </p>
        </section>

        <section className="mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for a crop..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#176B70] md:max-w-md"
          />
        </section>

        <section className="mb-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-lg px-5 py-2 font-medium transition ${
                category === item
                  ? "bg-[#176B70] text-white"
                  : "bg-white text-[#293638] hover:bg-gray-200"
              }`}
            >
              {item}
            </button>
          ))}
        </section>

        <p className="mb-5 text-sm text-gray-500">
          Showing {filteredCrops.length} crops
        </p>

        {filteredCrops.length > 0 ? (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCrops.map((crop) => (
              <div
                key={crop.id}
                className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={crop.image}
                  alt={crop.name}
                  className="h-48 w-full object-cover"
                  loading="lazy"
                  onError={() => {
                    console.log("Image failed to load:", crop.image);
                  }}
                />

                <div className="p-6">
                  <span className="rounded-full bg-[#E87961]/10 px-3 py-1 text-xs font-semibold text-[#E87961]">
                    {crop.category}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-[#176B70]">
                    {crop.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {crop.description}
                  </p>

                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <p className="text-sm text-gray-500">
                      <strong>Growing season:</strong> {crop.season}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      <strong>Growing duration:</strong> {crop.duration}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </section>
        ) : (
          <div className="rounded-xl bg-white p-10 text-center">
            <p className="text-lg font-semibold text-[#293638]">
              No crops found.
            </p>

            <p className="mt-2 text-gray-500">
              Try another crop name or category.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default CropLibrary;
