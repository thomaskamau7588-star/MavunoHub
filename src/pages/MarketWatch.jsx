
import { useState } from "react";

const marketPrices = [
  { id: 1, crop: "Maize", market: "Nairobi", price: 4200, unit: "90 kg bag", change: 5 },
  { id: 2, crop: "Beans", market: "Nakuru", price: 8500, unit: "90 kg bag", change: -3 },
  { id: 3, crop: "Tomatoes", market: "Nairobi", price: 3000, unit: "crate", change: 8 },
  { id: 4, crop: "Potatoes", market: "Nyeri", price: 2800, unit: "50 kg bag", change: -2 },
  { id: 5, crop: "Beans", market: "Nairobi", price: 9000, unit: "90 kg bag", change: 4 },
  { id: 6, crop: "Maize", market: "Nakuru", price: 3900, unit: "90 kg bag", change: -1 },
  { id: 7, crop: "Spinach", market: "Nairobi", price: 500, unit: "bunch", change: 6 },
  { id: 8, crop: "Tomatoes", market: "Nakuru", price: 2500, unit: "crate", change: -4 },
];

function MarketWatch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMarket, setSelectedMarket] = useState("All Markets");

  const markets = [
    "All Markets",
    ...new Set(marketPrices.map((item) => item.market)),
  ];

  const filteredPrices = marketPrices.filter((item) => {
    const matchesSearch = item.crop
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesMarket =
      selectedMarket === "All Markets" ||
      item.market === selectedMarket;

    return matchesSearch && matchesMarket;
  });

  const uniqueCrops = new Set(
    marketPrices.map((item) => item.crop)
  ).size;

  const uniqueMarkets = new Set(
    marketPrices.map((item) => item.market)
  ).size;

  const formatPrice = (price) =>
    `KSh ${price.toLocaleString("en-KE")}`;

  return (
    <div className="min-h-screen bg-[#F1F4F3] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#176B70]">
            Market Watch
          </h1>

          <p className="mt-2 text-[#293638]">
            Explore crop prices across different Kenyan markets.
          </p>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Crops Listed
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#176B70]">
              {uniqueCrops}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Markets Covered
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#176B70]">
              {uniqueMarkets}
            </h2>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm md:flex-row">
          <input
            type="text"
            placeholder="Search for a crop..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#176B70]"
          />

          <select
            value={selectedMarket}
            onChange={(e) => setSelectedMarket(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#176B70] md:w-64"
          >
            {markets.map((market) => (
              <option key={market} value={market}>
                {market}
              </option>
            ))}
          </select>
        </div>

        {/* Price Records */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="text-xl font-semibold text-[#293638]">
              Crop Prices
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Prices across selected Kenyan markets.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left">
              <thead className="bg-[#F1F4F3] text-sm text-gray-600">
                <tr>
                  <th className="px-6 py-4">Crop</th>
                  <th className="px-6 py-4">Market</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Unit</th>
                  <th className="px-6 py-4">Price Movement</th>
                </tr>
              </thead>

              <tbody>
                {filteredPrices.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-gray-100"
                  >
                    <td className="px-6 py-4 font-medium text-[#293638]">
                      {item.crop}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {item.market}
                    </td>

                    <td className="px-6 py-4 font-semibold text-[#176B70]">
                      {formatPrice(item.price)}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {item.unit}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`font-medium ${
                          item.change >= 0
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {item.change >= 0 ? "↑" : "↓"}{" "}
                        {Math.abs(item.change)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="grid gap-4 p-4 md:hidden">
            {filteredPrices.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-gray-200 p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-[#293638]">
                    {item.crop}
                  </h3>

                  <span
                    className={`text-sm font-medium ${
                      item.change >= 0
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {item.change >= 0 ? "↑" : "↓"}{" "}
                    {Math.abs(item.change)}%
                  </span>
                </div>

                <p className="mt-1 text-sm text-gray-500">
                  {item.market}
                </p>

                <p className="mt-3 text-xl font-bold text-[#176B70]">
                  {formatPrice(item.price)}
                </p>

                <p className="text-sm text-gray-500">
                  Per {item.unit}
                </p>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredPrices.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No crop prices found.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default MarketWatch;
