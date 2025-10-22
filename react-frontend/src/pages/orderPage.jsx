import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';
import { carData } from '../data/carData';

const carModels = carData.map(car => car.model);
const states = [
    "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
    "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
    "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
    "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
    "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
];

const OrderPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const car = location.state?.car;
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        carModel: '',
        testDrive: 'no',
        preferredDate: '',
        financing: 'not-sure',
        tradeIn: 'no',
        message: '',
        contactMethod: 'email'
    });

    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    // Pre-fill car model if passed as prop
    useEffect(() => {
        if (car) {
            setFormData(prev => ({
                ...prev,
                carModel: car.model
            }));
        }
    }, [car]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const nextStep = () => {
        setCurrentStep(prev => Math.min(prev + 1, 4));
    };

    const prevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        console.log('Order submitted:', formData);
        setIsSubmitting(false);
        setSubmitSuccess(true);
        
        // Here you would typically send the data to your backend
    };

    if (submitSuccess) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full text-center">
                    <div className="bg-gray-800/50 rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-700">
                        <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">Order Confirmed!</h2>
                        <p className="text-lg text-gray-300 mb-2">
                            Thank you for your order, <strong>{formData.fullName}</strong>!
                        </p>
                        <p className="text-gray-400 mb-6">
                            We've received your request for the <strong>{formData.carModel}</strong> and our sales team will contact you within 24 hours.
                        </p>
                        <div className="space-y-4">
                            <PrimaryButton
                                label="Back to Home"
                                onClick={() => navigate('/')}
                                type="primary"
                                className="w-full"
                            />
                            <PrimaryButton
                                label="Browse More Cars"
                                onClick={() => navigate('/listing')}
                                type="outline"
                                className="w-full"
                            />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-4">
                        {car ? `Order ${car.model}` : 'Place Your Order'}
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Complete your purchase in just a few simple steps. Our team is ready to assist you.
                    </p>
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex rounded-full bg-gray-800/50 border border-gray-700 p-1.5">
                        {['Personal Info', 'Vehicle Details', 'Services', 'Review'].map((label, index) => {
                            const step = index + 1;
                            const isActive = currentStep === step;
                            const isCompleted = currentStep > step;
                            return (
                                <div key={step} className="flex-1 text-center">
                                    <button
                                        onClick={() => setCurrentStep(step)}
                                        disabled={step > currentStep && !isCompleted}
                                        className={`w-full px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                                            isActive
                                                ? 'bg-cyan-500 text-white shadow-md'
                                                : isCompleted
                                                ? 'bg-teal-500/50 text-white hover:bg-teal-500/70'
                                                : 'text-gray-400 hover:bg-gray-700/50'
                                        }`}
                                    >
                                        <span className="hidden md:inline">{label}</span>
                                        <span className="md:hidden">{step}</span>
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Order Form */}
                <div className="bg-gray-800/50 rounded-2xl shadow-2xl p-8 border border-gray-700">
                    <form onSubmit={handleSubmit}>
                        {/* Step 1: Personal Information */}
                        {currentStep === 1 && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-4">Personal Information</h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                                            placeholder="(555) 123-4567"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Preferred Contact Method
                                        </label>
                                        <select
                                            name="contactMethod"
                                            value={formData.contactMethod}
                                            onChange={handleChange}
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                        >
                                            <option value="email">Email</option>
                                            <option value="phone">Phone</option>
                                            <option value="text">Text Message</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Street Address
                                        </label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                                            placeholder="123 Main St"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            City
                                        </label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleChange}
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                                            placeholder="New York"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            State
                                        </label>
                                        <select
                                            name="state"
                                            value={formData.state}
                                            onChange={handleChange}
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                        >
                                            <option value="">Select State</option>
                                            {states.map(state => (
                                                <option key={state} value={state}>{state}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            ZIP Code
                                        </label>
                                        <input
                                            type="text"
                                            name="zipCode"
                                            value={formData.zipCode}
                                            onChange={handleChange}
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                                            placeholder="10001"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <PrimaryButton
                                        type="button"
                                        label="Next: Vehicle Details"
                                        onClick={nextStep}
                                        className="px-8"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 2: Vehicle Details */}
                        {currentStep === 2 && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-4">Vehicle Details</h3>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">
                                        Select Vehicle *
                                    </label>
                                    <select
                                        name="carModel"
                                        value={formData.carModel}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                    >
                                        <option value="">Choose a vehicle model</option>
                                        {carModels.map(model => (
                                            <option key={model} value={model}>{model}</option>
                                        ))}
                                    </select>
                                </div>

                                {car && (
                                    <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4">
                                        <h4 className="font-semibold text-cyan-300 mb-2">Selected Vehicle</h4>
                                        <p className="text-white">{car.model} - {car.price}</p>
                                        <p className="text-gray-300 text-sm mt-1">{car.description}</p>
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Financing Interest
                                        </label>
                                        <select
                                            name="financing"
                                            value={formData.financing}
                                            onChange={handleChange}
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                        >
                                            <option value="not-sure">Not Sure Yet</option>
                                            <option value="cash">Paying Cash</option>
                                            <option value="finance">Need Financing</option>
                                            <option value="lease">Interested in Lease</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Trade-In Vehicle
                                        </label>
                                        <select
                                            name="tradeIn"
                                            value={formData.tradeIn}
                                            onChange={handleChange}
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                        >
                                            <option value="no">No Trade-In</option>
                                            <option value="yes">Yes, I have a trade-in</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex justify-between">
                                    <PrimaryButton
                                        type="outline"
                                        label="Back"
                                        onClick={prevStep}
                                    />
                                    <PrimaryButton
                                        type="button"
                                        label="Next: Additional Services"
                                        onClick={nextStep}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 3: Additional Services */}
                        {currentStep === 3 && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-4">Additional Services</h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Schedule Test Drive
                                        </label>
                                        <select
                                            name="testDrive"
                                            value={formData.testDrive}
                                            onChange={handleChange}
                                            className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                        >
                                            <option value="no">No, thanks</option>
                                            <option value="yes">Yes, please schedule a test drive</option>
                                        </select>
                                    </div>

                                    {formData.testDrive === 'yes' && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-400 mb-2">
                                                Preferred Date
                                            </label>
                                            <input
                                                type="date"
                                                name="preferredDate"
                                                value={formData.preferredDate}
                                                onChange={handleChange}
                                                min={new Date().toISOString().split('T')[0]}
                                                className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                            />
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">
                                        Additional Message or Special Requests
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                                        placeholder="Any special requests, questions, or additional information you'd like to share..."
                                    />
                                </div>

                                <div className="flex justify-between">
                                    <PrimaryButton
                                        type="outline"
                                        type="button"
                                        label="Back"
                                        onClick={prevStep}
                                       
                                    />
                                    <PrimaryButton
                                        type="button"
                                        label="Next: Review & Submit"
                                        onClick={nextStep}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 4: Review & Submit */}
                        {currentStep === 4 && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-4">Review Your Order</h3>
                                
                                <div className="bg-gray-900/70 rounded-xl p-6 space-y-4 border border-gray-700">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <h4 className="font-semibold text-gray-400">Personal Information</h4>
                                            <p className="text-gray-300">{formData.fullName}</p>
                                            <p className="text-gray-300">{formData.email}</p>
                                            <p className="text-gray-300">{formData.phone}</p>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-400">Vehicle</h4>
                                            <p className="text-gray-300">{formData.carModel}</p>
                                            <p className="text-gray-300">Financing: {formData.financing}</p>
                                            <p className="text-gray-300">Trade-in: {formData.tradeIn}</p>
                                        </div>
                                    </div>
                                    
                                    {formData.testDrive === 'yes' && (
                                        <div>
                                            <h4 className="font-semibold text-gray-400">Test Drive</h4>
                                            <p className="text-gray-300">Scheduled: {formData.preferredDate || 'Date to be determined'}</p>
                                        </div>
                                    )}
                                    
                                    {formData.message && (
                                        <div>
                                            <h4 className="font-semibold text-gray-400">Additional Notes</h4>
                                            <p className="text-gray-300">{formData.message}</p>
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-between">
                                    <PrimaryButton
                                        type="outline"
                                        label="Back"
                                        onClick={prevStep}
                                        
                                    />
                                    <PrimaryButton
                                        type="submit"
                                        label={isSubmitting ? "Processing..." : "Submit Order"}
                                        disabled={isSubmitting}
                                        className="px-12"
                                    />
                                </div>
                            </div>
                        )}
                    </form>
                </div>

                {/* Support Info */}
                <div className="text-center mt-8 text-gray-400">
                    <p>Need immediate assistance? Call us at <strong>+63 9051566131</strong></p>
                    <p className="text-sm mt-2">Our sales team is available 24/7</p>
                </div>
            </div>
        </div>
    );
};

export default OrderPage;