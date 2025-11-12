
import React from 'react';
import { WHATSAPP_NUMBER } from './constants';
import Header from './components/Header';
import Button from './components/Button';
import { WhatsAppIcon } from './constants';

const App: React.FC = () => {

  const openWhatsApp = () => {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-xl mx-auto text-center">
        <Header />
        <main className="mt-8 bg-white p-8 sm:p-10 rounded-2xl shadow-lg">
          <p className="text-gray-600 mb-8 text-lg">
            Click the button below to start a conversation with us directly on WhatsApp for any inquiries or to book an appointment.
          </p>
          <div className="max-w-sm mx-auto">
            <Button type="button" onClick={openWhatsApp}>
              <WhatsAppIcon />
              Chat on WhatsApp
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
