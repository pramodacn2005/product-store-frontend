import React from 'react';
import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex items-center">
      <span className="text-2xl font-bold text-green-600">Qutos Store</span>
    </Link>
  );
};

export default Logo;
