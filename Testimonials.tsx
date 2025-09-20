import React from 'react';
import type { Testimonial } from '../types';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        stars.push(<i key={i} className={`fa-solid fa-star ${i <= rating ? 'text-yellow-400' : 'text-gray-300'}`}></i>);
    }
    return <div className="flex items-center space-x-1">{stars}</div>;
};

const TestimonialCard: React.FC<{ testimonial: Testimonial; delay: string }> = ({ testimonial, delay }) => (
    <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-soft h-full flex flex-col border border-white/80 animate-fade-in-up" style={{ animationDelay: delay }}>
        <div className="flex-grow mb-4">
            <p className="text-vionex-text-dark/90 text-md relative">
                "{testimonial.feedback}"
            </p>
        </div>
        <div className="flex items-center">
            <img src={testimonial.imgSrc} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-vionex-accent" />
            <div>
                <h4 className="font-bold text-lg text-vionex-text-dark">{testimonial.name}</h4>
                <div className="mt-1">
                    <StarRating rating={testimonial.rating} />
                </div>
            </div>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
    const testimonials: Testimonial[] = [
        { imgSrc: 'https://i.pravatar.cc/150?img=11', name: 'Sarah L.', country: 'Canada', rating: 5, feedback: 'Vionex simplified everything about AI for me. I started earning within my first month. Truly life-changing!' },
        { imgSrc: 'https://i.pravatar.cc/150?img=33', name: 'Maria G.', country: 'Brazil', rating: 4, feedback: 'A great platform with powerful tools. The step-by-step guides are incredibly helpful for beginners like me.' },
        { imgSrc: 'https://i.pravatar.cc/150?img=45', name: 'David C.', country: 'USA', rating: 5, feedback: 'Top-notch tools and a supportive community. Vionex gave me the confidence to build my own online business.' },
    ];

    return (
        <section id="testimonials" className="relative z-10 py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 animate-fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-bold text-vionex-text-dark">Loved by Innovators Worldwide</h2>
                    <p className="max-w-2xl mx-auto text-lg text-vionex-text-dark/80 mt-4">
                        Don't just take our word for it. Here's what our users have to say.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                         <TestimonialCard key={index} testimonial={testimonial} delay={`${index * 150}ms`} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;