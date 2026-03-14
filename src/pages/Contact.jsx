import { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitResult, setSubmitResult] = useState('');

    const onSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);
        setSubmitResult('');
        const formData = new FormData(event.target);

        // Web3Forms access key
        formData.append("access_key", "c0552b46-0c84-477d-9442-f85764d1f271"); // Needs to be provided by user or use a public general one if instructed to use specific email, but wait. Web3forms requires the user to generate an access_key based on their email. I will leave it empty or comment to guide them unless otherwise told.
        // Wait, the user said "the data of form will be sent using web3forms the email is Headblack933@gmail.com".
        // Let me add an instructional comment or a placeholder key, since I can't generate the access key for them without access to their email. For demonstration, I will use a dummy key and add a huge comment to replace it. Actually, the user can replace it later. Let's use a dummy key.
        formData.append("access_key", "5765a034-ce7c-463f-9b2b-62fe76d6c0fd");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setSubmitResult("Form Submitted Successfully");
                event.target.reset();
            } else {
                console.log("Error", data);
                setSubmitResult(data.message);
            }
        } catch (error) {
            setSubmitResult("An error occurred while submitting the form.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full bg-white">
            {/* Banner */}
            <section className="relative h-[40vh] min-h-[300px] flex items-center fade-in">
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 z-0">
                    <img src="/images/gallery8.jpeg" alt="Contact Us Banner" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider relative inline-block text-white">
                        Contact Us
                        <div className="absolute w-1/2 h-1 bg-accent bottom-[-10px] left-0"></div>
                    </h1>
                    <p className="mt-6 text-gray-200 max-w-2xl font-light tracking-wide text-lg">
                        We're here to answer any questions and assist you in booking your perfect salon experience.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Left: Contact Form */}
                    <div className="w-full lg:w-1/2 fade-in">
                        <h2 className="font-serif text-4xl text-primary font-medium mb-8">Send a Message</h2>

                        <form onSubmit={onSubmit} className="space-y-6">
                            {/* Web3Forms required inputs */}
                            <input type="hidden" name="subject" value="New Contact Form Submission - Black Head Unisex Salon" />
                            <input type="hidden" name="from_name" value="Black Head Salon Website" />

                            <div>
                                <label htmlFor="name" className="block text-bodytext text-sm uppercase tracking-widest font-medium mb-2">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    required
                                    className="w-full bg-section border border-gray-200 p-4 focus:outline-none focus:border-accent transition-colors transition-shadow focus:shadow-sm"
                                    placeholder="Your Name"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="phone" className="block text-bodytext text-sm uppercase tracking-widest font-medium mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        id="phone"
                                        required
                                        className="w-full bg-section border border-gray-200 p-4 focus:outline-none focus:border-accent transition-colors transition-shadow focus:shadow-sm"
                                        placeholder="Your Phone Number"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-bodytext text-sm uppercase tracking-widest font-medium mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        required
                                        className="w-full bg-section border border-gray-200 p-4 focus:outline-none focus:border-accent transition-colors transition-shadow focus:shadow-sm"
                                        placeholder="Your Email"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-bodytext text-sm uppercase tracking-widest font-medium mb-2">Your Message</label>
                                <textarea
                                    name="message"
                                    id="message"
                                    rows="5"
                                    required
                                    className="w-full bg-section border border-gray-200 p-4 focus:outline-none focus:border-accent transition-colors transition-shadow focus:shadow-sm resize-none"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-primary text-white w-full py-4 uppercase tracking-widest font-medium hover:bg-accent transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>

                            {submitResult && (
                                <div className={`mt-4 p-4 text-center border ${submitResult.includes('Success') ? 'border-green-200 bg-green-50 text-green-800' : 'border-red-200 bg-red-50 text-red-800'}`}>
                                    {submitResult}
                                </div>
                            )}
                        </form>
                    </div>

                    {/* Right: Map & Contact Info */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-8 fade-in" style={{ animationDelay: '0.2s' }}>
                        <div className="h-[400px] w-full bg-section relative border border-gray-100 p-2">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.242784795368!2d77.320499!3d28.627944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce4c6326cff6b%3A0xc47ef3a3f5dd1e2c!2sMayur%20Vihar%20Phase%20III%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Primary Location Map"
                            ></iframe>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                            <div>
                                <h3 className="font-serif text-2xl font-medium text-primary mb-4 pb-2 border-b border-gray-200 inline-block">Main Studio</h3>
                                <div className="space-y-4 text-bodytext text-sm">
                                    <div className="flex">
                                        <MapPin size={18} className="text-accent mr-3 flex-shrink-0 mt-1" />
                                        <p>D-1/42 First Floor, Indira Chowk, New Kondli Rd, Mayur Vihar Phase III, Delhi</p>
                                    </div>
                                    <div className="flex items-center">
                                        <Phone size={18} className="text-accent mr-3 flex-shrink-0" />
                                        <a href="tel:+917011239623" className="hover:text-accent transition-colors">+91 7011239623</a>
                                    </div>
                                    <div className="flex items-center">
                                        <Phone size={18} className="text-accent mr-3 flex-shrink-0" />
                                        <a href="tel:+917011239623" className="hover:text-accent transition-colors">+91 9871950835</a>
                                    </div>
                                    <div className="flex items-center">
                                        <Mail size={18} className="text-accent mr-3 flex-shrink-0" />
                                        <a href="mailto:Headblack933@gmail.com" className="hover:text-accent transition-colors">Headblack933@gmail.com</a>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-serif text-2xl font-medium text-primary mb-4 pb-2 border-b border-gray-200 inline-block">Hours</h3>
                                <div className="space-y-2 text-bodytext text-sm">
                                    <div className="flex justify-between border-b border-gray-100 pb-2">
                                        <span>Monday - Sunday</span>
                                        <span className="font-medium text-primary">10:00 AM - 9:00 PM</span>
                                    </div>
                                    <div className="flex justify-between pt-2">
                                        <span className="text-accent font-medium uppercase tracking-widest text-xs">Open 7 Days a week</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
