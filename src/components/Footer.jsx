import { Link } from "react-router-dom";
import { useState } from "react";

function Footer() {
  /* State definition will come here */
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success

  //Handle function will come here
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    // Simulation: will show success after 1.5 seconds
    setTimeout(() => {
      setStatus("success");
      setEmail(""); // Form are clear 

      // Will reset the button to normal after 3 seconds
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    }, 1500);
  };

  return (
    <footer className="bg-[#111827] text-gray-300 dark:bg-gray-950 pt-16 pb-8 px-4 md:px-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* 1. Brand Section */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl bg-yellow-400 p-1 rounded-lg">🏢</span>
            <h2 className="text-2xl font-black text-white tracking-tighter">
              LUXURY<span className="text-yellow-400">NEST</span>
            </h2>
          </Link>
          <p className="text-sm leading-relaxed text-gray-400">
            India's most trusted premium real estate portal. We help you find the perfect nest that matches your lifestyle and luxury needs.
          </p>
          <div className="flex gap-4">
            <span className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all cursor-pointer">f</span>
            <span className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all cursor-pointer">𝕏</span>
            <span className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all cursor-pointer">in</span>
            <span className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all cursor-pointer">ig</span>
          </div>
        </div>

        {/* 2. Quick Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-widest">Navigation</h3>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link to="/" className="hover:text-yellow-400 transition">Home</Link></li>
            <li><Link to="/properties" className="hover:text-yellow-400 transition">All Properties</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400 transition">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400 transition">Contact Support</Link></li>
          </ul>
        </div>

        {/* 3. Popular Locations */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-widest">Popular Cities</h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="hover:text-white cursor-pointer transition">Mumbai, Maharashtra</li>
            <li className="hover:text-white cursor-pointer transition">Delhi, NCR</li>
            <li className="hover:text-white cursor-pointer transition">Ahmedabad, Gujarat</li>
            <li className="hover:text-white cursor-pointer transition">Bengaluru, Karnataka</li>
            <li className="hover:text-white cursor-pointer transition">Goa, Beach Side</li>
          </ul>
        </div>

        {/* 4. Newsletter Section */}
        <div className="space-y-6">
          <h3 className="text-white font-bold text-lg mb-2 uppercase tracking-widest">Subscribe</h3>
          <p className="text-sm text-gray-400">Get the latest luxury property listings right in your inbox.</p>
          
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email Address" 
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
            />
            
            <button 
              type="submit"
              disabled={status === "loading" || status === "success"}
              className={`font-bold py-3 rounded-lg transition-all uppercase text-xs tracking-widest flex items-center justify-center
                ${status === "success" ? "bg-green-500 text-white" : "bg-yellow-400 text-black hover:bg-yellow-500"}
                ${status === "loading" ? "opacity-70 cursor-not-allowed" : ""}
              `}
            >
              {status === "idle" && "Join Now"}
              {status === "loading" && (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                  Sending...
                </span>
              )}
              {status === "success" && "Subscribed! ✓"}
            </button>
          </form>

          {status === "success" && (
            <p className="text-green-400 text-[10px] font-bold uppercase animate-pulse">
              Welcome to the LuxuryNest family!
            </p>
          )}
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="max-w-7xl mx-auto border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
        <p>© 2026 LUXURYNEST REAL ESTATE. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer transition">Terms of Service</span>
          <span className="hover:text-white cursor-pointer transition">Sitemap</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;