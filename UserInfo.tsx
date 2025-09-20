import React from 'react';
import { countries } from '../constants/countries';

const UserInfo: React.FC = () => {
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, i) => currentYear - i);
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const days = Array.from({ length: 31 }, (_, i) => i + 1);

    return (
        <section id="profile" className="z-10 relative animate-fade-in-up py-12 md:py-16">
            <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-lg rounded-2xl shadow-soft-lg p-6 md:p-10 border border-white/50">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-vionex-text-dark">Welcome to Vionex!</h1>
                    <p className="text-vionex-text-dark/80 mt-2">Complete your profile to get started.</p>
                </div>
                
                <div className="flex flex-col items-center text-center mb-8">
                    <div className="relative mb-4">
                        <img
                            className="h-32 w-32 rounded-full ring-4 ring-offset-4 ring-offset-vionex-bg-main ring-white object-cover shadow-lg"
                            src="https://picsum.photos/id/237/200/200"
                            alt="User profile"
                        />
                        <button className="absolute bottom-0 right-0 bg-vionex-accent h-10 w-10 rounded-full text-white flex items-center justify-center border-4 border-white hover:bg-vionex-header-blue transition-all duration-300 shadow-md transform hover:scale-110">
                            <i className="fas fa-camera"></i>
                        </button>
                    </div>
                </div>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                        <label htmlFor="username" className="block text-sm font-semibold text-vionex-text-dark mb-1">Username</label>
                        <input id="username" type="text" placeholder="e.g., john.doe" className="block w-full bg-white border border-vionex-bg-main/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-vionex-accent sm:text-sm transition" />
                    </div>
                     <div>
                        <label htmlFor="fullname" className="block text-sm font-semibold text-vionex-text-dark mb-1">Full Name</label>
                        <input id="fullname" type="text" placeholder="John Doe" className="block w-full bg-white border border-vionex-bg-main/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-vionex-accent sm:text-sm transition" />
                    </div>
                     <div className="md:col-span-2">
                        <label htmlFor="email" className="block text-sm font-semibold text-vionex-text-dark mb-1">Email Address</label>
                        <input id="email" type="email" placeholder="john.doe@example.com" className="block w-full bg-white border border-vionex-bg-main/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-vionex-accent sm:text-sm transition" />
                    </div>
                    <div>
                        <label htmlFor="country" className="block text-sm font-semibold text-vionex-text-dark mb-1">Country</label>
                        <input list="countries" id="country" name="country" placeholder="Select your country" className="block w-full bg-white border border-vionex-bg-main/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-vionex-accent sm:text-sm transition" />
                        <datalist id="countries">
                            {countries.map((country) => (
                                <option key={country} value={country} />
                            ))}
                        </datalist>
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-vionex-text-dark mb-1">Date of Birth</label>
                        <div className="grid grid-cols-3 gap-3">
                            <select defaultValue="15" className="block w-full bg-white border border-vionex-bg-main/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-vionex-accent sm:text-sm transition">
                                {days.map(day => <option key={day} value={day}>{day}</option>)}
                            </select>
                            <select defaultValue="January" className="block w-full bg-white border border-vionex-bg-main/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-vionex-accent sm:text-sm transition">
                                {months.map(month => <option key={month} value={month}>{month}</option>)}
                            </select>
                            <select defaultValue="1990" className="block w-full bg-white border border-vionex-bg-main/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-vionex-accent sm:text-sm transition">
                                {years.map(year => <option key={year} value={year}>{year}</option>)}
                            </select>
                        </div>
                    </div>
                    
                    <div className="md:col-span-2">
                        <label htmlFor="bio" className="block text-sm font-semibold text-vionex-text-dark mb-1">Short Bio</label>
                        <textarea
                            id="bio"
                            placeholder="Tell us a little about yourself..."
                            className="block w-full h-24 bg-white border border-vionex-bg-main/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-vionex-accent sm:text-sm resize-none transition"
                        ></textarea>
                    </div>
                    <div className="md:col-span-2 text-right mt-4">
                        <button type="button" className="bg-vionex-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-vionex-text-dark transition-all duration-300 shadow-lg transform hover:scale-105">Save & Continue</button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default UserInfo;