import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="relative h-[70vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/carousel1.jpg')" }}>
        
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Explore Incredible India 🇮🇳
          </h1>
          <p className="text-xl max-w-2xl mb-6">
            Discover beautiful destinations & plan your next adventure effortlessly.
          </p>

          <Link to="/destinations" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-lg shadow-lg transition">
            Explore Destinations
          </Link>
        </div>
      </section>

      {/* Info Section */}
      <div className="container mx-auto py-10 px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to India Tourism</h2>
        <p className="text-gray-600 text-lg">
          Travel across India and explore its culture, beauty, and diversity.
        </p>
      </div>

    </div>
  );
}
