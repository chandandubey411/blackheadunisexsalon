import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

const Home = () => {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative min-h-[calc(100vh-80px)] py-10 px-4 sm:px-10 max-w-7xl mx-auto flex items-center">
                <div className="w-full grid md:grid-cols-2 items-center gap-16">
                    {/* Left Side: Content */}
                    <div className="w-full flex flex-col justify-center space-y-8 fade-in-left order-2 md:order-1 pt-8 md:pt-0">
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <h1 className="font-serif text-6xl md:text-7xl font-bold text-primary leading-tight">
                                    Black Head
                                    <span className="block italic text-accent font-normal text-4xl md:text-5xl mt-3 tracking-wide">Unisex Salon</span>
                                </h1>
                                <p className="text-bodytext text-xl md:text-2xl tracking-wide font-light max-w-lg leading-relaxed">
                                    Premium Hair &amp; Beauty Experience
                                </p>
                            </div>

                            <p className="text-bodytext text-base md:text-lg max-w-lg leading-relaxed font-light border-l-2 border-accent pl-4">
                                Expert styling, vibrant hair coloring, and personalized beauty services designed to elevate your look.
                            </p>

                            <ul className="space-y-3 pt-2">
                                {[
                                    "Expert Hair Coloring",
                                    "Professional Stylists",
                                    "Premium Products"
                                ].map((item, index) => (
                                    <li key={index} className="flex items-center space-x-3 text-bodytext font-medium tracking-wide">
                                        <Star size={18} className="text-accent fill-accent" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <a
                                href="https://wa.me/917011239623"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-3 bg-primary text-white px-8 py-4 text-sm uppercase tracking-wider font-medium border border-transparent transition-all duration-300 hover:bg-white hover:text-primary hover:border-accent hover:scale-105 group"
                            >
                                <span>Book Appointment</span>
                                <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform duration-300" />
                            </a>
                        </div>
                    </div>

                    {/* Right Side: Image */}
                    <div className="w-full relative h-[60vh] md:h-[80vh] rounded-lg shadow-2xl overflow-hidden fade-in-right order-1 md:order-2">
                        {/* Cinematic Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10 pointer-events-none"></div>
                        <img
                            src="/images/gallery1.jpeg"
                            alt="Luxury Salon Interior"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                        />
                    </div>
                </div>
            </section>

            {/* Additional homepage content can go here in the future */}
        </div>
    );
};

export default Home;
