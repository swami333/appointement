
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 tracking-tight">
        Contact Us on WhatsApp
      </h1>
      <p className="mt-3 text-md sm:text-lg text-gray-500 max-w-xl mx-auto">
        Have a question or want to book an appointment? Reach out to us directly on WhatsApp for a quick response.
      </p>
    </header>
  );
};

export default Header;
