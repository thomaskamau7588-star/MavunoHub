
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
    <div className="min-h-screen bg-[#F1F4F3] px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#176B70]">
            Crop Library
          </h1>
          <p className="mt-2 text-[#293638]">
            Explore crops and learn how to grow them successfully.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <input
            type="text"
            placeholder="Search for a crop..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#176B70]"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3"
          >
            <option value="All">All Categories</option>
            <option value="Cereals">Cereals</option>
            <option value="Legumes">Legumes</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Tubers">Tubers</option>
          </select>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCrops.map((crop) => (
            <div
              key={crop.id}
              className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm"
            >
              <img
                src={crop.image}
                alt={crop.name}
                className="h-48 w-full object-cover"
                loading="lazy"
              />

              <div className="flex flex-1 flex-col p-6">
                <span className="mb-2 text-sm font-semibold text-[#E87961]">
                  {crop.category}
                </span>

                <h2 className="text-xl font-bold text-[#293638]">
                  {crop.name}
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                  {crop.description}
                </p>

                <Link
                  to={`/crops/${crop.slug}`}
                  className="mt-5 block w-full rounded-lg bg-[#176B70] px-4 py-3 text-center font-semibold text-white hover:bg-[#12575b]"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredCrops.length === 0 && (
          <p className="py-10 text-center text-gray-600">
            No crops found.
          </p>
        )}
      </div>
    </div>
  );
}

export default CropLibrary;
