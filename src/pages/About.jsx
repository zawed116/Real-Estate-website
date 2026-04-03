import { Link } from "react-router-dom";

function About() {
  return (
    <div className="pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* 1. Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
          About <span className="text-yellow-500">DreamHomes</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          We don't just sell properties; we help you find a place where memories are made. Your journey to the perfect home starts here.
        </p>
      </div>

      {/* 2. Story & Image Section */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
        <div className="flex-1">
          <img 
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80" 
            alt="DreamHomes Office" 
            className="w-full h-[400px] object-cover rounded-2xl shadow-xl border-4 border-white dark:border-gray-800"
          />
        </div>
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Mission & Vision</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
            At <strong>DreamHomes</strong>, our mission is to simplify the real estate process. Whether you are buying your first home, upgrading to a luxury villa, or looking for a modern apartment, we provide a seamless, transparent, and trustworthy experience.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
            We believe that finding a home should be exciting, not stressful. With our network of top-rated properties and expert agents, we ensure you get the best deals in the market without any hidden surprises.
          </p>
        </div>
      </div>

      {/* 3. Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center border border-gray-100 dark:border-gray-700">
          <h3 className="text-4xl font-extrabold text-yellow-500 mb-2">10k+</h3>
          <p className="text-gray-600 dark:text-gray-300 font-semibold">Happy Customers</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center border border-gray-100 dark:border-gray-700">
          <h3 className="text-4xl font-extrabold text-yellow-500 mb-2">500+</h3>
          <p className="text-gray-600 dark:text-gray-300 font-semibold">Premium Properties</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center border border-gray-100 dark:border-gray-700">
          <h3 className="text-4xl font-extrabold text-yellow-500 mb-2">50+</h3>
          <p className="text-gray-600 dark:text-gray-300 font-semibold">Cities Covered</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center border border-gray-100 dark:border-gray-700">
          <h3 className="text-4xl font-extrabold text-yellow-500 mb-2">15+</h3>
          <p className="text-gray-600 dark:text-gray-300 font-semibold">Years of Experience</p>
        </div>
      </div>

      {/* 4. Services / Why Choose Us Section */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Why Choose Us?</h2>
        <p className="text-gray-500 mt-2">The best services in the real estate industry.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {/* Service 1 */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:-translate-y-2 transition-transform duration-300">
          <div className="text-5xl mb-4">🏡</div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Wide Range of Properties</h3>
          <p className="text-gray-600 dark:text-gray-400">
            From affordable studio apartments to ultra-luxury villas and penthouses, we have something for everyone.
          </p>
        </div>
        {/* Service 2 */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:-translate-y-2 transition-transform duration-300">
          <div className="text-5xl mb-4">🤝</div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Expert Agents</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Our verified and highly experienced agents will guide you through every step of the buying or renting process.
          </p>
        </div>
        {/* Service 3 */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:-translate-y-2 transition-transform duration-300">
          <div className="text-5xl mb-4">🔒</div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Transparent Deals</h3>
          <p className="text-gray-600 dark:text-gray-400">
            No hidden charges, no fake promises. We believe in 100% transparency between buyers and sellers.
          </p>
        </div>
      </div>

      {/* 5. Call To Action (CTA) */}
      <div className="bg-yellow-400 rounded-3xl p-10 md:p-16 text-center shadow-xl">
        <h2 className="text-3xl md:text-4xl font-extrabold text-black mb-4">Ready to find your dream home?</h2>
        <p className="text-gray-800 text-lg mb-8 max-w-2xl mx-auto font-medium">
          Browse through our exclusive collection of properties or talk to one of our expert agents today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            to="/properties" 
            className="bg-black hover:bg-gray-800 text-white font-bold py-3.5 px-8 rounded-lg transition-colors text-lg"
          >
            Explore Properties
          </Link>
          <Link 
            to="/contact" 
            className="bg-white hover:bg-gray-100 text-black border-2 border-transparent font-bold py-3.5 px-8 rounded-lg transition-colors text-lg"
          >
            Contact an Agent
          </Link>
        </div>
      </div>

    </div>
  );
}

export default About;