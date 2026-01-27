import React from "react";
import {
    FaGlobe,
    FaShieldAlt,
    FaRocket,
    FaUsers,
    FaCheckCircle,
    FaHandshake,
    FaChartLine,
    FaLightbulb,
    FaAward,
    FaBuilding,
    FaHeart,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope
} from "react-icons/fa";

const AboutPage = () => {
    const stats = [
        { number: "10,000+", label: "Products Requested", icon: <FaBuilding /> },
        { number: "150+", label: "Countries Served", icon: <FaGlobe /> },
        { number: "98.5%", label: "Satisfaction Rate", icon: <FaHeart /> },
        { number: "24/7", label: "Global Support", icon: <FaUsers /> }
    ];

    const values = [
        {
            icon: <FaShieldAlt className="text-3xl" />,
            title: "Trust & Security",
            description: "Verified suppliers, secure transactions, and data protection"
        },
        {
            icon: <FaHandshake className="text-3xl" />,
            title: "Partnership",
            description: "Building long-term relationships with buyers and suppliers"
        },
        {
            icon: <FaLightbulb className="text-3xl" />,
            title: "Innovation",
            description: "Continuously improving our platform for better trade experiences"
        },
        {
            icon: <FaChartLine className="text-3xl" />,
            title: "Transparency",
            description: "Clear pricing, real-time tracking, no hidden fees"
        }
    ];

    const processSteps = [
        {
            step: "1",
            title: "Submit Request",
            description: "Upload product photos, specifications, and your requirements",
            icon: "📝"
        },
        {
            step: "2",
            title: "Supplier Matching",
            description: "Our AI matches you with verified global suppliers",
            icon: "🔍"
        },
        {
            step: "3",
            title: "Get Quotes",
            description: "Receive detailed quotes with pricing, MOQ, and lead times",
            icon: "💰"
        },
        {
            step: "4",
            title: "Quality Verification",
            description: "We verify samples and supplier credentials",
            icon: "✅"
        },
        {
            step: "5",
            title: "Secure Transaction",
            description: "Escrow payment and shipment tracking",
            icon: "🚢"
        },
        {
            step: "6",
            title: "Delivery & Support",
            description: "Door-to-door delivery with customs clearance",
            icon: "📦"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-32 pb-20 px-6">
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
                </div>

                <div className="relative container mx-auto max-w-6xl">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            <FaAward className="text-yellow-400" />
                            Global Trade Platform Since 2018
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Connecting Global Markets
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                with Transparency
              </span>
                        </h1>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            We revolutionize how businesses source products globally. Submit product requests,
                            get verified quotes from trusted suppliers, and manage everything in one platform.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-500/30 transition-all duration-300">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-4 text-white">
                                    {stat.icon}
                                </div>
                                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                                <div className="text-gray-400 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Process */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            How It Works
                        </h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Simple, transparent, and efficient process from request to delivery
                        </p>
                    </div>

                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-cyan-500 to-blue-600 hidden lg:block"></div>

                        <div className="space-y-12 lg:space-y-0">
                            {processSteps.map((step, index) => (
                                <div key={index} className={`flex flex-col lg:flex-row items-center ${
                                    index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                                }`}>
                                    {/* Content */}
                                    <div className={`lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                                        <div className="p-8 rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 hover:border-cyan-500/30 transition-all duration-300">
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="text-5xl">{step.icon}</div>
                                                <div>
                                                    <span className="text-sm font-semibold text-cyan-400">Step {step.step}</span>
                                                    <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                                                </div>
                                            </div>
                                            <p className="text-gray-300">{step.description}</p>
                                        </div>
                                    </div>

                                    {/* Timeline dot */}
                                    <div className="relative z-10 my-8 lg:my-0">
                                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg border-4 border-gray-900">
                                            {step.step}
                                        </div>
                                    </div>

                                    {/* Spacer */}
                                    <div className="lg:w-5/12"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-gradient-to-r from-gray-800/50 to-gray-900/50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Our Core Values
                        </h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            The principles that guide everything we do
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <div key={index} className="group p-8 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-500">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl mb-6 text-cyan-400">
                                    {value.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
                                <p className="text-gray-300 leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Presence */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Global Reach
                        </h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Connecting buyers and suppliers across the world
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 text-center">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl mb-6 text-blue-400">
                                <FaGlobe className="text-4xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Global Network</h3>
                            <p className="text-gray-300">
                                Access to verified suppliers in 150+ countries with local expertise and market knowledge.
                            </p>
                        </div>

                        <div className="p-8 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 text-center">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl mb-6 text-green-400">
                                <FaCheckCircle className="text-4xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Quality Assurance</h3>
                            <p className="text-gray-300">
                                Every supplier is vetted and verified. We ensure product quality before shipping.
                            </p>
                        </div>

                        <div className="p-8 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 text-center">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl mb-6 text-cyan-400">
                                <FaShieldAlt className="text-4xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Secure Platform</h3>
                            <p className="text-gray-300">
                                End-to-end encrypted communication, secure payments, and protected transactions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-cyan-900/20 to-blue-900/20">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            <FaRocket className="text-yellow-400" />
                            Ready to Start Trading?
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Join Thousands of Successful
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Global Traders
              </span>
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                            Submit your first product request today and experience seamless global sourcing
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1">
                                Get Started Free
                            </button>
                            <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300">
                                Schedule a Demo
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Info */}
            <section className="py-16 border-t border-white/10">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                                    <FaMapMarkerAlt className="text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">Global Headquarters</h3>
                                    <p className="text-gray-400 text-sm">Singapore • Dubai • New York</p>
                                </div>
                            </div>
                        </div>

                        <div className="text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                                    <FaPhone className="text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">24/7 Support</h3>
                                    <p className="text-gray-400 text-sm">+1 (800) 555-TRADE</p>
                                </div>
                            </div>
                        </div>

                        <div className="text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                                    <FaEnvelope className="text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">Email</h3>
                                    <p className="text-gray-400 text-sm">contact@yourbrand.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;