import React from 'react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import LocationBadge from './LocationBadge';

const Header = () => {
    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="max-w-screen-xl mx-auto px-4 py-3">
                <div className="flex flex-col md:flex-row items-center gap-4 w-full md:justify-between">
                    {/* Top row on mobile: Logo + Location */}
                    <div className="flex items-center justify-between w-full md:w-auto md:gap-8">
                        <Logo />
                        {/* Show Location on Mobile next to Logo */}
                        <div className="md:hidden">
                            <LocationBadge />
                        </div>
                    </div>

                    {/* Show Location on Desktop in the middle/left */}
                    <div className="hidden md:block">
                        <LocationBadge />
                    </div>

                    {/* Search Bar: Full width on mobile (new row), Fixed width on desktop */}
                    <div className="w-full md:w-1/2">
                        <SearchBar />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
