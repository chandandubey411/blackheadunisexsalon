import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="inline-block mb-6">
                            <img
                                src="/images/logo.png"
                                alt="Black Head Unisex Salon"
                                className="h-16 md:h-20 w-auto"
                            />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            A beacon of excellence in the beauty industry. Experience unparalleled expertise, personalized service, and transformative power.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:border-accent transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:border-accent transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:border-accent transition-colors">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-serif text-xl font-medium mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link to="/" className="text-gray-400 hover:text-accent transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors">Services</Link></li>
                            <li><Link to="/gallery" className="text-gray-400 hover:text-accent transition-colors">Gallery</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-accent transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Locations */}
                    <div>
                        <h3 className="font-serif text-xl font-medium mb-6">Our Locations</h3>
                        <div className="space-y-6">
                            <div>
                                <p className="font-medium text-accent mb-2">Mayur Vihar Phase III</p>
                                <div className="flex items-start flex-col space-y-2 text-gray-400 text-sm">
                                    <span className="flex items-start"><MapPin size={16} className="mr-2 mt-1 flex-shrink-0" /> D-1/42 First Floor, Indira Chowk, New Kondli Rd</span>
                                </div>
                            </div>
                            <div>
                                <p className="font-medium text-accent mb-2">Indirapuram</p>
                                <div className="flex items-start flex-col space-y-2 text-gray-400 text-sm">
                                    <span className="flex items-start"><MapPin size={16} className="mr-2 mt-1 flex-shrink-0" /> Shop no 18, GDA Market, Makanpur, Nyay Khand 1</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-serif text-xl font-medium mb-6">Get in Touch</h3>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="flex items-center">
                                <Phone size={16} className="mr-3 text-accent" />
                                <a href="tel:+917011239623" className="hover:text-white transition-colors">+91 7011239623</a>
                            </li>
                            <li className="flex items-center">
                                <Phone size={16} className="mr-3 text-accent" />
                                <a href="tel:+917011239623" className="hover:text-white transition-colors">+91 9871950835</a>
                            </li>
                            <li className="flex items-center">
                                <Mail size={16} className="mr-3 text-accent" />
                                <a href="mailto:Headblack933@gmail.com" className="hover:text-white transition-colors">Headblack933@gmail.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 mt-8 text-center md:flex md:justify-between md:text-left">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Black Head Unisex Salon. All rights reserved.
                    </p>
                    <div className="mt-4 md:mt-0 space-x-4 text-sm text-gray-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
