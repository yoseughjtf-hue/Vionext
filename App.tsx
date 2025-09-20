import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/About'; // Repurposed for Hero section
import Features from './components/Categories'; // Repurposed for Features section
import HowItWorks from './components/IncomeCategories'; // Repurposed for How It Works
import Testimonials from './components/Testimonials';
import Auth from './components/Progress'; // Repurposed for Auth section
import Footer from './components/Footer';
import UserInfo from './components/UserInfo'; // The personal data page

const App: React.FC = () => {
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegistrationSuccess = () => {
    setIsRegistered(true);
    window.scrollTo(0, 0);
  };

  return (
    <div className="relative overflow-x-hidden transition-colors duration-500">
      <Header />
      {isRegistered ? (
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
           <UserInfo />
        </main>
      ) : (
        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <Testimonials />
          <Auth onRegister={handleRegistrationSuccess} />
        </main>
      )}
      <Footer />
    </div>
  );
};

export default App;