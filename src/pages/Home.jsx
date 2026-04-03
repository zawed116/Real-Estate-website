import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 

const sliderImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80", // Modern House
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80", // Luxury Villa
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80", // Sea View Flat
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80", // Penthouse
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80", // Farmhouse
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80", // Modern Interior
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80", // Mountain House
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80", // Kitchen/Interior
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80", // Traditional Courtyard
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80"  // Modern Loft
];

// ✅ 16 Properties Unified Data with Agent Details
const propertiesData = [
  { id: 1, title: "Ultra Luxury Villa", price: 35000000, location: "Vasant Vihar, Delhi", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", bhk: "5 BHK Villa", bedrooms: 5, bathrooms: 5, area: "4500 sq.ft", description: "Premium ultra-luxury villa in South Delhi with a private pool and modern architecture.", agent: { name: "Rahul Sharma", phone: "+91 98765 43210", email: "rahul@estate.com", photo: "https://randomuser.me/api/portraits/men/32.jpg" } },
  { id: 2, title: "Sea-Facing Modern Flat", price: 45000000, location: "Bandra West, Mumbai", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80", bhk: "4 BHK Flat", bedrooms: 4, bathrooms: 4, area: "2200 sq.ft", description: "Experience the ultimate sea view from this modern Bandra apartment. Fully furnished.", agent: { name: "Sneha Desai", phone: "+91 87654 32109", email: "sneha@estate.com", photo: "https://randomuser.me/api/portraits/women/44.jpg" } },
  { id: 3, title: "Premium Beach House", price: 20000000, location: "Vagator, Goa", image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80", bhk: "3 BHK House", bedrooms: 3, bathrooms: 3, area: "3000 sq.ft", description: "A gorgeous beach house near Vagator beach. Perfect for vacations and parties.", agent: { name: "Amit Kumar", phone: "+91 76543 21098", email: "amit@estate.com", photo: "https://randomuser.me/api/portraits/men/46.jpg" } },
  { id: 4, title: "Smart Tech Apartment", price: 12000000, location: "Koramangala, Bengaluru", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", bhk: "3 BHK Flat", bedrooms: 3, bathrooms: 2, area: "1500 sq.ft", description: "Fully automated smart home in the IT hub of Bengaluru. Comes with Alexa integration.", agent: { name: "Pooja Singh", phone: "+91 65432 10987", email: "pooja@estate.com", photo: "https://randomuser.me/api/portraits/women/68.jpg" } },
  { id: 5, title: "Cozy Studio Flat", price: 6500000, location: "Koregaon Park, Pune", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80", bhk: "1 BHK Studio", bedrooms: 1, bathrooms: 1, area: "600 sq.ft", description: "Perfect studio apartment for bachelors and students in Pune's premium locality.", agent: { name: "Vikram Patil", phone: "+91 99887 76655", email: "vikram@estate.com", photo: "https://randomuser.me/api/portraits/men/22.jpg" } },
  { id: 6, title: "Royal Penthouse Suite", price: 50000000, location: "Banjara Hills, Hyderabad", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80", bhk: "5 BHK Penthouse", bedrooms: 5, bathrooms: 6, area: "5000 sq.ft", description: "Live like a king in this massive penthouse with a private terrace and city view.", agent: { name: "Anjali Rao", phone: "+91 88776 65544", email: "anjali@estate.com", photo: "https://randomuser.me/api/portraits/women/24.jpg" } },
  { id: 7, title: "Riverside Wooden Cottage", price: 8500000, location: "Munnar, Kerala", image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80", bhk: "2 BHK Cottage", bedrooms: 2, bathrooms: 2, area: "1200 sq.ft", description: "A peaceful riverside wooden cottage surrounded by tea gardens and nature.", agent: { name: "Kiran Menon", phone: "+91 77665 54433", email: "kiran@estate.com", photo: "https://randomuser.me/api/portraits/men/51.jpg" } },
  { id: 8, title: "Spacious Duplex Home", price: 18000000, location: "Noida Sector 150, UP", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", bhk: "4 BHK Duplex", bedrooms: 4, bathrooms: 4, area: "2800 sq.ft", description: "A beautifully designed modern duplex in a gated society with full security.", agent: { name: "Ravi Verma", phone: "+91 66554 43322", email: "ravi@estate.com", photo: "https://randomuser.me/api/portraits/men/61.jpg" } },
  { id: 9, title: "Classic Heritage Mansion", price: 40000000, location: "Civil Lines, Jaipur", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80", bhk: "6 BHK Mansion", bedrooms: 6, bathrooms: 7, area: "8000 sq.ft", description: "A heritage mansion reflecting Rajasthan's royal architecture and culture.", agent: { name: "Meera Rajput", phone: "+91 55443 32211", email: "meera@estate.com", photo: "https://randomuser.me/api/portraits/women/55.jpg" } },
  { id: 10, title: "Minimalist Urban Loft", price: 9500000, location: "SG Highway, Ahmedabad", image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80", bhk: "2 BHK Loft", bedrooms: 2, bathrooms: 2, area: "1100 sq.ft", description: "A stylish urban loft with open spaces, perfect for modern city living.", agent: { name: "Hardik Patel", phone: "+91 91234 56789", email: "hardik@estate.com", photo: "https://randomuser.me/api/portraits/men/11.jpg" } },
  { id: 11, title: "Luxury High-Rise Condo", price: 28000000, location: "Cyber City, Gurgaon", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80", bhk: "4 BHK Condo", bedrooms: 4, bathrooms: 4, area: "3200 sq.ft", description: "High-rise luxury condo providing an amazing view of Gurgaon's skyline.", agent: { name: "Sunil Yadav", phone: "+91 92345 67890", email: "sunil@estate.com", photo: "https://randomuser.me/api/portraits/men/15.jpg" } },
  { id: 12, title: "Eco-Friendly Farmhouse", price: 15000000, location: "ECR, Chennai", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80", bhk: "3 BHK Farmhouse", bedrooms: 3, bathrooms: 3, area: "10000 sq.ft", description: "Large eco-friendly farmhouse near ECR with solar panels and organic gardens.", agent: { name: "Priya Iyer", phone: "+91 93456 78901", email: "priya@estate.com", photo: "https://randomuser.me/api/portraits/women/18.jpg" } },
  { id: 13, title: "Hilltop Mountain Retreat", price: 22000000, location: "Mussoorie, Uttarakhand", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80", bhk: "4 BHK Retreat", bedrooms: 4, bathrooms: 3, area: "3500 sq.ft", description: "Escape the heat in this beautiful hilltop home overlooking the Doon valley.", agent: { name: "Aman Bisht", phone: "+91 94567 89012", email: "aman@estate.com", photo: "https://randomuser.me/api/portraits/men/72.jpg" } },
  { id: 14, title: "Modern Glass House", price: 38000000, location: "Lonavala, Maharashtra", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80", bhk: "4 BHK Villa", bedrooms: 4, bathrooms: 5, area: "4000 sq.ft", description: "Stunning glass architecture offering panoramic views of Lonavala hills.", agent: { name: "Riya Kadam", phone: "+91 95678 90123", email: "riya@estate.com", photo: "https://randomuser.me/api/portraits/women/33.jpg" } },
  { id: 15, title: "Lakeview Luxury Apartment", price: 16000000, location: "Bhopal, Madhya Pradesh", image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80", bhk: "3 BHK Apartment", bedrooms: 3, bathrooms: 3, area: "1800 sq.ft", description: "Breathtaking views of the Upper Lake from your private balcony.", agent: { name: "Dev Sharma", phone: "+91 96789 01234", email: "dev@estate.com", photo: "https://randomuser.me/api/portraits/men/39.jpg" } },
  { id: 16, title: "Traditional Courtyard Home", price: 11000000, location: "Mysuru, Karnataka", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80", bhk: "3 BHK House", bedrooms: 3, bathrooms: 2, area: "2000 sq.ft", description: "A beautifully restored traditional South Indian home with a central courtyard.", agent: { name: "Kavya Gowda", phone: "+91 97890 12345", email: "kavya@estate.com", photo: "https://randomuser.me/api/portraits/women/49.jpg" } }
];

function Home() {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(sliderImages.length - 1);
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        setPrevIndex(prev);
        return (prev + 1) % sliderImages.length;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const closeModal = () => {
    setSelectedProperty(null);
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 relative">
      {/* ===== HERO SECTION ===== */}
      <div className="h-screen relative overflow-hidden bg-black">
        {sliderImages.map((img, i) => {
          const isActive = i === index;
          const isPrev = i === prevIndex;

          return (
            <img
              key={i}
              src={img}
              className={`absolute w-full h-full object-cover origin-center transition-all duration-1000 ease-in-out ${
                isActive
                  ? "opacity-100 scale-100 z-20" 
                  : isPrev
                  ? "opacity-100 scale-100 z-10" 
                  : "opacity-0 scale-0 z-0"      
              }`}
              alt={`Slide ${i + 1}`}
            />
          );
        })}

        <div className="absolute w-full h-full bg-black/40 flex items-center justify-center px-4 z-30">
          <div className="text-center text-white">
            <h1 className="text-2xl md:text-5xl font-bold mb-4 drop-shadow-lg">
              Find Your Dream Home
            </h1>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link to="/properties" className="bg-yellow-400 px-6 py-2 rounded text-black font-semibold hover:bg-yellow-500 transition shadow-md">
                Explore
              </Link>
              <Link to="/contact" className="bg-white text-black px-6 py-2 rounded font-semibold hover:bg-gray-200 transition shadow-md">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ===== PROPERTIES SECTION ===== */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Properties</h2>
          <p className="text-gray-500 mt-2">Discover our hand-picked selection of top real estate</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* YAHAN DEKHO: slice(0,4) lagaya hai taaki Home page pe sirf 4 dikhein */}
          {propertiesData.slice(0, 4).map((property) => (
            <div 
              key={property.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              <div className="relative h-56">
                <img src={property.image} alt={property.location} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded">
                  FOR SALE
                </div>
              </div>

              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">₹{property.price.toLocaleString('en-IN')}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex items-center">
                    <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {property.location}
                  </p>
                  <p className="font-semibold text-gray-700 mb-4">{property.bhk}</p>
                </div>
                
                <button 
                  onClick={() => setSelectedProperty(property)}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2.5 rounded-lg transition-colors mt-auto"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Properties Button */}
        <div className="mt-12 text-center">
          <Link 
            to="/properties" 
            className="inline-block border-2 border-gray-900 text-gray-900 font-bold px-8 py-3 rounded-lg hover:bg-gray-900 hover:text-white transition-colors duration-300"
          >
            View All Properties →
          </Link>
        </div>
      </div>

      {/* ===== POPUP MODAL SECTION ===== */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-fadeIn">
            <button 
              onClick={closeModal}
              className="absolute top-3 right-3 bg-black/50 hover:bg-red-500 text-white p-1.5 rounded-full transition-colors z-10 w-8 h-8 flex items-center justify-center font-bold text-sm backdrop-blur-sm"
            >
              ✕
            </button>

            <img 
              src={selectedProperty.image} 
              alt={selectedProperty.location} 
              className="w-full h-52 object-cover"
            />

            <div className="p-5">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">₹{selectedProperty.price.toLocaleString('en-IN')}</h2>
                  <p className="text-sm text-gray-600 mt-1">{selectedProperty.location}</p>
                </div>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">Available</span>
              </div>

              {/* Sirf Property Specs */}
              <div className="grid grid-cols-3 gap-2 my-4 border-y border-gray-100 py-3">
                <div className="text-center border-r border-gray-100">
                  <p className="text-gray-500 text-xs mb-1">Type</p>
                  <p className="font-bold text-gray-900 text-sm">{selectedProperty.bhk}</p>
                </div>
                <div className="text-center border-r border-gray-100">
                  <p className="text-gray-500 text-xs mb-1">Bed / Bath</p>
                  <p className="font-bold text-gray-900 text-sm">{selectedProperty.bedrooms} / {selectedProperty.bathrooms}</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-500 text-xs mb-1">Area</p>
                  <p className="font-bold text-gray-900 text-sm">{selectedProperty.area}</p>
                </div>
              </div>

              <div className="mb-5">
                <h3 className="font-semibold text-gray-900 mb-1 text-sm">About Property</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{selectedProperty.description}</p>
              </div>

              {/* Action Buttons: Contact Agent par click karte hi /contact par pahuchega */}
              <div className="flex gap-3 mt-4">
                <Link 
                  to="/contact"
                  state={selectedProperty} 
                  className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2.5 rounded-lg transition-colors text-sm flex items-center justify-center"
                >
                  Contact Agent
                </Link>
                <button 
                  onClick={closeModal}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-lg transition-colors text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;