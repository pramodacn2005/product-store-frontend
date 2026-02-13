import React from 'react';

const LocationBadge = () => {
    return (
        <div className="flex flex-col text-sm leading-tight text-gray-700 cursor-pointer hover:text-green-600 transition-colors">
            <span className="text-xs text-gray-500">Deliver to</span>
            <span className="font-bold">Hyderabad</span>
        </div>
    );
};

export default LocationBadge;
