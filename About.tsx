import React from 'react';

const Hero: React.FC = () => {
    return (
        <section id="home" className="relative text-center py-24 sm:py-32 md:py-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="animate-fade-in-up">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-vionex-text-dark leading-tight">
                        Simplify AI. Start Your Journey to Online Income with Vionex.
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-vionex-text-dark/80">
                        One platform that makes AI tools easy, accessible, and profitable.
                    </p>
                </div>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <a href="#signup" className="w-full sm:w-auto bg-vionex-accent text-white font-bold py-3 px-8 rounded-lg shadow-soft-lg hover:bg-vionex-text-dark transition-all duration-300 transform hover:scale-105">
                        Sign Up Free
                    </a>
                    <a href="#features" className="w-full sm:w-auto bg-transparent text-vionex-text-dark font-bold py-3 px-8 rounded-lg border-2 border-vionex-header-blue hover:bg-vionex-header-blue hover:text-white transition-all duration-300">
                        Learn More
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;