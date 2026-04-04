import { useState } from "react";
import { Link } from "react-router-dom";

function PropertyCard({ item }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-[1.03] transition-all duration-300 flex flex-col h-full border border-gray-100 dark:border-gray-700">
      
      {/* Property Image Section */}
      <div className="relative overflow-hidden group">
        <img 
          src={item.image} 
          alt={item.title}
          className="h-52 w-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        
        <div className="absolute top-3 left-3 bg-black/70 text-white text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-wider">
          For Sale
        </div>

        {/*Wishlist Button */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-2 right-2 bg-white/80 dark:bg-gray-900/80 p-1.5 rounded-full shadow-md text-xl hover:scale-110 transition"
        >
          {liked ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Property Details Section */}
      <div className="p-5 flex flex-col flex-grow">
        <h2 className="text-lg font-black text-gray-900 dark:text-white truncate uppercase tracking-tighter">
          {item.title}
        </h2>
        
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-3 flex items-center font-medium">
          📍 {item.location}
        </p>

        {/* Price Section */}
        <h3 className="text-xl font-black text-[#1a2238] dark:text-yellow-400">
          ₹{item.price.toLocaleString('en-IN')}
        </h3>

        {/*BHK SECTION (Below Price and Above View Details) */}
        <div className="my-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <p className="text-[#1a2238] dark:text-gray-200 font-bold text-sm bg-gray-50 dark:bg-gray-700/50 px-3 py-1.5 rounded-lg inline-block">
            🏢 {item.bhk}
          </p>
        </div>

        {/* View Details Button */}
        <div className="mt-auto">
          <Link
            to={`/property/${item.id}`}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-[#1a2238] text-center font-black py-3 rounded-xl transition-all uppercase text-[10px] tracking-widest shadow-md block"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;