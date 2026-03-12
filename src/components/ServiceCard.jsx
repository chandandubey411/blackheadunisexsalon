import { ChevronRight, Clock, MapPin, IndianRupee } from 'lucide-react';

const ServiceCard = ({ service, isExpanded, onClick }) => {
    return (
        <div
            className={`group bg-white border ${isExpanded ? 'border-accent shadow-xl' : 'border-gray-100 shadow-sm'} hover:shadow-xl hover:border-accent transition-all duration-500 overflow-hidden cursor-pointer flex flex-col`}
            onClick={onClick}
        >
            {/* Header / Basic View */}
            <div className="p-6 flex justify-between items-center relative z-10 bg-white">
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
                <h3 className={`font-serif text-xl font-medium transition-colors duration-300 ${isExpanded ? 'text-accent' : 'text-primary'}`}>
                    {service.name}
                </h3>
                <ChevronRight
                    size={20}
                    className={`transition-all duration-500 ${isExpanded ? 'text-accent rotate-90 transform translate-y-1' : 'text-gray-300 group-hover:text-accent transform group-hover:translate-x-1'}`}
                />
            </div>

            {/* Expandable Detailed View */}
            <div className={`transition-all duration-500 ease-in-out bg-section overflow-hidden ${isExpanded ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                {/* Image */}
                <div className="w-full h-48 overflow-hidden relative">
                    <div className="absolute inset-0 bg-black/20 z-10 transition-opacity group-hover:bg-black/10"></div>
                    <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/images/gallery10.jpeg'; // Fallback
                        }}
                    />
                </div>

                {/* Content Details */}
                <div className="p-6 md:p-8 space-y-6">
                    <p className="text-bodytext text-sm leading-relaxed border-l-2 border-accent pl-3 italic">
                        {service.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="flex items-center text-primary font-medium">
                            <IndianRupee size={16} className="text-accent mr-2" />
                            <span>{service.price}</span>
                        </div>
                        <div className="flex items-center text-bodytext text-sm">
                            <Clock size={16} className="text-accent mr-2" />
                            <span>{service.duration}</span>
                        </div>
                    </div>

                    {service.offer && (
                        <div className="bg-accent/10 border border-accent/20 text-accent font-medium text-xs uppercase tracking-widest p-3 text-center">
                            {service.offer}
                        </div>
                    )}

                    <div className="pt-4 border-t border-gray-200">
                        <a
                            href={`https://wa.me/917011239623?text=Hi! I would like to book an appointment for ${service.name}.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()} // Prevent closing card when clicking button
                            className="block w-full text-center bg-primary text-white py-3 text-sm uppercase tracking-widest font-medium hover:bg-accent hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Book This Service
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;
