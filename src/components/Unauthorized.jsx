import React from 'react';

const Unauthorized = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-red-900 to-gray-900 text-white p-4">
            <div className="text-9xl mb-6">🚫</div>
            <h1 className="text-5xl font-bold mb-4">403 - Unauthorized</h1>
            <p className="text-xl text-gray-300 mb-8">You don't have permission to access this page.</p>
            <a
                href="/"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105"
            >
                Go Back Home
            </a>
        </div>
    );
};

export default Unauthorized;
