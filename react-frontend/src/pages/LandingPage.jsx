import React, { useState, useEffect } from "react";
import PrimaryButton from "../components/PrimaryButton";
import FeatureCard from "../components/FeatureCard";
import CarCard from "../components/CarCard";
import SearchBar from "../components/Searchbar";
import '../App.css';
import { carSlides, heroStats, advantages, features, stats, carData } from '../data/carData';

const LandingPage = ({ onExplore, onOrder }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('all');

    // Popular car models data for CarCard components
    // Let's show the first 4 cars as popular cars
    const popularCars = carData.slice(0, 4);

    useEffect(() => {
        const slideInterval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % carSlides.length);
        }, 6000);

        // Trigger animations
        setIsVisible(true);

        return () => clearInterval(slideInterval);
    }, []);

    const handleExploreClick = () => {
        if (onExplore) {
            onExplore();
        } else {
            console.log("Explore clicked");
            document.getElementById('models')?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleOrderClick = (car = null) => {
        if (onOrder) {
            onOrder(car);
        } else {
            console.log("Order clicked", car);
        }
    };

    const handleTestDrive = () => {
        console.log("Schedule test drive");
    };

    const handleFeatureClick = (index) => {
        console.log(`Feature ${index} clicked`);
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
        console.log("Searching for:", term);
    };

    const handleFilter = (filter) => {
        setSelectedFilter(filter);
        console.log("Filtering by:", filter);
    };

    return (
        <div className="bg-gray-50 text-gray-800 min-h-screen w-full">
            {/* New Hero Section */}
            <section id="home" className="w-full bg-white pt-24 pb-12 md:pt-32 md:pb-20">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Text Content */}
                        <div className="text-center lg:text-left">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
                                Find Your <span className="text-blue-600">Next Ride</span>
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8">
                                At Macasa Motors, we provide a curated selection of high-quality vehicles with transparent pricing and exceptional customer service.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <PrimaryButton
                                    label="Explore Our Collection"
                                    onClick={handleExploreClick}
                                    type="primary"
                                    className="px-8 py-3 text-lg font-semibold"
                                />
                                <PrimaryButton
                                    label="Contact Us"
                                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                    type="outline"
                                    className="px-8 py-3 text-lg font-semibold"
                                />
                            </div>
                        </div>

                        {/* Image Content */}
                        <div className="relative">
                            <div className="absolute -inset-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-3xl transform -rotate-3"></div>
                            <img
                                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.1&auto=format&fit=crop&w=1200&q=80"
                                alt="Featured Car"
                                className="relative w-full rounded-2xl shadow-2xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section className="w-full py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">The Macasa Advantage</h2>
                        <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">Why discerning drivers choose us for their next vehicle.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        {advantages.map((advantage, index) => (
                            <div key={index} className="p-6">
                                <div className="text-5xl mb-4">{advantage.icon}</div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{advantage.title}</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {advantage.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Search and Featured Cars Section */}
            <section id="models" className="w-full py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Our Collection
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Browse our curated selection of premium vehicles
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="max-w-4xl mx-auto mb-12">
                        <SearchBar
                            searchTerm={searchTerm}
                            onSearchChange={handleSearch}
                            selectedFilter={selectedFilter}
                            onFilterChange={handleFilter}
                        />
                    </div>

                    {/* Featured Cars Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
                        {popularCars.map((car) => (
                            <CarCard
                                key={car.id}
                                car={car}
                                onOrder={handleOrderClick}
                                onQuickView={(car) => console.log('Quick view:', car)}
                                onCompare={(car) => console.log('Compare:', car)}
                            />
                        ))}
                    </div>

                    {/* View All Button */}
                    <div className="text-center">
                        <PrimaryButton
                            label="View All Vehicles"
                            onClick={handleExploreClick}
                            type="primary"
                            className="px-12 py-4 text-lg"
                        />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="w-full py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Premium Features
                        </h3>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Discover the features that make our vehicles stand out from the competition
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <FeatureCard 
                                key={index}
                                icon={feature.icon}
                                title={feature.title}
                                description={feature.description}
                                onClick={() => handleFeatureClick(index)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="w-full py-24 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            What Our Customers Say
                        </h2>
                        <p className="text-xl text-gray-600" >
                            Hear from our satisfied customers about their Macasa Motors experience.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gray-50 p-8 rounded-2xl">
                            <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
                            <p className="text-gray-600 mb-4 italic">
                                "Amazing service! The team helped me find the perfect car within my budget. Highly recommended!"
                            </p>
                            <div className="font-semibold text-gray-800">- Sarah Johnson</div>
                            <div className="text-sm text-gray-500">Business Owner</div>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl">
                            <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
                            <p className="text-gray-600 mb-4 italic">
                                "The buying process was smooth and transparent. Love my new Tesla Model 3!"
                            </p>
                            <div className="font-semibold text-gray-800">- Mike Chen</div>
                            <div className="text-sm text-gray-500">Software Engineer</div>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl">
                            <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
                            <p className="text-gray-600 mb-4 italic">
                                "Excellent after-sales support. The maintenance team is professional and efficient."
                            </p>
                            <div className="font-semibold text-gray-800">- Emily Davis</div>
                            <div className="text-sm text-gray-500">Marketing Director</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="w-full bg-blue-600 text-white text-center py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-4xl md:text-5xl font-bold mb-6">
                        Ready to Drive Your Dream Car?
                    </h3>
                    <p className="mb-10 text-xl text-cyan-100 max-w-2xl mx-auto">
                        Join thousands of satisfied customers who have found their perfect vehicle with us.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <PrimaryButton
                            label="Browse Inventory"
                            onClick={handleExploreClick}
                            type="secondary"
                        />
                        <PrimaryButton
                            label="Schedule Test Drive"
                            onClick={handleTestDrive}
                            type="outline"
                        />
                        <PrimaryButton
                            label="Contact Sales"
                            onClick={() => console.log('Contact sales')}
                            type="outline"
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="w-full bg-gray-800 text-gray-400 py-12">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Company Info */}
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                    M
                                </div>
                                <span className="text-gray-100 font-bold text-2xl">Macasa Motors</span>
                            </div>
                            <p className="text-gray-400 mb-4 max-w-md">
                                Your trusted partner for premium vehicles. We offer the best selection of cars with exceptional customer service.
                            </p>
                            <div className="flex space-x-4">
                                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                                    <span className="text-white">f</span>
                                </div>
                                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors cursor-pointer">
                                    <span className="text-white">t</span>
                                </div>
                                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors cursor-pointer">
                                    <span className="text-white">i</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-gray-100 font-bold mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                <li><a href="#home" className="hover:text-gray-100 transition-colors">Home</a></li>
                                <li><a href="#models" className="hover:text-gray-100 transition-colors">Models</a></li>
                                <li><a href="#features" className="hover:text-gray-100 transition-colors">Features</a></li>
                                <li><a href="#contact" className="hover:text-gray-100 transition-colors">Contact</a></li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 className="text-gray-100 font-bold mb-4">Contact</h4>
                            <ul className="space-y-2">
                                <li>📞 +63 9051566131</li>
                                <li>✉️ sales@macasamotors.com</li>
                                <li>📍 123 Auto Avenue, Car City</li>
                                <li>🕒 Mon-Sun: 9AM - 8PM</li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-700 mt-8 pt-8 text-center" >
                        <p className="text-sm" id="contact">
                            © 2024 Macasa Motors. All rights reserved. |
                            <a href="#" className="hover:text-gray-100 transition-colors mx-2">Privacy Policy</a> |
                            <a href="#" className="hover:text-gray-100 transition-colors mx-2">Terms of Service</a>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;