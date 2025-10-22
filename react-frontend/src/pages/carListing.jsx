import React, { useState, useMemo } from 'react';
import { carData } from '../data/carData';
import CarCard from '../components/CarCard';
import PrimaryButton from '../components/PrimaryButton';

const CarListing = ({ onOrder, onHome }) => {
    const [filters, setFilters] = useState({
        type: 'all',
        price: 'all',
        fuelType: 'all',
        condition: 'all',
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('featured');

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const filteredAndSortedCars = useMemo(() => {
        let filtered = carData.filter(car => {
            // Search term filter
            if (searchTerm && !car.model.toLowerCase().includes(searchTerm.toLowerCase())) {
                return false;
            }
            // Type filter
            if (filters.type !== 'all' && car.type !== filters.type) {
                return false;
            }
            // Price filter
            if (filters.price !== 'all') {
                const price = parseInt(car.price.replace(/[$,]/g, ''));
                if (filters.price === 'under50k' && price >= 50000) return false;
                if (filters.price === '50k-100k' && (price < 50000 || price >= 100000)) return false;
                if (filters.price === 'over100k' && price < 100000) return false;
            }
            // Fuel type filter
            if (filters.fuelType !== 'all' && car.fuelType !== filters.fuelType) {
                return false;
            }
            // Condition filter
            if (filters.condition !== 'all' && car.condition !== filters.condition) {
                return false;
            }
            return true;
        });

        // Sorting
        return filtered.sort((a, b) => {
            const priceA = parseInt(a.price.replace(/[$,]/g, ''));
            const priceB = parseInt(b.price.replace(/[$,]/g, ''));
            switch (sortBy) {
                case 'price-asc':
                    return priceA - priceB;
                case 'price-desc':
                    return priceB - priceA;
                case 'year-desc':
                    return parseInt(b.year) - parseInt(a.year);
                case 'featured':
                default:
                    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
            }
        });
    }, [filters, searchTerm, sortBy]);

    const carTypes = [...new Set(carData.map(c => c.type))];
    const fuelTypes = [...new Set(carData.map(c => c.fuelType))];
    const conditions = [...new Set(carData.map(c => c.condition))];

    const FilterInput = ({ name, label, options }) => (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
            <select
                id={name}
                name={name}
                value={filters[name]}
                onChange={handleFilterChange}
                className="w-full bg-white border-gray-300 text-gray-900 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
                <option value="all">All</option>
                {options.map(opt => <option key={opt.value || opt} value={opt.value || opt}>{opt.label || opt}</option>)}
            </select>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800">
            <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="text-center mb-12 pt-16">
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent mb-4">
                        Our Vehicle Inventory
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Explore our hand-picked collection of premium cars. Use the filters to find the perfect match for you.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-1/4 xl:w-1/5">
                        <div className="sticky top-28 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Filters</h3>
                            <div className="space-y-6">
                                <FilterInput name="type" label="Car Type" options={carTypes} />
                                <FilterInput name="price" label="Price Range" options={[
                                    { value: 'under50k', label: 'Under $50,000' },
                                    { value: '50k-100k', label: '$50,000 - $100,000' },
                                    { value: 'over100k', label: 'Over $100,000' },
                                ]} />
                                <FilterInput name="fuelType" label="Fuel Type" options={fuelTypes} />
                                <FilterInput name="condition" label="Condition" options={conditions} />
                                <PrimaryButton label="Reset Filters" onClick={() => setFilters({ type: 'all', price: 'all', fuelType: 'all', condition: 'all' })} type="outline" className="w-full" />
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="w-full lg:w-3/4 xl:w-4/5">
                        {/* Search and Sort */}
                        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-8 flex flex-col md:flex-row items-center gap-4">
                            <div className="relative flex-grow w-full md:w-auto">
                                <input
                                    type="text"
                                    placeholder="Search by model (e.g., Mustang, Model 3...)"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-gray-100 border-gray-300 text-gray-900 rounded-lg pl-10 pr-4 py-2.5 focus:ring-blue-500 focus:border-blue-500 transition"
                                />
                                <svg className="w-5 h-5 text-gray-500 absolute top-1/2 left-3 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                                <label htmlFor="sort" className="text-sm font-medium text-gray-700">Sort by:</label>
                                <select
                                    id="sort"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="bg-white border-gray-300 text-gray-900 rounded-lg px-3 py-2.5 focus:ring-blue-500 focus:border-blue-500 transition"
                                >
                                    <option value="featured">Featured</option>
                                    <option value="price-asc">Price: Low to High</option>
                                    <option value="price-desc">Price: High to Low</option>
                                    <option value="year-desc">Newest</option>
                                </select>
                            </div>
                        </div>

                        {/* Car Grid */}
                        {filteredAndSortedCars.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredAndSortedCars.map(car => (
                                    <CarCard
                                        key={car.id}
                                        car={car}
                                        onOrder={onOrder}
                                        onQuickView={(car) => console.log('Quick view:', car)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Cars Found</h3>
                                <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria.</p>
                                <PrimaryButton
                                    label="Clear All Filters"
                                    onClick={() => {
                                        setFilters({ type: 'all', price: 'all', fuelType: 'all', condition: 'all' });
                                        setSearchTerm('');
                                        setSortBy('featured');
                                    }}
                                    type="primary"
                                />
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default CarListing;