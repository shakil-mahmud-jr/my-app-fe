import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
  FaCheckCircle,
  FaBuilding,
  FaHeadset,
  FaGlobe,
  FaUser,
  FaEnvelopeOpen,
  FaComments,
  FaLinkedinIn,
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    inquiryType: "general"
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      inquiryType: "general"
    });
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="text-2xl" />,
      title: "Global Headquarters",
      details: ["Singapore Office", "Dubai Trade Center", "New York HQ"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaPhone className="text-2xl" />,
      title: "24/7 Support",
      details: ["+1 (800) 555-TRADE", "+65 6123 4567", "+971 4 123 4567"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: "Email Inquiries",
      details: ["sales@yourbrand.com", "support@yourbrand.com", "customs@yourbrand.com"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaClock className="text-2xl" />,
      title: "Business Hours",
      details: ["24/7 Emergency Support", "Mon-Fri: 9AM-6PM (Local)", "Sat: 10AM-4PM"],
      color: "from-amber-500 to-orange-500"
    }
  ];

  const inquiryTypes = [
    { value: "general", label: "General Inquiry" },
    { value: "sales", label: "Sales & Pricing" },
    { value: "support", label: "Technical Support" },
    { value: "customs", label: "Customs & Logistics" },
    { value: "partnership", label: "Partnership" },
    { value: "other", label: "Other" }
  ];

  const socialMedia = [
    { icon: <FaLinkedinIn />, label: "LinkedIn", color: "hover:bg-blue-600" },
    { icon: <FaTwitter />, label: "Twitter", color: "hover:bg-cyan-500" },
    { icon: <FaFacebookF />, label: "Facebook", color: "hover:bg-blue-700" },
    { icon: <FaInstagram />, label: "Instagram", color: "hover:bg-pink-600" },
    { icon: <FaWhatsapp />, label: "WhatsApp", color: "hover:bg-green-500" }
  ];

  const regionalOffices = [
    { city: "Singapore", region: "APAC", phone: "+65 6123 4567" },
    { city: "Dubai", region: "Middle East", phone: "+971 4 123 4567" },
    { city: "New York", region: "Americas", phone: "+1 212 555 1234" },
    { city: "Rotterdam", region: "Europe", phone: "+31 10 123 4567" },
    { city: "Shanghai", region: "East Asia", phone: "+86 21 1234 5678" },
    { city: "Mumbai", region: "South Asia", phone: "+91 22 1234 5678" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-6">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <FaHeadset className="text-yellow-400" />
              24/7 Global Support
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Get in Touch
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                We're Here to Help
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Have questions about import/export, need product quotes, or want to discuss partnerships?
              Our global team is ready to assist you 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-500/30 transition-all duration-300">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${info.color} rounded-2xl mb-4 text-white`}>
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{info.title}</h3>
                <ul className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <li key={idx} className="text-gray-400 text-sm">{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Regional Offices */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <FaEnvelopeOpen className="text-white text-xl" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">Send Message</h2>
                  <p className="text-gray-400">We'll respond within 24 hours</p>
                </div>
              </div>

              {submitted && (
                <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-xl flex items-center gap-3 animate-fadeIn">
                  <FaCheckCircle className="text-green-400 text-xl" />
                  <div>
                    <p className="text-green-400 font-semibold">Message Sent Successfully!</p>
                    <p className="text-green-400/80 text-sm">We'll contact you shortly.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-400 text-sm font-medium mb-2">
                      <FaUser className="inline mr-2 text-cyan-400" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm font-medium mb-2">
                      <FaEnvelope className="inline mr-2 text-cyan-400" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm font-medium mb-2">
                    <FaComments className="inline mr-2 text-cyan-400" />
                    Inquiry Type *
                  </label>
                  <select
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                  >
                    {inquiryTypes.map((type) => (
                      <option key={type.value} value={type.value} className="bg-gray-800">
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm font-medium mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                    placeholder="Product inquiry or partnership request"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Please provide product details, specifications, quantities, and any other requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3"
                >
                  <FaPaperPlane />
                  Send Message
                </button>
              </form>
            </div>

            {/* Regional Offices & Social */}
            <div className="space-y-8">
              {/* Regional Offices */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                    <FaBuilding className="text-white text-xl" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white">Regional Offices</h2>
                    <p className="text-gray-400">Contact our local teams</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {regionalOffices.map((office, index) => (
                    <div key={index} className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all duration-300">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-bold text-white">{office.city}</h4>
                          <p className="text-gray-400 text-sm">{office.region}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-300 font-medium">{office.phone}</p>
                          <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
                            Local Team →
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <FaGlobe className="text-white text-xl" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white">Connect With Us</h2>
                    <p className="text-gray-400">Follow for updates & insights</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className={`flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 border border-white/10 ${social.color} transition-all duration-300 hover:scale-105 group`}
                    >
                      <div className="text-2xl text-gray-400 group-hover:text-white mb-2">
                        {social.icon}
                      </div>
                      <span className="text-xs text-gray-400 group-hover:text-white font-medium">
                        {social.label}
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <h3 className="text-lg font-bold text-white mb-4">Emergency Contact</h3>
                  <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                    <p className="text-red-400 text-sm">
                      <span className="font-bold">24/7 Emergency Line:</span> For urgent shipment or customs issues
                    </p>
                    <p className="text-white font-bold text-lg mt-2">+1 (800) 555-EMERGENCY</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="py-20 bg-gradient-to-r from-cyan-900/20 to-blue-900/20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Need Immediate Assistance?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Check our FAQ section or chat with our AI assistant for instant answers to common questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1">
                View FAQ
              </button>
              <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300">
                Live Chat Support
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Response Time Info */}
      <section className="py-16 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl mb-4 text-white">
                <FaCheckCircle className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Quick Response</h3>
              <p className="text-gray-400">Average response time: 2 hours</p>
            </div>

            <div className="p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl mb-4 text-white">
                <FaGlobe className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Global Coverage</h3>
              <p className="text-gray-400">Support in 12+ languages</p>
            </div>

            <div className="p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl mb-4 text-white">
                <FaHeadset className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Expert Team</h3>
              <p className="text-gray-400">Trade specialists available 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ContactPage;