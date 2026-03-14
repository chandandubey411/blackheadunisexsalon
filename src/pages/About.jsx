import { Users, Scissors, Star, GraduationCap } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="flex flex-col items-center text-center p-8 bg-section hover:bg-white border border-transparent hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-accent mb-6 shadow-md">
            <Icon size={32} strokeWidth={1.5} />
        </div>
        <h3 className="font-serif text-2xl font-medium mb-3">{title}</h3>
        <p className="text-bodytext text-sm leading-relaxed">{description}</p>
    </div>
);

const About = () => {
    return (
        <div className="w-full">
            {/* Hero Banner */}
            <section className="relative h-[40vh] min-h-[300px] flex items-center fade-in">
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 z-0">
                    <img src="/images/gallery4.jpeg" alt="About Us Banner" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider relative inline-block text-white">
                        About Black Head Unisex Salon
                        <div className="absolute w-1/2 h-1 bg-accent bottom-[-10px] left-0"></div>
                    </h1>
                </div>
            </section>

            {/* Founder Section */}
            <section className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    {/* Left: Founder Image */}
                    <div className="w-full lg:w-5/12">
                        <div className="relative overflow-hidden group">
                            <img
                                src="/images/owner.jpeg"
                                alt="Sandy Singh, Founder"
                                className="w-full h-auto object-cover grayscale-[20%] group-hover:grayscale-0 smooth-transition scale-100 group-hover:scale-105 duration-700"
                            />
                            <div className="absolute bottom-0 left-0 bg-primary/90 text-white p-6 w-full transform translate-y-2 group-hover:translate-y-0 opacity-90 group-hover:opacity-100 transition-all duration-300">
                                <p className="font-serif text-xl md:text-2xl font-bold">Mr. Sandy Singh</p>
                                <p className="text-accent text-xs uppercase tracking-widest mt-1">Visionary & Founder</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Text Content */}
                    <div className="w-full lg:w-7/12 space-y-6 text-bodytext text-sm md:text-base leading-relaxed">
                        <h2 className="section-heading pb-2 border-b border-gray-200 mb-8 inline-block">Our Journey</h2>

                        <p className="first-letter:text-5xl first-letter:font-serif first-letter:mr-2 first-letter:float-left first-letter:text-accent">
                            Black Head Unisex Salon, founded by the visionary Sandy Singh, has established itself as a beacon of excellence in the beauty industry. From our humble beginnings as a single salon in Indirapuram Ghaziabad, we have blossomed into a renowned brand with multiple branches across Delhi NCR and Mayur Vihar Phase-3. Our journey is marked by a steadfast commitment to quality, creativity, and customer satisfaction.
                        </p>

                        <p>
                            At Black Head Unisex Salon, we specialize in the art of hair coloring, offering a range of services that transform hair into vibrant, personalized works of art. Our team of highly skilled professionals is trained in the latest techniques and trends, ensuring that every client receives a bespoke experience that enhances their natural beauty. Whether you’re looking for subtle highlights or a bold, dramatic change, our experts use top-of-the-line products and innovative methods to achieve stunning results.
                        </p>

                        <p>
                            Our academy is a cornerstone of our brand, dedicated to nurturing the next generation of beauty professionals. We offer comprehensive short-term and long-term courses in hair coloring and makeup, designed to equip students with the skills and knowledge they need to excel in the industry. Our certified programs combine hands-on training with theoretical instruction, providing a well-rounded education that emphasizes both creativity and technical proficiency.
                        </p>

                        <p className="font-serif text-lg text-primary italic border-l-4 border-accent pl-4 my-8">
                            "Black Head Unisex Salon is more than just a salon; it is a community of passionate individuals committed to pushing the boundaries of beauty and style. Join us and experience the unparalleled expertise, personalized service, and transformative power that define our brand. Together, we create beauty that inspires and empowers."
                        </p>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-white py-20 pb-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={Users}
                            title="Our Guests"
                            description="We prioritize your comfort and ensure every visit leaves you feeling refreshed and confident."
                        />
                        <FeatureCard
                            icon={Scissors}
                            title="Our Stylists"
                            description="Highly trained professionals keeping up with global trends to craft your perfect look."
                        />
                        <FeatureCard
                            icon={Star}
                            title="Our Expertise"
                            description="Premium hair coloring and styling tailored individually to complement your natural beauty."
                        />
                        <FeatureCard
                            icon={GraduationCap}
                            title="Our Academy"
                            description="Shaping the future of beauty professional training with comprehensive hands-on courses."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
