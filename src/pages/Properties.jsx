import { useState } from "react";
import PropertyCard from "../components/PropertyCard";

// Dataset includes 16 properties with BHK and agent details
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

function Properties() {
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(50000000); 

  const filtered = propertiesData.filter(
    (item) =>
      (item.title.toLowerCase().includes(search.toLowerCase()) || 
       item.location.toLowerCase().includes(search.toLowerCase())) &&
      item.price <= maxPrice
  );

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white uppercase tracking-tight">Explore Properties</h1>
        <p className="text-gray-500 mt-2">Find the perfect home that fits your lifestyle and budget.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md mb-10 flex flex-col md:flex-row gap-6 items-center justify-between border border-gray-100 dark:border-gray-700">
        <div className="w-full md:w-1/2 relative">
          <span className="absolute left-3 top-3 text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="Search by name or location..."
            className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white pl-10 pr-4 py-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-widest">Price Range</span>
            <span className="text-sm font-bold text-yellow-500">
              Upto ₹{Number(maxPrice).toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min="5000000"     
            max="50000000"    
            step="1000000"    
            value={maxPrice}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-yellow-400"
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map((item) => (
            <PropertyCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 uppercase">No properties found! 🏡</h2>
        </div>
      )}
    </div>
  );
}

export default Properties;