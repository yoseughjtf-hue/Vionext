import React from 'react';

const StepCard: React.FC<{ icon: string, title: string, description: string, step: number, delay: string }> = ({ icon, title, description, step, delay }) => (
    <div className="relative text-center animate-fade-in-up" style={{ animationDelay: delay }}>
        <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full bg-vionex-accent text-white flex items-center justify-center text-4xl shadow-soft-lg">
                <i className={icon}></i>
            </div>
            <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-vionex-text-dark text-white flex items-center justify-center font-bold text-lg border-4 border-white">
                {step}
            </div>
        </div>
        <h3 className="text-2xl font-bold text-vionex-text-dark">{title}</h3>
        <p className="mt-2 text-vionex-text-dark/80 max-w-xs mx-auto">{description}</p>
    </div>
);

const IncomeCategories: React.FC = () => {
    return (
        <section id="how-it-works" className="relative z-10 py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-bold text-vionex-text-dark">Get Started in 3 Simple Steps</h2>
                    <p className="max-w-2xl mx-auto text-lg text-vionex-text-dark/80 mt-4">
                        Your path to online income has never been clearer.
                    </p>
                </div>
                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
                    <div className="absolute top-12 left-0 w-full h-1 bg-vionex-accent/30 hidden md:block">
                        <div className="absolute top-1/2 left-1/4 w-1/2 h-1 bg-vionex-accent/30 border-t-2 border-b-2 border-vionex-accent/50 border-dashed"></div>
                    </div>
                    <StepCard 
                        step={1}
                        icon="fas fa-user-plus" 
                        title="Register on Vionex" 
                        description="Create your free account in just a few clicks to unlock our full suite of AI tools."
                        delay="0ms"
                    />
                    <StepCard 
                        step={2}
                        icon="fas fa-cogs" 
                        title="Access Simplified AI" 
                        description="Explore our guided services and choose the tools that best fit your goals and skills."
                        delay="200ms"
                    />
                    <StepCard 
                        step={3}
                        icon="fas fa-hand-holding-usd" 
                        title="Start Building Income" 
                        description="Apply what you've learned to start your first online project and see the results."
                        delay="400ms"
                    />
                </div>
            </div>
        </section>
    );
};

export default IncomeCategories;