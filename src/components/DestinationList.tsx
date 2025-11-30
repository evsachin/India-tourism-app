import { useState } from "react";
import { Link } from "react-router-dom";
import {destinations} from "../data/destination";
import type { Destination } from "../types/types";

export default function DestinationList() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFav = (id: number) =>
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );

  return (
    <div className="container mx-auto px-4 py-10">

      <h2 className="text-3xl font-bold mb-6">Popular Destinations</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {destinations.map((dest: Destination) => (
          <div key={dest.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4 flex flex-col">

            <img
              src={dest.image}
              alt={dest.name}
              className="rounded-lg h-48 w-full object-cover"
            />

            <h3 className="text-xl font-semibold mt-4">{dest.name}</h3>
            <p className="text-gray-600 mt-2 grow">{dest.description}</p>

            <div className="flex justify-between items-center mt-4">

              <Link
                to={`/destination/${dest.id}`}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                View
              </Link>

              <button
                onClick={() => toggleFav(dest.id)}
                className={`px-3 py-2 rounded-lg text-sm ${
                  favorites.includes(dest.id)
                    ? "bg-red-500 text-white"
                    : "border border-gray-400 text-gray-700"
                }`}
              >
                {favorites.includes(dest.id) ? "Unfavorite" : "Favorite"}
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}
