import React from 'react';

const Footer: React.FC = () => {
    const footerLinks = ['Terms of Service', 'Privacy Policy', 'Contact'];
    const socialIcons = ['fa-facebook-f', 'fa-twitter', 'fa-instagram', 'fa-linkedin-in'];

    return (
        <footer className="bg-vionex-header-blue text-white mt-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-8">
                    <h2 className="font-orbitron text-5xl font-bold">Vionex</h2>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 border-t border-b border-white/20 py-8">
                    <div className="flex flex-wrap justify-center space-x-6">
                        {footerLinks.map(link => (
                            <a key={link} href="#" className="text-sm text-white/80 hover:text-white transition-colors duration-300">{link}</a>
                        ))}
                    </div>
                    <div className="flex space-x-6">
                        {socialIcons.map(icon => (
                            <a key={icon} href="#" className="text-white/80 hover:text-white transition-colors duration-300">
                                <i className={`fab ${icon} fa-lg`}></i>
                            </a>
                        ))}
                    </div>
                </div>
                <div className="mt-8 text-center text-sm text-white/60">
                    <p>&copy; {new Date().getFullYear()} Vionex – All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;