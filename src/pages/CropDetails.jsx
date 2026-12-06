
import { Link, useParams } from "react-router-dom";

const cropDetails = {
  maize: {
    name: "Maize",
    category: "Cereals",
    image: "/images/crops/maize.jpg",
    duration: "3–5 months",
    soil: "Well-drained, fertile loamy soil.",
    climate: "Warm conditions with adequate rainfall.",
    planting: "Plant seeds in rows, leaving enough spacing between plants.",
    watering: "Water regularly, especially during flowering and grain formation.",
    fertilizer: "Use well-decomposed manure and suitable fertilizer based on soil needs.",
    pests: "Fall armyworms, stalk borers and termites.",
    diseases: "Maize lethal necrosis and leaf blight.",
    harvesting: "Harvest when the cobs are mature and the husks have dried.",
  },

  beans: {
    name: "Beans",
    category: "Legumes",
    image: "/images/crops/beans.jpg",
    duration: "2–3 months",
    soil: "Well-drained, fertile soil.",
    climate: "Moderate temperatures with reliable rainfall.",
    planting: "Plant healthy seeds in rows with suitable spacing.",
    watering: "Keep the soil moist, especially during flowering and pod formation.",
    fertilizer: "Use compost or well-decomposed manure. Avoid excessive nitrogen.",
    pests: "Bean aphids, bean fly and pod borers.",
    diseases: "Bean rust, anthracnose and angular leaf spot.",
    harvesting: "Harvest green pods when tender or dry beans when the pods mature.",
  },

  tomatoes: {
    name: "Tomatoes",
    category: "Vegetables",
    image: "/images/crops/tomatoes.jpg",
    duration: "3–4 months",
    soil: "Fertile, well-drained loamy soil.",
    climate: "Warm conditions with adequate sunlight.",
    planting: "Raise seedlings in a nursery before transplanting healthy seedlings.",
    watering: "Water consistently without flooding the plants.",
    fertilizer: "Apply compost and suitable balanced fertilizer based on soil needs.",
    pests: "Whiteflies, aphids and tomato leaf miners.",
    diseases: "Early blight, late blight and bacterial wilt.",
    harvesting: "Harvest mature fruits when they develop the appropriate colour.",
  },

  spinach: {
    name: "Spinach",
    category: "Vegetables",
    image: "/images/crops/spinanch.jpg",
    duration: "1–2 months",
    soil: "Fertile soil rich in organic matter.",
    climate: "Cool to moderate temperatures.",
    planting: "Sow seeds directly in prepared beds or rows.",
    watering: "Water regularly to keep the soil moist.",
    fertilizer: "Add well-decomposed manure before planting.",
    pests: "Aphids, leaf miners and cutworms.",
    diseases: "Downy mildew and leaf spot.",
    harvesting: "Harvest mature outer leaves regularly.",
  },

  potatoes: {
    name: "Potatoes",
    category: "Tubers",
    image: "/images/crops/potatoes.jpg",
    duration: "3–4 months",
    soil: "Loose, fertile and well-drained soil.",
    climate: "Cool conditions with adequate moisture.",
    planting: "Plant healthy certified seed potatoes in prepared ridges.",
    watering: "Maintain adequate soil moisture, especially during tuber formation.",
    fertilizer: "Use well-decomposed manure and suitable potato fertilizer.",
    pests: "Aphids and potato tuber moths.",
    diseases: "Late blight, early blight and bacterial wilt.",
    harvesting: "Harvest when the crop matures and the leaves begin to dry.",
  },

  "sukuma-wiki": {
    name: "Sukuma Wiki",
    category: "Vegetables",
    image: "/images/crops/sukuma-wiki.jpg",
    duration: "2–3 months",
    soil: "Fertile, well-drained soil with organic matter.",
    climate: "Warm conditions with adequate water.",
    planting: "Raise seedlings in a nursery and transplant them into prepared beds.",
    watering: "Water regularly, especially during dry periods.",
    fertilizer: "Apply well-decomposed manure and suitable fertilizer.",
    pests: "Diamondback moths, aphids and cabbage worms.",
    diseases: "Black rot and leaf spot.",
    harvesting: "Pick mature outer leaves while allowing the plant to continue growing.",
  },

  groundnuts: {
    name: "Groundnuts",
    category: "Legumes",
    image: "/images/crops/groundnuts.jpg",
    duration: "3–5 months",
    soil: "Loose, sandy loam soil that allows pods to develop underground.",
    climate: "Warm conditions with moderate rainfall.",
    planting: "Plant healthy seeds directly in prepared soil.",
    watering: "Provide adequate moisture during flowering and pod development.",
    fertilizer: "Use manure and soil-test-guided fertilizer, including calcium where needed.",
    pests: "Aphids and termites.",
    diseases: "Leaf spots and rosette disease.",
    harvesting: "Harvest when most pods are mature and the leaves begin to yellow.",
  },

  rice: {
    name: "Rice",
    category: "Cereals",
    image: "/images/crops/rice.jpg",
    duration: "3–6 months",
    soil: "Fertile soil that retains moisture.",
    climate: "Warm conditions with a reliable water supply.",
    planting: "Plant seeds directly or transplant healthy seedlings, depending on the production system.",
    watering: "Manage water levels carefully according to the rice-growing system.",
    fertilizer: "Apply suitable fertilizer based on soil requirements.",
    pests: "Rice stem borers and rice bugs.",
    diseases: "Rice blast and bacterial leaf blight.",
    harvesting: "Harvest when most grains have matured and turned golden.",
  },
};

function CropDetails() {
  const { cropName } = useParams();

  const crop = cropDetails[cropName];

  if (!crop) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F1F4F3] px-4 py-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#293638]">
            Crop not found
          </h2>

          <p className="mt-2 text-gray-600">
            The crop you are looking for is unavailable.
          </p>

          <Link
            to="/crops"
            className="mt-5 inline-block rounded-lg bg-[#176B70] px-6 py-3 font-semibold text-white hover:bg-[#12565A]"
          >
            Return to Crop Library
          </Link>
        </div>
      </div>
    );
  }

  const information = [
    { title: "Soil Requirements", value: crop.soil },
    { title: "Climate", value: crop.climate },
    { title: "Planting", value: crop.planting },
    { title: "Watering", value: crop.watering },
    { title: "Fertilizer", value: crop.fertilizer },
  ];

  return (
    <div className="min-h-full bg-[#F1F4F3] px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
      <main className="mx-auto max-w-6xl">

        {/* Back link */}
        <Link
          to="/crops"
          className="text-sm font-medium text-[#176B70] hover:underline sm:text-base"
        >
          ← Back to Crop Library
        </Link>

        {/* Crop introduction */}
        <section className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm">

          <img
            src={crop.image}
            alt={crop.name}
            className="h-52 w-full object-cover sm:h-64 md:h-80"
          />

          <div className="p-5 sm:p-8">

            <p className="text-sm font-semibold text-[#E87961]">
              {crop.category}
            </p>

            <h1 className="mt-2 text-2xl font-bold text-[#293638] sm:text-3xl">
              {crop.name} Growing Guide
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              Learn the basic requirements and practices for growing{" "}
              {crop.name.toLowerCase()} successfully.
            </p>

            <div className="mt-6 rounded-lg bg-[#F1F4F3] p-4 sm:p-5">
              <p className="text-sm text-gray-500">
                Estimated growing duration
              </p>

              <p className="mt-1 text-xl font-bold text-[#176B70]">
                {crop.duration}
              </p>
            </div>

          </div>
        </section>

        {/* Growing requirements and pest information */}
        <section className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">

          {/* Growing requirements */}
          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">

            <h2 className="text-xl font-bold text-[#176B70]">
              Growing Requirements
            </h2>

            <div className="mt-5 space-y-5">

              {information.map((item) => (
                <div key={item.title}>
                  <h3 className="font-semibold text-[#293638]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-gray-600 sm:text-base">
                    {item.value}
                  </p>
                </div>
              ))}

            </div>
          </div>

          {/* Pests and diseases */}
          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">

            <h2 className="text-xl font-bold text-[#176B70]">
              Pests and Diseases
            </h2>

            <div className="mt-5 space-y-5">

              <div>
                <h3 className="font-semibold text-[#293638]">
                  Common Pests
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {crop.pests}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#293638]">
                  Common Diseases
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {crop.diseases}
                </p>
              </div>

              <div className="rounded-lg bg-[#E87961]/10 p-4 sm:p-5">
                <h3 className="font-semibold text-[#293638]">
                  Harvesting
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {crop.harvesting}
                </p>
              </div>

            </div>
          </div>

        </section>

      </main>
    </div>
  );
}

export default CropDetails;
