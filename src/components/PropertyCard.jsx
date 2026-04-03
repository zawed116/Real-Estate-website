import { useState } from "react";
import { Link } from "react-router-dom";

function PropertyCard({ item }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
      
      <div className="relative">
        <img src={item.image} className="h-48 w-full object-cover" />

        {/* ❤️ Wishlist */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-2 right-2 text-2xl"
        >
          {liked ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="p-4">
        <h2 className="text-xl font-bold">{item.title}</h2>
        <p className="text-gray-500">{item.location}</p>
        <p className="font-semibold">₹{item.price}</p>

        <Link
          to={`/property/${item.id}`}
          className="text-blue-500 font-semibold"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}

export default PropertyCard;