import LocationCard from '../components/LocationCard';

const Locations = () => {
    return (
        <div className="w-full">
            {/* Banner */}
            <section className="relative h-[40vh] min-h-[300px] flex items-center fade-in">
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 z-0">
                    <img src="/images/gallery6.jpeg" alt="Locations Banner" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider relative inline-block text-white">
                        Our Locations
                        <div className="absolute w-1/2 h-1 bg-accent bottom-[-10px] left-0"></div>
                    </h1>
                    <p className="mt-6 text-gray-200 max-w-2xl font-light tracking-wide text-lg">
                        Visit our luxurious salons strategically placed in your city for your ultimate convenience and care.
                    </p>
                </div>
            </section>

            {/* Locations Container */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-section lg:bg-transparent">
                <LocationCard
                    title="Mayur Vihar Studio"
                    address="D-1/42 First Floor, Indira Chowk, New Kondli Rd, Block D, Mayur Vihar Phase III, Kondli, Delhi, 110096"
                    phone="+91 7011239623"
                    email="Headblack933@gmail.com"
                    imageSrc="/images/gallery2.jpeg"
                    mapSrc="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.242784795368!2d77.320499!3d28.627944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce4c6326cff6b%3A0xc47ef3a3f5dd1e2c!2sMayur%20Vihar%20Phase%20III%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                />

                <LocationCard
                    title="Indirapuram Studio"
                    address="Shop no 18, GDA Market, Makanpur, Nyay Khand 1, Indirapuram, Ghaziabad, Uttar Pradesh 201014"
                    phone="+91 7011239623"
                    email="Headblack933@gmail.com"
                    imageSrc="/images/gallery3.jpeg"
                    mapSrc="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.956699317208!2d77.3626294!3d28.6305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce550f28a7eef%3A0xb21b19cae6d1c867!2sNyay%20Khand%201%2C%20Indirapuram%2C%20Ghaziabad%2C%20Uttar%20Pradesh%20201014!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                />
            </section>
        </div>
    );
};

export default Locations;
