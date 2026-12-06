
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
  const [search, setSearch] = useState("");
  const [selectedMarket, setSelectedMarket] = useState("All Markets");

  const filteredPrices = marketPrices.filter((item) => {
    const matchesSearch = item.crop
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesMarket =
      selectedMarket === "All Markets" ||
      item.market === selectedMarket;

    return matchesSearch && matchesMarket;
  });

  return (
    <div className="min-h-screen bg-[#F1F4F3] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">

        <div className="mb-6 sm:mb-8">
          <p className="mb-2 text-xs font-semibold text-[#E87961] sm:text-sm">
            FARMER MARKET INFORMATION
          </p>

          <h1 className="text-2xl font-bold text-[#176B70] sm:text-3xl">
            Market Watch
          </h1>

          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Monitor crop prices and compare different market locations.
          </p>
        </div>

        {/* Market statistics */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Crops Listed</p>
            <h2 className="mt-2 text-2xl font-bold text-[#176B70]">
              {new Set(marketPrices.map((item) => item.crop)).size}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Markets Covered</p>
            <h2 className="mt-2 text-2xl font-bold text-[#176B70]">
              {new Set(marketPrices.map((item) => item.market)).size}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Price Records</p>
            <h2 className="mt-2 text-2xl font-bold text-[#176B70]">
              {marketPrices.length}
            </h2>
          </div>
        </div>

        {/* Search and market filter */}
        <div className="mb-6 flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:p-5">
          <input
            type="text"
            placeholder="Search for a crop..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-[#176B70] sm:flex-1"
          />

          <select
            value={selectedMarket}
            onChange={(e) => setSelectedMarket(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-[#176B70] sm:w-48"
          >
            <option>All Markets</option>
            <option>Nairobi</option>
            <option>Nakuru</option>
            <option>Nyeri</option>
          </select>
        </div>

        {/* Crop prices */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b p-4 sm:p-5">
            <h2 className="text-lg font-bold text-[#176B70] sm:text-xl">
              Crop Prices
            </h2>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Prices across selected Kenyan markets
            </p>
          </div>

          {/* Mobile card layout */}
          <div className="grid gap-3 p-4 sm:grid-cols-2 lg:hidden">
            {filteredPrices.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-gray-200 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-gray-800">
                    {item.crop}
                  </h3>

                  <span className="rounded-full bg-[#F1F4F3] px-3 py-1 text-xs text-gray-600">
                    {item.market}
                  </span>
                </div>

                <p className="mt-3 text-xl font-bold text-[#176B70]">
                  KSh {item.price.toLocaleString("en-KE")}
                </p>

                <div className="mt-2 flex items-center justify-between gap-2 text-sm">
                  <span className="text-gray-500">{item.unit}</span>

                  <span
                    className={`font-semibold ${
                      item.change >= 0
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {item.change >= 0 ? "↑" : "↓"}{" "}
                    {Math.abs(item.change)}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table layout */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-sm text-gray-600">
                <tr>
                  <th className="p-4">Crop</th>
                  <th className="p-4">Market</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Unit</th>
                  <th className="p-4">Price Movement</th>
                </tr>
              </thead>

              <tbody>
                {filteredPrices.map((item) => (
                  <tr key={item.id} className="border-t text-sm">
                    <td className="p-4 font-semibold text-gray-800">
                      {item.crop}
                    </td>

                    <td className="p-4 text-gray-600">
                      {item.market}
                    </td>

                    <td className="p-4 font-semibold text-[#176B70]">
                      KSh {item.price.toLocaleString("en-KE")}
                    </td>

                    <td className="p-4 text-gray-600">
                      {item.unit}
                    </td>

                    <td className="p-4">
                      <span
                        className={`font-semibold ${
                          item.change >= 0
                            ? "text-green-600"
                            : "text-red-600"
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

          {filteredPrices.length === 0 && (
            <p className="p-8 text-center text-sm text-gray-500">
              No matching crop prices found.
            </p>
          )}
        </div>

        <p className="mt-4 text-xs text-gray-500">
          Note: These are sample market prices for demonstration purposes.
        </p>

      </div>
    </div>
  );
}

export default MarketWatch;
