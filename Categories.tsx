import React from 'react';

const FeatureCard: React.FC<{ icon: string; title: string; description: string; delay: string }> = ({ icon, title, description, delay }) => (
    <div className="bg-white/60 backdrop-blur-md p-8 rounded-2xl shadow-soft text-center animate-fade-in-up border border-white/80" style={{ animationDelay: delay }}>
        <div className="mb-4 text-vionex-accent text-5xl">
            <i className={icon}></i>
        </div>
        <h3 className="text-2xl font-bold text-vionex-text-dark mb-2">{title}</h3>
        <p className="text-vionex-text-dark/80">{description}</p>
    </div>
);

const TrustBadge: React.FC<{ icon: string; text: string }> = ({ icon, text }) => (
    <div className="flex items-center space-x-3 bg-white/50 backdrop-blur-md px-6 py-3 rounded-full shadow-soft border border-white/70">
        <i className={`${icon} text-vionex-accent text-2xl`}></i>
        <span className="font-semibold text-vionex-text-dark">{text}</span>
    </div>
);

const Features: React.FC = () => {
    const features = [
        { icon: 'fas fa-rocket', title: 'Easy AI Access', description: 'Access a curated suite of the best AI tools, simplified for beginners and experts alike.' },
        { icon: 'fas fa-tasks', title: 'Guided Tools', description: 'Step-by-step tutorials and checklists to ensure you\'re always on the right track.' },
        { icon: 'fas fa-chart-line', title: 'Earn Your First Income', description: 'Discover proven strategies and opportunities to monetize your new AI skills online.' },
    ];

    return (
        <section id="features" className="relative z-10 py-16 md:py-24 bg-white/30 backdrop-blur-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} delay={`${index * 150}ms`} />
                    ))}
                </div>
                <div className="mt-16 flex flex-wrap justify-center gap-6 md:gap-10 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                    <TrustBadge icon="fas fa-shield-alt" text="Secure & Verified" />
                    <TrustBadge icon="fas fa-users" text="Trusted by Thousands" />
                    <TrustBadge icon="fas fa-check-circle" text="Certified Platform" />
                </div>
            </div>
        </section>
    );
};

export default Features;