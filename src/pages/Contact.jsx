import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Contact() {
  const location = useLocation();
  const property = location.state; // Ye data wahan se aayega jab Modal se click hoga

  // Form Fields aur Success Message ke liye State banayi hai
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSent, setIsSent] = useState(false); // Success message dikhane ke liye

  // Jab property ka data pehli baar load ho, toh message field me default text daal do
  useEffect(() => {
    if (property) {
      setFormData((prev) => ({
        ...prev,
        message: `Hi, I am interested in the ${property.bhk} property located at ${property.location}. Please provide more details.`
      }));
    }
  }, [property]);

  // Input change handle karne ka function
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Form submit (Send button) handle karne ka function
  const handleSubmit = (e) => {
    e.preventDefault(); // Page reload hone se rokta hai
    
    // Yahan aap API call laga sakte ho data send karne ke liye
    // Abhi ke liye hum sirf UI me success dikha rahe hain
    console.log("Sending Data:", formData);

    setIsSent(true); // Success message on karo

    // Form ko dobara clear kardo (Naya form ready ho jayega)
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: property ? `Hi, I am interested in the ${property.bhk} property located at ${property.location}. Please provide more details.` : ""
    });

    // 3 seconds baad success message gayab ho jayega
    setTimeout(() => {
      setIsSent(false);
    }, 3000);
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-6xl mx-auto min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">Contact Us</h1>
        <p className="text-gray-500 mt-2">Get in touch with our experts for your dream home.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Side: Property & Agent Details (Agar Property select ki gayi hai) */}
        <div className="flex-1">
          {property ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-100 dark:border-gray-700 h-full">
              
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Selected Property</h2>
              
              {/* Property Mini Card */}
              <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
                <img 
                  src={property.image} 
                  alt={property.location} 
                  className="w-28 h-24 object-cover rounded-lg shadow-sm" 
                />
                <div className="flex flex-col justify-center">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">{property.bhk || "Property"}</h3>
                  <p className="text-gray-500 text-sm mb-1">{property.location}</p>
                  <p className="font-extrabold text-yellow-500 text-lg">₹{property.price.toLocaleString('en-IN')}</p>
                </div>
              </div>

              {/* Agent Details */}
              {property.agent ? (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your Assigned Agent</h2>
                  <div className="flex items-center gap-4 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-100 dark:border-gray-600">
                    <img 
                      src={property.agent.photo} 
                      alt={property.agent.name} 
                      className="w-16 h-16 rounded-full object-cover border-2 border-yellow-400 shadow-md" 
                    />
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg">{property.agent.name}</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                        📞 {property.agent.phone}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                        ✉️ {property.agent.email}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500">No specific agent assigned. Our support team will assist you.</p>
              )}

            </div>
          ) : (
            // Agar bina property select kiye koi direct /contact par aata hai
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-100 dark:border-gray-700 h-full flex flex-col justify-center text-center">
              <span className="text-4xl mb-4">🏢</span>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">General Inquiry</h2>
              <p className="text-gray-500">You haven't selected a specific property. Fill the form to reach our general support team!</p>
            </div>
          )}
        </div>

        {/* Right Side: Contact Form */}
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-8 border border-gray-100 dark:border-gray-700 relative">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h2>
          
          {/* ✅ Success Message Alert */}
          {isSent && (
            <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center font-bold animate-fadeIn">
              ✅ Message Sent Successfully!
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe" 
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com" 
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+91 98765 63210" 
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
              <textarea 
                rows="4" 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="How can we help you?" 
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className={`w-full font-bold py-3.5 rounded-lg transition-all shadow-md mt-2 ${isSent ? 'bg-green-500 text-white' : 'bg-yellow-400 hover:bg-yellow-500 text-black'}`}
            >
              {isSent ? "Sent! ✓" : "Send Message"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;