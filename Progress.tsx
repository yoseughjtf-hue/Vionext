import React, { useState } from 'react';

interface AuthProps {
  onRegister: () => void;
}

const Auth: React.FC<AuthProps> = ({ onRegister }) => {
  const [isLogin, setIsLogin] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle form validation and API calls here.
    if (!isLogin) {
      onRegister();
    }
  };

  return (
    <section id="signup" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white/70 backdrop-blur-lg rounded-2xl shadow-soft-lg p-8 border border-white/80 animate-fade-in-up">
          <div className="flex border-b-2 border-gray-200 mb-6">
            <button
              onClick={() => setIsLogin(false)}
              className={`w-1/2 py-3 font-bold text-lg transition-colors duration-300 ${!isLogin ? 'text-vionex-header-blue border-b-4 border-vionex-header-blue' : 'text-gray-500'}`}
            >
              Sign Up
            </button>
            <button
              onClick={() => setIsLogin(true)}
              className={`w-1/2 py-3 font-bold text-lg transition-colors duration-300 ${isLogin ? 'text-vionex-header-blue border-b-4 border-vionex-header-blue' : 'text-gray-500'}`}
            >
              Login
            </button>
          </div>
          
          <h2 className="text-3xl font-bold text-center text-vionex-text-dark mb-2">
            {isLogin ? 'Welcome Back!' : 'Create Your Account'}
          </h2>
          <p className="text-center text-vionex-text-dark/70 mb-6">
            {isLogin ? 'Login to continue your journey.' : 'Join Vionex and start earning today.'}
          </p>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-vionex-text-dark mb-1" htmlFor="fullname">Full Name</label>
                <input className="w-full px-4 py-2 border border-vionex-bg-main/50 rounded-lg focus:ring-2 focus:ring-vionex-accent focus:outline-none" type="text" id="fullname" placeholder="John Doe" required />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-vionex-text-dark mb-1" htmlFor="email">Email</label>
              <input className="w-full px-4 py-2 border border-vionex-bg-main/50 rounded-lg focus:ring-2 focus:ring-vionex-accent focus:outline-none" type="email" id="email" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-vionex-text-dark mb-1" htmlFor="password">Password</label>
              <input className="w-full px-4 py-2 border border-vionex-bg-main/50 rounded-lg focus:ring-2 focus:ring-vionex-accent focus:outline-none" type="password" id="password" placeholder="••••••••" required />
            </div>
            <div className="pt-4">
              <button type="submit" className="w-full bg-vionex-accent text-white font-bold py-3 px-6 rounded-lg shadow-soft-lg hover:bg-vionex-text-dark transition-all duration-300 transform hover:scale-105">
                {isLogin ? 'Login' : 'Sign Up Free'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Auth;