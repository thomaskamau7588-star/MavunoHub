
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
    <div className="min-h-screen bg-[#F1F4F3] p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-[#E87961]">
            FARMER MARKET INFORMATION
          </p>

          <h1 className="text-3xl font-bold text-[#176B70]">
            Market Watch
          </h1>

          <p className="mt-2 text-gray-600">
            Monitor crop prices and compare different market locations.
          </p>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-3">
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

        <div className="mb-6 flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm md:flex-row">
          <input
            type="text"
            placeholder="Search for a crop..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
          />

          <select
            value={selectedMarket}
            onChange={(e) => setSelectedMarket(e.target.value)}
            className="rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
          >
            <option>All Markets</option>
            <option>Nairobi</option>
            <option>Nakuru</option>
            <option>Nyeri</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b p-5">
            <h2 className="text-xl font-bold text-[#176B70]">
              Crop Prices
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Prices across selected Kenyan markets
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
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
            <p className="p-8 text-center text-gray-500">
              No matching crop prices found.
            </p>
          )}
        </div>

      </div>
    </div>
  );
}

export default MarketWatch;
