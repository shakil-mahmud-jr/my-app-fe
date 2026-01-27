import React, { useState, useEffect } from "react";
import {
  FaArrowRight,
  FaStar,
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaCheck,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaPlay,
  FaTrophy,
  FaLeaf,
  FaGlobe,
  FaUsers,
  FaHeart,
  FaQuoteLeft
} from "react-icons/fa";

const LandingPage = () => {
  const [setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <FaShippingFast className="text-2xl" />,
      title: "Fast & Free Delivery",
      description: "Free shipping on all orders with 2-3 day delivery",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      icon: <FaShieldAlt className="text-2xl" />,
      title: "Premium Warranty",
      description: "Lifetime warranty on all premium collections",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: <FaHeadset className="text-2xl" />,
      title: "24/7 Support",
      description: "Dedicated support team available round the clock",
      gradient: "from-violet-500 to-purple-500"
    },
    {
      icon: <FaLeaf className="text-2xl" />,
      title: "Sustainable Materials",
      description: "Eco-friendly materials in every product",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  const testimonials = [
    {
      name: "Alex Morgan",
      role: "Travel Photographer",
      content: "The durability and style of these bags are unmatched. Perfect for my adventures around the globe!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
      location: "New York, NY"
    },
    {
      name: "David Chen",
      role: "Tech Entrepreneur",
      content: "As someone who travels 200+ days a year, these bags are essential. The organization system is brilliant.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      location: "San Francisco, CA"
    },
    {
      name: "Sophia Williams",
      role: "Architecture Student",
      content: "Perfect balance of style and functionality. Fits all my equipment while looking professional.",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
      location: "Chicago, IL"
    }
  ];

  const stats = [
    { number: "50K+", label: "Happy Customers", icon: <FaUsers /> },
    { number: "98%", label: "Satisfaction Rate", icon: <FaHeart /> },
    { number: "150+", label: "Countries Served", icon: <FaGlobe /> },
    { number: "5.0", label: "Average Rating", icon: <FaStar /> }
  ];

  const awards = [
    { name: "Design Excellence 2024", icon: <FaTrophy /> },
    { name: "Sustainable Brand Award", icon: <FaLeaf /> },
    { name: "Customer Choice 2023", icon: <FaUsers /> }
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
        <FaStar
            key={i}
            className={`${i < rating ? "text-amber-400 fill-current" : "text-gray-300"}`}
        />
    ));
  };

  return (
      <div className="min-h-screen bg-white font-sans">
        {/* Modern Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-2xl animate-pulse delay-500"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Content */}
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full px-4 py-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
                  <span className="text-sm font-medium text-white/80">Trusted by 50,000+ professionals worldwide</span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                  Elevate Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mt-2">
                  Everyday Carry
                </span>
                </h1>

                <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
                  Discover premium backpacks engineered for the modern explorer. Where innovative design meets uncompromising quality and sustainability.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button className="group bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3">
                    <span>Explore Collections</span>
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button className="group border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold backdrop-blur-md hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3">
                    <FaPlay className="text-sm" />
                    <span>Watch Story</span>
                  </button>
                </div>

                {/* Social Proof */}
                <div className="pt-8">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex -space-x-3">
                      {[1,2,3,4,5].map(i => (
                          <div key={i} className="w-10 h-10 rounded-full border-2 border-gray-900 bg-gray-700"></div>
                      ))}
                    </div>
                    <div className="text-white/80">
                      <div className="font-semibold">Join 50K+ Satisfied Customers</div>
                      <div className="text-sm">Rated 4.9/5 ★ by industry experts</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Content - Product Preview */}
              <div className="relative">
                <div className="relative w-full aspect-square max-w-lg mx-auto">
                  {/* Main Product Image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl backdrop-blur-sm border border-white/10"></div>

                  {/* Floating Product Cards */}
                  <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-white/10 transform rotate-6">
                    <div className="w-full h-32 bg-gray-700 rounded-xl mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-600 rounded"></div>
                      <div className="h-4 bg-gray-600 rounded w-3/4"></div>
                    </div>
                  </div>

                  <div className="absolute bottom-10 right-10 w-64 h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-white/10 transform -rotate-6">
                    <div className="w-full h-32 bg-gray-700 rounded-xl mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-600 rounded"></div>
                      <div className="h-4 bg-gray-600 rounded w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center gap-2">
              <span className="text-white/60 text-sm font-medium">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                <div className="w-1.5 h-3 bg-white/80 rounded-full mt-2"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                  <div key={index} className="text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl mb-4 text-white">
                      {stat.icon}
                    </div>
                    <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <FaCheck className="text-xs" />
                Why Choose Us
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Designed for the
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                Modern Explorer
              </span>
              </h2>
              <p className="text-xl text-gray-600">
                Every detail crafted with precision to enhance your daily journey and professional life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                  <div key={index} className="group relative p-8 rounded-3xl bg-gradient-to-b from-white to-gray-50 border border-gray-100 hover:border-blue-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100">
                    <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl rotate-45"></div>
                    </div>
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    <div className="pt-6 mt-6 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-blue-600 font-semibold text-sm">Learn more →</span>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* Awards Section */}
        <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <h3 className="text-3xl font-bold mb-4">Award-Winning Design</h3>
                <p className="text-gray-300 max-w-2xl">Recognized globally for innovation and sustainability</p>
              </div>
              <div className="flex flex-wrap gap-6 justify-center">
                {awards.map((award, index) => (
                    <div key={index} className="flex items-center gap-3 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/10">
                      <div className="text-yellow-400">{award.icon}</div>
                      <span className="font-semibold">{award.name}</span>
                    </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <FaHeart className="text-xs" />
                Customer Stories
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Loved by Professionals
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
                Worldwide
              </span>
              </h2>
              <p className="text-xl text-gray-600">
                Join thousands of satisfied customers who trust us for their daily adventures.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                  <div key={index} className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                    <div className="flex items-center gap-4 mb-6">
                      <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-2xl object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                        <p className="text-gray-600 text-sm">{testimonial.role}</p>
                        <p className="text-gray-500 text-xs">{testimonial.location}</p>
                      </div>
                    </div>

                    <div className="flex gap-1 mb-4">
                      {renderStars(testimonial.rating)}
                    </div>

                    <div className="relative">
                      <FaQuoteLeft className="text-gray-200 text-4xl absolute -top-2 -left-2" />
                      <p className="text-gray-700 leading-relaxed italic pl-6">
                        "{testimonial.content}"
                      </p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-100">
                      <div className="text-gray-500 text-sm">
                        Verified Purchase • {testimonial.rating}/5 Rating
                      </div>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>

          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl"></div>
          </div>

          <div className="relative container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold mb-6">
                ✨ Exclusive Offer
              </div>

              <h2 className="text-4xl lg:text-6xl font-bold mb-6">
                Join Our
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Community
              </span>
              </h2>

              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                Subscribe to receive exclusive product launches, premium content, and special offers.
                Plus, get <span className="font-bold text-white">15% off</span> your first order.
              </p>

              <div className="max-w-lg mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                      type="email"
                      placeholder="Enter your email address"
                      className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                  <button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1">
                    Subscribe Now
                  </button>
                </div>

                <p className="text-gray-400 text-sm mt-4">
                  <FaCheck className="inline mr-2 text-green-400" />
                  No spam. Unsubscribe anytime.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-6 mt-12 pt-8 border-t border-white/10">
                {[FaInstagram, FaTwitter, FaLinkedin].map((Icon, index) => (
                    <a
                        key={index}
                        href="#"
                        className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center hover:bg-white/20 transition-all duration-300 hover:scale-110"
                    >
                      <Icon className="text-white" />
                    </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
  );
};

export default LandingPage;