
import { useState } from "react";
import { Link } from "react-router-dom";

const crops = [
  {
    id: 1,
    name: "Maize",
    slug: "maize",
    category: "Cereals",
    description: "A major staple crop grown across Kenya.",
    image: "/images/crops/maize.jpg",
  },
  {
    id: 2,
    name: "Beans",
    slug: "beans",
    category: "Legumes",
    description: "An important source of protein for households.",
    image: "/images/crops/beans.jpg",
  },
  {
    id: 3,
    name: "Tomatoes",
    slug: "tomatoes",
    category: "Vegetables",
    description: "A popular vegetable crop with good market demand.",
    image: "/images/crops/tomatoes.jpg",
  },
  {
    id: 4,
    name: "Spinach",
    slug: "spinach",
    category: "Vegetables",
    description: "A nutritious leafy vegetable.",
    image: "/images/crops/spinanch.jpg",
  },
  {
    id: 5,
    name: "Potatoes",
    slug: "potatoes",
    category: "Tubers",
    description: "A widely grown food crop in Kenya.",
    image: "/images/crops/potatoes.jpg",
  },
  {
    id: 6,
    name: "Sukuma Wiki",
    slug: "sukuma-wiki",
    category: "Vegetables",
    description: "A popular leafy vegetable in Kenyan homes.",
    image: "/images/crops/sukuma-wiki.jpg",
  },
  {
    id: 7,
    name: "Groundnuts",
    slug: "groundnuts",
    category: "Legumes",
    description: "A valuable crop used for food and oil.",
    image: "/images/crops/groundnuts.jpg",
  },
  {
    id: 8,
    name: "Rice",
    slug: "rice",
    category: "Cereals",
    description: "An important cereal crop.",
    image: "/images/crops/rice.jpg",
  },
];

function CropLibrary() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredCrops = crops.filter((crop) => {
    const matchesSearch = crop.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || crop.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-full bg-[#F1F4F3] px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
      <div className="mx-auto max-w-7xl">

        {/* Page heading */}
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-[#176B70] sm:text-3xl">
            Crop Library
          </h1>

          <p className="mt-2 text-sm text-[#293638] sm:text-base">
            Explore crops and learn how to grow them successfully.
          </p>
        </div>

        {/* Search and category filter */}
        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <input
            type="text"
            placeholder="Search for a crop..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#176B70] sm:text-base"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#176B70] sm:text-base"
          >
            <option value="All">All Categories</option>
            <option value="Cereals">Cereals</option>
            <option value="Legumes">Legumes</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Tubers">Tubers</option>
          </select>

        </div>

        {/* Results count */}
        <p className="mb-5 text-sm text-gray-600">
          Showing {filteredCrops.length} crops
        </p>

        {/* Crop cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {filteredCrops.map((crop) => (
            <div
              key={crop.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md"
            >
              <img
                src={crop.image}
                alt={crop.name}
                className="h-48 w-full object-cover sm:h-52"
                loading="lazy"
              />

              <div className="flex flex-1 flex-col p-5 sm:p-6">

                <span className="mb-2 text-sm font-semibold text-[#E87961]">
                  {crop.category}
                </span>

                <h2 className="text-lg font-bold text-[#293638] sm:text-xl">
                  {crop.name}
                </h2>

                <p className="mt-2 flex-1 text-sm text-gray-600">
                  {crop.description}
                </p>

                <Link
                  to={`/crops/${crop.slug}`}
                  className="mt-5 block w-full rounded-lg bg-[#176B70] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#12575b] sm:text-base"
                >
                  View Details
                </Link>

              </div>
            </div>
          ))}

        </div>

        {/* No results message */}
        {filteredCrops.length === 0 && (
          <div className="rounded-xl bg-white px-4 py-10 text-center shadow-sm">
            <p className="font-semibold text-[#293638]">
              No crops found.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Try another crop name or category.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default CropLibrary;
