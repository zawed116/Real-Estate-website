import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 

const sliderImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80", 
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80", 
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80", 
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80", 
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80", 
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80", 
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80", 
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80"   
];

const propertiesData = [
  { id: 1, title: "Ultra Luxury Villa", price: 35000000, location: "Vasant Vihar, Delhi", type: "Villa", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", bhk: "5 BHK Villa", bedrooms: 5, bathrooms: 5, area: "4500 sq.ft", description: "Premium ultra-luxury villa in South Delhi.", agent: { name: "Rahul Sharma", phone: "+91 98765 43210", email: "rahul@estate.com", photo: "https://randomuser.me/api/portraits/men/32.jpg" } },
  { id: 2, title: "Sea-Facing Modern Flat", price: 45000000, location: "Bandra West, Mumbai", type: "Flat", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80", bhk: "4 BHK Flat", bedrooms: 4, bathrooms: 4, area: "2200 sq.ft", description: "Experience ultimate sea view in Mumbai.", agent: { name: "Sneha Desai", phone: "+91 87654 32109", email: "sneha@estate.com", photo: "https://randomuser.me/api/portraits/women/44.jpg" } },
  { id: 3, title: "Premium Beach House", price: 20000000, location: "Vagator, Goa", type: "House", image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80", bhk: "3 BHK House", bedrooms: 3, bathrooms: 3, area: "3000 sq.ft", description: "A gorgeous beach house near Vagator.", agent: { name: "Amit Kumar", phone: "+91 76543 21098", email: "amit@estate.com", photo: "https://randomuser.me/api/portraits/men/46.jpg" } },
  { id: 4, title: "Smart Tech Apartment", price: 12000000, location: "Koramangala, Bengaluru", type: "Flat", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", bhk: "3 BHK Flat", bedrooms: 3, bathrooms: 2, area: "1500 sq.ft", description: "Fully automated smart home.", agent: { name: "Pooja Singh", phone: "+91 65432 10987", email: "pooja@estate.com", photo: "https://randomuser.me/api/portraits/women/68.jpg" } },
  { id: 5, title: "Cozy Studio Flat", price: 6500000, location: "Koregaon Park, Pune", type: "Flat", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80", bhk: "1 BHK Studio", bedrooms: 1, bathrooms: 1, area: "600 sq.ft", description: "Perfect studio apartment for bachelors.", agent: { name: "Vikram Patil", phone: "+91 99887 76655", email: "vikram@estate.com", photo: "https://randomuser.me/api/portraits/men/22.jpg" } },
  { id: 6, title: "Royal Penthouse Suite", price: 50000000, location: "Banjara Hills, Hyderabad", type: "Penthouse", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80", bhk: "5 BHK Penthouse", bedrooms: 5, bathrooms: 6, area: "5000 sq.ft", description: "Live like a king in this massive penthouse.", agent: { name: "Anjali Rao", phone: "+91 88776 65544", email: "anjali@estate.com", photo: "https://randomuser.me/api/portraits/women/24.jpg" } },
  { id: 7, title: "Riverside Wooden Cottage", price: 8500000, location: "Munnar, Kerala", type: "Cottage", image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80", bhk: "2 BHK Cottage", bedrooms: 2, bathrooms: 2, area: "1200 sq.ft", description: "Peaceful riverside wooden cottage.", agent: { name: "Kiran Menon", phone: "+91 77665 54433", email: "kiran@estate.com", photo: "https://randomuser.me/api/portraits/men/51.jpg" } },
  { id: 8, title: "Spacious Duplex Home", price: 18000000, location: "Noida Sector 150, UP", type: "Duplex", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", bhk: "4 BHK Duplex", bedrooms: 4, bathrooms: 4, area: "2800 sq.ft", description: "Modern duplex in a gated society.", agent: { name: "Ravi Verma", phone: "+91 66554 43322", email: "ravi@estate.com", photo: "https://randomuser.me/api/portraits/men/61.jpg" } },
  { id: 9, title: "Classic Heritage Mansion", price: 40000000, location: "Civil Lines, Jaipur", type: "Mansion", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80", bhk: "6 BHK Mansion", bedrooms: 6, bathrooms: 7, area: "8000 sq.ft", description: "A heritage mansion reflecting Jaipur's culture.", agent: { name: "Meera Rajput", phone: "+91 55443 32211", email: "meera@estate.com", photo: "https://randomuser.me/api/portraits/women/55.jpg" } },
  { id: 10, title: "Minimalist Urban Loft", price: 9500000, location: "SG Highway, Ahmedabad", type: "Flat", image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80", bhk: "2 BHK Loft", bedrooms: 2, bathrooms: 2, area: "1100 sq.ft", description: "Stylish urban loft in Ahmedabad.", agent: { name: "Hardik Patel", phone: "+91 91234 56789", email: "hardik@estate.com", photo: "https://randomuser.me/api/portraits/men/11.jpg" } },
  { id: 11, title: "Luxury High-Rise Condo", price: 28000000, location: "Cyber City, Gurgaon", type: "Condo", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80", bhk: "4 BHK Condo", bedrooms: 4, bathrooms: 4, area: "3200 sq.ft", description: "Amazing view of Gurgaon skyline.", agent: { name: "Sunil Yadav", phone: "+91 92345 67890", email: "sunil@estate.com", photo: "https://randomuser.me/api/portraits/men/15.jpg" } },
  { id: 12, title: "Eco-Friendly Farmhouse", price: 15000000, location: "ECR, Chennai", type: "House", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80", bhk: "3 BHK Farmhouse", bedrooms: 3, bathrooms: 3, area: "10000 sq.ft", description: "Large eco-friendly farmhouse.", agent: { name: "Priya Iyer", phone: "+91 93456 78901", email: "priya@estate.com", photo: "https://randomuser.me/api/portraits/women/18.jpg" } },
  { id: 13, title: "Hilltop Mountain Retreat", price: 22000000, location: "Mussoorie, Uttarakhand", type: "Villa", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80", bhk: "4 BHK Retreat", bedrooms: 4, bathrooms: 3, area: "3500 sq.ft", description: "Overlooking the beautiful Doon valley.", agent: { name: "Aman Bisht", phone: "+91 94567 89012", email: "aman@estate.com", photo: "https://randomuser.me/api/portraits/men/72.jpg" } },
  { id: 14, title: "Modern Glass House", price: 38000000, location: "Lonavala, Maharashtra", type: "Villa", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", bhk: "4 BHK Villa", bedrooms: 4, bathrooms: 5, area: "4000 sq.ft", description: "Glass architecture with panoramic views.", agent: { name: "Riya Kadam", phone: "+91 95678 90123", email: "riya@estate.com", photo: "https://randomuser.me/api/portraits/women/33.jpg" } },
  { id: 15, title: "Lakeview Luxury Apartment", price: 16000000, location: "Bhopal, Madhya Pradesh", type: "Flat", image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80", bhk: "3 BHK Apartment", bedrooms: 3, bathrooms: 3, area: "1800 sq.ft", description: "Views of the Upper Lake from balcony.", agent: { name: "Dev Sharma", phone: "+91 96789 01234", email: "dev@estate.com", photo: "https://randomuser.me/api/portraits/men/39.jpg" } },
  { id: 16, title: "Traditional Courtyard Home", price: 11000000, location: "Mysuru, Karnataka", type: "House", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80", bhk: "3 BHK House", bedrooms: 3, bathrooms: 2, area: "2000 sq.ft", description: "Traditional home with central courtyard.", agent: { name: "Kavya Gowda", phone: "+91 97890 12345", email: "kavya@estate.com", photo: "https://randomuser.me/api/portraits/women/49.jpg" } }
];

function Home() {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(sliderImages.length - 1);
  const [selectedProperty, setSelectedProperty] = useState(null);

  // SEARCH STATES
  const [searchLocation, setSearchLocation] = useState("");
  const [searchType, setSearchType] = useState("All Types");
  const [filteredProperties, setFilteredProperties] = useState(propertiesData.slice(0, 4));

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        setPrevIndex(prev);
        return (prev + 1) % sliderImages.length;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // SEARCH LOGIC: Filter function to update cards based on search
  const handleSearch = () => {
    const results = propertiesData.filter((property) => {
      const matchesLocation = property.location.toLowerCase().includes(searchLocation.toLowerCase());
      const matchesType = searchType === "All Types" || property.type === searchType;
      return matchesLocation && matchesType;
    });
    setFilteredProperties(results);
  };

  const closeModal = () => setSelectedProperty(null);

  return (
    <div className="w-full min-h-screen bg-gray-50 relative">
      {/* HERO SECTION */}
      <div className="h-[90vh] relative overflow-hidden bg-black">
        {sliderImages.map((img, i) => (
          <img
            key={i}
            src={img}
            className={`absolute w-full h-full object-cover origin-center transition-all duration-1000 ease-in-out ${
              i === index ? "opacity-100 scale-100 z-20" : i === prevIndex ? "opacity-100 scale-100 z-10" : "opacity-0 z-0"      
            }`}
            alt="Hero"
          />
        ))}
        <div className="absolute w-full h-full bg-black/40 flex items-center justify-center px-4 z-30 text-center">
          <div className="text-white">
            <h1 className="text-3xl md:text-6xl font-bold mb-4 drop-shadow-lg uppercase tracking-tight">Find Your Luxury Nest</h1>
            <p className="text-lg md:text-xl mb-8 font-medium">Premium properties in India's most iconic locations.</p>
            <div className="flex justify-center">
              <Link to="/properties" className="bg-yellow-400 px-8 py-3 rounded text-black font-semibold hover:bg-yellow-500 transition shadow-md">Explore All</Link>
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH BAR SECTION (Vikalp) */}
      <div className="max-w-5xl mx-auto -mt-16 relative z-40 px-4">
        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-4 border border-gray-700">
          <div className="flex-1">
            <label className="text-xs font-bold text-gray-400 uppercase">Location</label>
            <input 
              type="text" 
              placeholder="Where do you want to live?" 
              className="w-full mt-1 bg-transparent text-white outline-none font-semibold p-2 border-b border-gray-600"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
            />
          </div>
          <div className="flex-1 md:border-l border-gray-600 md:pl-4">
            <label className="text-xs font-bold text-gray-400 uppercase">Property Type</label>
            <select 
              className="w-full mt-1 bg-transparent text-white outline-none font-semibold cursor-pointer p-2"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="All Types" className="text-black">All Types</option>
              <option value="Villa" className="text-black">Villa</option>
              <option value="Flat" className="text-black">Flat</option>
              <option value="House" className="text-black">House</option>
              <option value="Penthouse" className="text-black">Penthouse</option>
            </select>
          </div>
          <button onClick={handleSearch} className="bg-yellow-400 text-black px-10 py-4 rounded-xl font-bold hover:bg-yellow-500 transition shadow-lg">Search Now</button>
        </div>
      </div>

      {/* PROPERTIES SECTION */}
      <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 uppercase">Featured Properties</h2>
          <p className="text-gray-500 mt-2 font-medium">Discover our hand-picked selection</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col border border-gray-100">
                <div className="relative h-56">
                  <img src={property.image} alt={property.location} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded">FOR SALE</div>
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">₹{property.price.toLocaleString('en-IN')}</h3>
                    <p className="text-gray-600 text-sm mb-4 truncate">📍 {property.location}</p>
                    <p className="font-semibold text-gray-700 mb-4">{property.bhk}</p>
                  </div>
                  <button onClick={() => setSelectedProperty(property)} className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2.5 rounded-lg transition-colors mt-auto">View Details</button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-400 text-xl font-bold">No Properties Found 🏡</div>
          )}
        </div>
      </div>

      {/* POPUP MODAL SECTION */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-fadeIn">
            <button onClick={closeModal} className="absolute top-3 right-3 bg-black/50 hover:bg-red-500 text-white p-1.5 rounded-full transition-colors z-10 w-8 h-8 flex items-center justify-center font-bold text-sm">✕</button>
            <img src={selectedProperty.image} className="w-full h-52 object-cover" alt="Property" />
            <div className="p-5">
              <div className="flex justify-between items-start mb-3 text-gray-900">
                <div>
                  <h2 className="text-2xl font-bold">₹{selectedProperty.price.toLocaleString('en-IN')}</h2>
                  <p className="text-sm text-gray-600 mt-1">{selectedProperty.location}</p>
                </div>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">Available</span>
              </div>
              <div className="grid grid-cols-3 gap-2 my-4 border-y border-gray-100 py-3 text-gray-900">
                <div className="text-center border-r"><p className="text-gray-500 text-xs">Type</p><p className="font-bold text-sm">{selectedProperty.bhk}</p></div>
                <div className="text-center border-r"><p className="text-gray-500 text-xs">Bed/Bath</p><p className="font-bold text-sm">{selectedProperty.bedrooms}/{selectedProperty.bathrooms}</p></div>
                <div className="text-center"><p className="text-gray-500 text-xs">Area</p><p className="font-bold text-sm">{selectedProperty.area}</p></div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{selectedProperty.description}</p>
              <div className="flex gap-3">
                <Link to="/contact" state={selectedProperty} className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2.5 rounded-lg text-center text-sm">Contact Agent</Link>
                <button onClick={closeModal} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-lg text-sm">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;