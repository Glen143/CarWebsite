import React from 'react';

const PrimaryButton = ({ label, onClick, type = 'primary', className = '', ...props }) => {
    const baseClasses = "px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 font-medium tracking-wide";
    
    const typeClasses = {
        primary: "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:shadow-lg hover:from-emerald-700 hover:to-emerald-800 focus:ring-emerald-500 shadow-md",
        secondary: "bg-gradient-to-r from-slate-600 to-slate-700 text-white hover:shadow-lg hover:from-slate-700 hover:to-slate-800 focus:ring-slate-500 shadow-md",
        outline: "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white focus:ring-emerald-500 bg-transparent",
        accent: "bg-gradient-to-r from-amber-500 to-amber-600 text-white hover:shadow-lg hover:from-amber-600 hover:to-amber-700 focus:ring-amber-500 shadow-md"
    };

    return (
        <button
            className={`${baseClasses} ${typeClasses[type]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {label}
        </button>
    );
};

export default PrimaryButton;