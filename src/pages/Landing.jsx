
import { Link } from "react-router-dom";

function Landing() {
  const features = [
    {
      title: "Crop Library",
      description:
        "Explore useful guides on planting, watering, managing and harvesting different crops.",
    },
    {
      title: "My Farm",
      description:
        "Keep records of the crops you have planted and monitor your farm activities.",
    },
    {
      title: "Weather Updates",
      description:
        "Check weather conditions and forecasts to help you plan your farming activities.",
    },
    {
      title: "Market Watch",
      description:
        "Explore crop prices from different markets and make better selling decisions.",
    },
    {
      title: "Farm Planner",
      description:
        "Organise your farming activities and keep track of important dates.",
    },
    {
      title: "Farm Budget",
      description:
        "Record your farming expenses and monitor how much you spend on your farm.",
    },
  ];

  const crops = [
    { name: "Maize", image: "/images/crops/maize.jpg" },
    { name: "Tomatoes", image: "/images/crops/tomatoes.jpg" },
    { name: "Beans", image: "/images/crops/beans.jpg" },
    { name: "Potatoes", image: "/images/crops/potatoes.jpg" },
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* Navigation */}
      <nav className="flex flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 md:px-12">
        <h1 className="text-2xl font-bold text-[#176B70]">
          MavunoHub
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm sm:gap-5 sm:text-base">
          <a href="#home" className="text-gray-700 hover:text-[#176B70]">
            Home
          </a>

          <a href="#about" className="text-gray-700 hover:text-[#176B70]">
            About
          </a>

          <a href="#features" className="text-gray-700 hover:text-[#176B70]">
            Features
          </a>

          <Link to="/login" className="font-semibold text-[#176B70]">
            Login
          </Link>

          <Link
            to="/signup"
            className="rounded-lg bg-[#176B70] px-4 py-2 font-semibold text-white hover:bg-[#12575B] sm:px-5 sm:py-3"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="grid items-center gap-8 bg-[#F1F4F3] px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-10 md:px-12 md:py-24"
      >
        <div>
          <p className="mb-4 text-sm font-semibold text-[#E87961] sm:text-base">
            YOUR FARMING COMPANION
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#293638] sm:text-4xl md:text-5xl">
            Growing smarter,
            <span className="block text-[#176B70]">
              harvesting better.
            </span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base">
            MavunoHub helps farmers make informed farming decisions through
            crop information, weather updates, farm records and market
            insights.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
            <Link
              to="/signup"
              className="rounded-lg bg-[#176B70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#12575B] sm:px-7 sm:text-base"
            >
              Create Account
            </Link>

            <Link
              to="/login"
              className="rounded-lg border border-[#176B70] px-5 py-3 text-sm font-semibold text-[#176B70] hover:bg-white sm:px-7 sm:text-base"
            >
              Login
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src="/images/crops/maize.jpg"
            alt="Maize growing in a farm"
            className="h-64 w-full object-cover sm:h-80 md:h-[420px]"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-4 py-14 sm:px-6 sm:py-20 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-[#E87961]">
            ABOUT MAVUNOHUB
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
            Making farming information easier to access
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
            Farming involves many decisions, from choosing the right crops
            to managing farm activities and understanding market conditions.
            MavunoHub brings useful farming information and management tools
            together in one platform to support farmers throughout their
            farming journey.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-[#F1F4F3] px-4 py-14 sm:px-6 sm:py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center sm:mb-12">
            <p className="text-sm font-semibold text-[#E87961]">
              WHAT WE OFFER
            </p>

            <h2 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
              Everything you need to manage your farm
            </h2>

            <p className="mt-4 text-sm text-gray-600 sm:text-base">
              Useful tools designed to support better farming decisions.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl bg-white p-5 shadow-sm sm:p-7"
              >
                <h3 className="text-lg font-bold text-[#176B70] sm:text-xl">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Crops */}
      <section className="px-4 py-14 sm:px-6 sm:py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center sm:mb-10">
            <p className="text-sm font-semibold text-[#E87961]">
              EXPLORE CROPS
            </p>

            <h2 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
              Discover crops in our library
            </h2>

            <p className="mt-4 text-sm text-gray-600 sm:text-base">
              Access growing information for different crops.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {crops.map((crop) => (
              <div
                key={crop.name}
                className="overflow-hidden rounded-xl bg-white shadow-sm"
              >
                <img
                  src={crop.image}
                  alt={crop.name}
                  className="h-32 w-full object-cover sm:h-40"
                />

                <h3 className="p-3 text-center text-sm font-bold text-[#176B70] sm:p-4 sm:text-base">
                  {crop.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-[#176B70] px-4 py-12 text-center sm:px-6 sm:py-16">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Ready to grow smarter?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white sm:text-base">
          Join MavunoHub and access useful tools and information to help
          you manage your farming journey.
        </p>

        <Link
          to="/signup"
          className="mt-7 inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#176B70] hover:bg-gray-100 sm:mt-8 sm:px-7 sm:text-base"
        >
          Get Started Today
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-[#293638] px-4 py-7 text-center text-white sm:px-6 sm:py-8">
        <h2 className="text-xl font-bold">MavunoHub</h2>

        <p className="mt-2 text-sm text-gray-300">
          Growing smarter, harvesting better.
        </p>

        <p className="mt-5 text-xs text-gray-400 sm:text-sm">
          © 2026 MavunoHub. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Landing;
