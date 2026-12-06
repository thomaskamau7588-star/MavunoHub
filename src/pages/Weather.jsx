
import { useEffect, useState } from "react";

function getWeatherDescription(code) {
  if (code === 0) return "Clear Sky";
  if ([1, 2, 3].includes(code)) return "Partly Cloudy";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67].includes(code)) return "Rainy";
  if ([71, 73, 75, 77].includes(code)) return "Snowy";
  if ([80, 81, 82].includes(code)) return "Rain Showers";
  if ([85, 86].includes(code)) return "Snow Showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Unknown Conditions";
}

function getFarmingTip(code, rain) {
  if (rain >= 5 || [61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code)) {
    return "Rain is expected. Check field drainage and consider postponing fertilizer application until conditions improve.";
  }

  if ([0, 1].includes(code)) {
    return "Conditions appear relatively dry. Monitor soil moisture and water crops when necessary.";
  }

  if ([2, 3].includes(code)) {
    return "Cloudy conditions may provide a good opportunity for routine farm activities. Keep monitoring rainfall forecasts.";
  }

  return "Monitor your crops and check soil moisture before planning irrigation or other farm activities.";
}

function Weather() {
  const [location, setLocation] = useState("Nairobi");
  const [locationName, setLocationName] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (searchLocation) => {
    if (!searchLocation.trim()) {
      setError("Please enter a location.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const locationResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchLocation)}&count=1&language=en&format=json`
      );

      if (!locationResponse.ok) {
        throw new Error("Unable to search for this location.");
      }

      const locationData = await locationResponse.json();

      if (!locationData.results || locationData.results.length === 0) {
        throw new Error("Location not found. Try another town or city.");
      }

      const place = locationData.results[0];

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&forecast_days=5&timezone=auto`
      );

      if (!weatherResponse.ok) {
        throw new Error("Unable to load weather information.");
      }

      const weatherData = await weatherResponse.json();

      setWeather(weatherData);
      setLocationName(
        `${place.name}${place.admin1 ? ", " + place.admin1 : ""}`
      );
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Nairobi");
  }, []);

  const current = weather?.current;
  const daily = weather?.daily;

  return (
    <div className="min-h-screen bg-[#F1F4F3] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-bold text-[#176B70] sm:text-3xl">
            Weather Updates
          </h1>

          <p className="mt-2 text-sm text-[#293638] sm:text-base">
            Check weather conditions and plan your farming activities.
          </p>
        </div>

        {/* Location Search */}
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row">
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") fetchWeather(location);
            }}
            placeholder="Enter a town or city..."
            className="w-full flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#176B70]"
          />

          <button
            onClick={() => fetchWeather(location)}
            disabled={loading}
            className="w-full rounded-lg bg-[#176B70] px-6 py-3 font-semibold text-white hover:bg-[#12575b] disabled:opacity-50 sm:w-auto"
          >
            {loading ? "Searching..." : "Search Weather"}
          </button>
        </div>

        {error && (
          <p className="mb-6 rounded-lg bg-red-100 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {loading && (
          <p className="py-6 text-center text-gray-600">
            Loading weather information...
          </p>
        )}

        {current && daily && !loading && (
          <>
            {/* Current Weather */}
            <div className="rounded-xl bg-white p-5 shadow-sm sm:p-8">
              <p className="text-sm font-semibold text-[#E87961]">
                Current Weather
              </p>

              <h2 className="mt-2 text-xl font-bold text-[#293638] sm:text-2xl">
                {locationName}
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:items-center">

                <div>
                  <p className="text-5xl font-bold text-[#176B70] sm:text-6xl">
                    {Math.round(current.temperature_2m)}°C
                  </p>

                  <p className="mt-3 text-base text-gray-600 sm:text-lg">
                    {getWeatherDescription(current.weather_code)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:gap-5">

                  <div className="rounded-lg bg-[#F1F4F3] p-3 sm:p-4">
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Humidity
                    </p>
                    <p className="mt-1 text-lg font-semibold text-[#293638] sm:text-xl">
                      {current.relative_humidity_2m}%
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#F1F4F3] p-3 sm:p-4">
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Rainfall
                    </p>
                    <p className="mt-1 text-lg font-semibold text-[#293638] sm:text-xl">
                      {current.precipitation} mm
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#F1F4F3] p-3 sm:p-4">
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Wind Speed
                    </p>
                    <p className="mt-1 text-lg font-semibold text-[#293638] sm:text-xl">
                      {current.wind_speed_10m} km/h
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#F1F4F3] p-3 sm:p-4">
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Weather
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#293638] sm:text-base">
                      {getWeatherDescription(current.weather_code)}
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* Five-Day Forecast */}
            <div className="mt-7 sm:mt-8">
              <h2 className="mb-5 text-lg font-bold text-[#293638] sm:text-xl">
                Five-Day Forecast
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {daily.time.map((date, index) => (
                  <div
                    key={date}
                    className="rounded-xl bg-white p-5 shadow-sm"
                  >
                    <p className="font-semibold text-[#176B70]">
                      {new Date(date + "T00:00:00").toLocaleDateString(
                        "en-KE",
                        {
                          weekday: "short",
                          day: "numeric",
                          month: "short",
                        }
                      )}
                    </p>

                    <p className="my-4 text-sm text-gray-600">
                      {getWeatherDescription(daily.weather_code[index])}
                    </p>

                    <p className="text-sm font-semibold text-[#293638] sm:text-base">
                      {Math.round(daily.temperature_2m_max[index])}°C /{" "}
                      {Math.round(daily.temperature_2m_min[index])}°C
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      Rain: {daily.precipitation_sum[index]} mm
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Farming Advice */}
            <div className="mt-7 rounded-xl border-l-4 border-[#E87961] bg-white p-5 shadow-sm sm:mt-8 sm:p-6">
              <h2 className="text-lg font-bold text-[#293638] sm:text-xl">
                Farming Advice
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                {getFarmingTip(
                  current.weather_code,
                  daily.precipitation_sum[0]
                )}
              </p>

              <p className="mt-3 text-xs leading-5 text-gray-500">
                General guidance based on forecast conditions. Always consider
                your soil moisture and local farm conditions.
              </p>
            </div>

            <p className="mt-6 text-xs text-gray-500">
              Weather information provided by Open-Meteo.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Weather;
