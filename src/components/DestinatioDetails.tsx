import { useParams, useNavigate } from "react-router-dom";
import {destinations} from "../data/destination";

export default function DestinationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const destination = destinations.find((d) => d.id === Number(id));

  if (!destination) {
    return (
      <div className="text-center text-2xl text-gray-600 mt-20">
        Destination Not Found
      </div>
    );
  }

  return (
    <div className="w-full">

      {/* Top Banner / Hero */}
      <div
        className="relative h-[300px] md:h-[380px] bg-cover bg-center"
        style={{ backgroundImage: `url(${destination.image})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold drop-shadow-md">
            {destination.name}
          </h1>
          <p className="text-lg mt-3 drop-shadow-md">
            Discover the beauty & charm of this destination.
          </p>
        </div>
      </div>

      {/* Content Container */}
      <div className="max-w-3xl mx-auto px-5 py-10">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 hover:underline mb-6 block"
        >
          ← Back to Destinations
        </button>

        {/* Detail Card */}
        <div className="bg-white shadow-xl rounded-2xl p-6 md:p-8">

          {/* Section Title */}
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            About {destination.name}
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            {destination.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

            {/* Rating */}
            <div className="p-5 bg-blue-50 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Rating</p>
              <p className="text-2xl font-semibold text-blue-600 mt-1">
                ⭐ {destination.rating ?? "N/A"}
              </p>
            </div>

            {/* Best Time */}
            <div className="p-5 bg-green-50 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Best time to visit</p>
              <p className="text-2xl font-semibold text-green-700 mt-1">
                {destination.bestTime ?? "Not available"}
              </p>
            </div>
          </div>

          {/* Book Now Button */}
          <button
            onClick={() =>
              alert(`Booking for ${destination.name} coming soon!`)
            }
            className="mt-10 w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 
            text-white text-lg font-medium shadow-md hover:shadow-lg hover:scale-[1.02] transition"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
