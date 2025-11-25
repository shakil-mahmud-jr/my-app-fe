import React, { useState, useEffect } from "react";
import { 
  FaSearch, 
  FaUser, 
  FaShoppingBag, 
  FaBars,
  FaTimes,
  FaStar,
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaArrowRight,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterest,
  FaChevronRight,
  FaCheck,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from "react-icons/fa";

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { id: "all", name: "All Products" },
    { id: "backpacks", name: "Backpacks" },
    { id: "laptop-bags", name: "Laptop Bags" },
    { id: "travel", name: "Travel" },
    { id: "accessories", name: "Accessories" }
  ];

  const products = [
    {
      id: 1,
      name: "Urban Explorer Backpack",
      price: "$89.99",
      originalPrice: "$129.99",
      rating: 4.8,
      reviews: 124,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      category: "backpacks",
      featured: true,
      colors: ["#2D3748", "#4A5568", "#718096"],
      tags: ["Waterproof", "Laptop Sleeve", "USB Charging"]
    },
    {
      id: 2,
      name: "Professional Laptop Bag",
      price: "$79.99",
      originalPrice: "$99.99",
      rating: 4.6,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
      category: "laptop-bags",
      featured: true,
      colors: ["#1A365D", "#2D3748", "#4A5568"],
      tags: ["Leather", "Multiple Pockets", "Professional"]
    },
    {
      id: 3,
      name: "Adventure Travel Pack",
      price: "$149.99",
      originalPrice: "$199.99",
      rating: 4.9,
      reviews: 203,
      image: "https://images.unsplash.com/photo-1585916420730-d7f95e942d43?w=400&h=400&fit=crop",
      category: "travel",
      featured: true,
      colors: ["#234E52", "#2C7A7B", "#4FD1C7"],
      tags: ["65L Capacity", "Waterproof", "Hiking"]
    },
    {
      id: 4,
      name: "Minimal Daypack",
      price: "$59.99",
      originalPrice: "$79.99",
      rating: 4.5,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1622560480607-d15b14b959e6?w=400&h=400&fit=crop",
      category: "backpacks",
      colors: ["#744210", "#975A16", "#B7791F"],
      tags: ["Lightweight", "Minimalist", "Everyday Use"]
    },
    {
      id: 5,
      name: "Business Messenger Bag",
      price: "$94.99",
      originalPrice: "$119.99",
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      category: "laptop-bags",
      colors: ["#1A202C", "#2D3748", "#4A5568"],
      tags: ["Vegan Leather", "Organized", "Business"]
    },
    {
      id: 6,
      name: "Hiking Backpack 65L",
      price: "$179.99",
      originalPrice: "$229.99",
      rating: 4.8,
      reviews: 178,
      image: "https://images.unsplash.com/photo-1577733962593-6b106a8d1c75?w=400&h=400&fit=crop",
      category: "travel",
      colors: ["#22543D", "#276749", "#38A169"],
      tags: ["65L", "Outdoor", "Durable"]
    }
  ];

  const features = [
    {
      icon: <FaShippingFast className="text-2xl" />,
      title: "Free Shipping",
      description: "Free shipping on all orders over $50",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaShieldAlt className="text-2xl" />,
      title: "2-Year Warranty",
      description: "Every product comes with 2-year warranty",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaHeadset className="text-2xl" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support",
      gradient: "from-purple-500 to-pink-500"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Travel Blogger",
      content: "The Adventure Travel Pack has been my companion through 15 countries. Durable, comfortable, and incredibly functional!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      verified: true
    },
    {
      name: "Mike Chen",
      role: "Digital Nomad",
      content: "As someone who's always on the move, the Professional Laptop Bag keeps my gear safe and organized. Worth every penny!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      verified: true
    },
    {
      name: "Emily Rodriguez",
      role: "College Student",
      content: "Perfect for campus life! Fits my laptop, books, and more. The design is both stylish and practical.",
      rating: 4,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      verified: true
    }
  ];

  const stats = [
    { number: "50K+", label: "Happy Customers" },
    { number: "100+", label: "Countries Served" },
    { number: "98%", label: "Satisfaction Rate" },
    { number: "24/7", label: "Customer Support" }
  ];

  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(product => product.category === activeCategory);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={`${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"} transition-colors duration-200`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced Header */}
      

      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
        
        <div className="relative container mx-auto px-6 py-32 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Carry Your World in
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Style</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              Discover premium backpacks and bags designed for modern life. Where durability meets elegance, and functionality meets fashion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1 shadow-2xl hover:shadow-3xl flex items-center justify-center">
                Explore Collection 
                <FaArrowRight className="ml-3 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="group bg-white border-2 border-white/30 text-White px-8 py-4 rounded-xl font-semibold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1">
                <span className="flex items-center">
                  Watch Story
                  <svg className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-blue-600">BackpackBang</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine innovative design with premium materials to create bags that last a lifetime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-transparent shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className={`w-20 h-20 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Products Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Featured Collection
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Curated selection of our best-selling bags, designed for every adventure.
            </p>
          </div>

          {/* Enhanced Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:text-blue-600 shadow-sm hover:shadow-md border border-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Enhanced Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {product.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Featured
                    </div>
                  )}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white/90 backdrop-blur-sm text-gray-900 p-3 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200">
                      <FaShoppingBag size={16} />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4 flex space-x-2">
                    {product.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-6 h-6 rounded-full border-2 border-white shadow-md"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {product.tags.map((tag, index) => (
                      <span key={index} className="bg-blue-50 text-blue-600 text-xs px-3 py-1 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center mb-4">
                    <div className="flex space-x-1">
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-gray-600 text-sm ml-2">
                      ({product.reviews} reviews)
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                      <span className="text-lg text-gray-500 line-through">{product.originalPrice}</span>
                    </div>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                      <span>Add to Cart</span>
                      <FaShoppingBag size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button className="group border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center mx-auto">
              View All Products
              <FaChevronRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our customers have to say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                <div className="flex items-start mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-2xl object-cover mr-4 shadow-md"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      {testimonial.verified && (
                        <div className="flex items-center text-green-600 text-sm">
                          <FaCheck className="mr-1" size={12} />
                          Verified
                        </div>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex text-yellow-400 mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-gray-700 leading-relaxed italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Newsletter */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/20 rounded-full -translate-y-36 translate-x-36"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full translate-y-48 -translate-x-48"></div>
        
        <div className="relative container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Join Our Community
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Be the first to know about new collections, exclusive offers, and special events. 
            Plus, get 15% off your first order when you subscribe.
          </p>
          <div className="max-w-md mx-auto flex bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 bg-transparent text-white placeholder-gray-300 focus:outline-none"
            />
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              Subscribe
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-4">
            No spam ever. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Enhanced Footer */}
     
    </div>
  );
};

export default LandingPage;