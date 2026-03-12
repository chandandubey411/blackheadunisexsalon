import { MapPin, Phone, Mail } from 'lucide-react';

const LocationCard = ({ title, address, phone, email, mapSrc, imageSrc }) => {
    return (
        <div className="bg-white border border-gray-100 shadow-lg overflow-hidden group mb-16 fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Detail Side */}
                <div className="p-8 md:p-12 flex flex-col justify-center order-2 lg:order-1">
                    <h2 className="font-serif text-3xl font-medium text-primary mb-6">{title}</h2>

                    <div className="space-y-6 text-bodytext">
                        <div className="flex items-start group/item">
                            <MapPin size={24} className="text-accent mr-4 mt-1 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                            <p className="leading-relaxed">{address}</p>
                        </div>

                        <div className="flex items-center group/item">
                            <Phone size={24} className="text-accent mr-4 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                            <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-accent transition-colors">{phone}</a>
                        </div>

                        <div className="flex items-center group/item">
                            <Mail size={24} className="text-accent mr-4 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                            <a href={`mailto:${email}`} className="hover:text-accent transition-colors">{email}</a>
                        </div>
                    </div>

                    <hr className="my-6 border-gray-100" />

                    <div className="space-y-4 mb-4">
                        <ul className="space-y-2 text-sm text-bodytext font-medium">
                            <li className="flex items-center space-x-2">
                                <span>⭐</span>
                                <span>4.8+ Rated by Local Clients</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span>💇‍♂️</span>
                                <span>Certified Professional Stylists</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span>🧴</span>
                                <span>Premium Hair & Beauty Products</span>
                            </li>
                        </ul>

                        <p className="text-sm italic text-gray-500 border-l-2 border-accent pl-3 leading-relaxed">
                            "Serving hundreds of satisfied clients with expert hair styling, coloring, and beauty treatments in a premium salon environment."
                        </p>

                        <div className="flex items-center text-sm font-semibold text-primary/90 pt-1">
                            <span className="text-lg mr-2">🕒</span> Mon – Sun : 10:00 AM – 9:00 PM
                        </div>
                    </div>

                    <a
                        href="https://wa.me/917011239623"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-10 inline-block text-center border border-primary text-primary px-8 py-3 text-sm uppercase tracking-widest font-medium hover:bg-primary hover:text-white transition-all duration-300 w-max"
                    >
                        Book Session Here
                    </a>
                </div>

                {/* Media Side (Image & Map) */}
                <div className="relative h-[400px] lg:h-auto order-1 lg:order-2 flex flex-col gap-2 p-2">
                    <div className="h-1/2 w-full overflow-hidden">
                        <img
                            src={imageSrc}
                            alt={title}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    <div className="h-1/2 w-full">
                        <iframe
                            src={mapSrc}
                            className="w-full h-full border-0"
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title={`Map for ${title}`}
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocationCard;
