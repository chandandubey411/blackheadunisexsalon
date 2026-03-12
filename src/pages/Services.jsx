import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import ServiceCard from "../components/ServiceCard";

const ServicesDropdown = ({
  title,
  services,
  isOpen,
  toggleOpen,
  expandedServiceId,
  setExpandedServiceId,
}) => {
  return (
    <div className="mb-8 border border-gray-200 bg-white">
      <button
        onClick={toggleOpen}
        className="w-full flex justify-between items-center p-6 bg-section hover:bg-gray-200 transition-colors focus:outline-none"
      >
        <h2 className="font-serif text-3xl text-primary font-medium tracking-wide">
          {title}
        </h2>
        {isOpen ? (
          <ChevronUp size={28} className="text-accent" />
        ) : (
          <ChevronDown size={28} className="text-accent" />
        )}
      </button>

      <div
        className={`transition-all duration-500 overflow-hidden ${isOpen ? "max-h-[5000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isExpanded={expandedServiceId === service.id}
              onClick={() =>
                setExpandedServiceId(
                  expandedServiceId === service.id ? null : service.id,
                )
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const [openMen, setOpenMen] = useState(true);
  const [openWomen, setOpenWomen] = useState(true);
  const [expandedServiceId, setExpandedServiceId] = useState(null);

  // Dynamic mock data incorporating price, duration, image, and description
  const menServices = [
    {
      id: "m1",
      name: "Haircut",
      price: "Starts at ₹499",
      duration: "30-45 Mins",
      image: "/images/gallery10.jpeg",
      description:
        "Precision cutting techniques tailored to suit your face shape and personal style, including a refreshing hair wash and professional styling.",
    },
    {
      id: "m2",
      name: "Hair Styling",
      price: "Starts at ₹299",
      duration: "20-30 Mins",
      image: "/images/menhairstyle.jpg",
      description:
        "Expert blow-drying and styling using premium products to give your hair volume, texture, and a lasting hold for any occasion.",
    },
    {
      id: "m3",
      name: "Hair Coloring",
      price: "Starts at ₹1299",
      duration: "60-120 Mins",
      image: "/images/haircolor.webp",
      description:
        "Transform your look with vibrant, long-lasting color. From root touch-ups to full global coloring using ammonia-free luxury products.",
    },
    {
      id: "m4",
      name: "Beard Grooming",
      price: "Starts at ₹299",
      duration: "20-30 Mins",
      image: "/images/gallery13.jpeg",
      description:
        "Classic trimming, shaping, and conditioning for a sharp, flawless beard styled exactly to your preference.",
    },
    {
      id: "m5",
      name: "Hair Spa",
      price: "Starts at ₹999",
      duration: "45-60 Mins",
      image: "/images/hairspa.jpg",
      description:
        "Deep conditioning treatment that rejuvenates tired, dry hair providing immense hydration and repairing structural damage.",
    },
    {
      id: "m6",
      name: "Keratin Treatment",
      price: "Starts at ₹2999",
      duration: "120-180 Mins",
      image: "/images/menkertin.avif",
      offer: "Includes Free Consultation",
      description:
        "A smoothing treatment that seals the hair cuticle with a coating of protein that eliminates frizz, and adds softness and shine.",
    },
    {
      id: "m7",
      name: "Facials",
      price: "Starts at ₹999",
      duration: "45-60 Mins",
      image: "/images/menfacial.webp",
      description:
        "Reinvigorate your skin with our customized facials targeting hydration, brightening, or deep cleansing with premium organic products.",
    },
    {
      id: "m8",
      name: "Cleanup",
      price: "Starts at ₹499",
      duration: "30 Mins",
      image: "/images/mencleanup.jpg",
      description:
        "A quick yet effective deep cleansing process to remove dead skin cells, blackheads, and impurities, leaving your skin feeling fresh.",
    },
    {
      id: "m9",
      name: "Manicure",
      price: "Starts at ₹499",
      duration: "30-45 Mins",
      image: "/images/menmenicure.webp",
      description:
        "Luxury nail shaping, cuticle care, and a relaxing hand massage completed with buffing or polish of your choice.",
    },
    {
      id: "m10",
      name: "Pedicure",
      price: "Starts at ₹599",
      duration: "45-60 Mins",
      image: "/images/pedicure.jpg",
      description:
        "Pamper your feet with a soothing soak, exfoliation, cuticle care, deep massage, and precise nail finishing.",
    },
  ];

  const womenServices = [
    {
      id: "w1",
      name: "Haircut",
      price: "Starts at ₹699",
      duration: "45-60 Mins",
      image: "/images/gallery2.jpeg",
      description:
        "Trend-setting haircuts customized by our senior stylists, including wash, deep conditioning, and signature blowout.",
    },
    {
      id: "w2",
      name: "Hair Styling",
      price: "Starts at ₹499",
      duration: "30-45 Mins",
      image: "/images/gallery17.jpeg",
      description:
        "Whether you prefer sleek straight hair, bouncy curls, or an elegant updo, our stylists use premium tools to craft your desired look.",
    },
    {
      id: "w3",
      name: "Hair Coloring",
      price: "Starts at ₹1999",
      duration: "90-180 Mins",
      image: "/images/gallery14.jpeg",
      offer: "Complimentary Post-Color Glaze",
      description:
        "Balayage, partial highlights, ombré, or global color—experience vivid transformations using industry-leading color formulations.",
    },
    {
      id: "w4",
      name: "Hair Smoothening",
      price: "Starts at ₹3999",
      duration: "180-240 Mins",
      image: "/images/gallery19.jpeg",
      description:
        "Permanent straightening solutions that leave your hair gorgeously sleek, manageable, and frizz-free for months.",
    },
    {
      id: "w5",
      name: "Hair Spa",
      price: "Starts at ₹1299",
      duration: "60 Mins",
      image: "/images/womenhairspa.jpg",
      description:
        "Indulgent, multi-step luxury hair spa treatments infusing vital nutrients directly into your scalp and strands for maximum vitality.",
    },
    {
      id: "w6",
      name: "Keratin Treatment",
      price: "Starts at ₹4999",
      duration: "120-180 Mins",
      image: "/images/womenkeratin.jpg",
      description:
        "Restore depleted keratin in your hair, turning dull, damaged locks into incredibly smooth, reflective, and healthy hair.",
    },
    {
      id: "w7",
      name: "Facials",
      price: "Starts at ₹1499",
      duration: "60 Mins",
      image: "/images/womenfacial.jpg",
      description:
        "Advanced skin therapies tailored to your unique skin type utilizing luxurious, clinically proven professional skincare lines.",
    },
    {
      id: "w8",
      name: "Cleanup",
      price: "Starts at ₹799",
      duration: "30-45 Mins",
      image: "/images/womencleanup.webp",
      description:
        "Essential deep cleansing, steaming, and exfoliation to maintain a clear, radiant, and healthy complexion between major treatments.",
    },
    {
      id: "w9",
      name: "Manicure & Pedicure",
      price: "Starts at ₹1299",
      duration: "60-90 Mins",
      image: "/images/womenmenicure.jpeg",
      offer: "Package Deal Available",
      description:
        "The ultimate luxury hand and foot care experience with extended massage, paraffin wax options, and premium gel polish selection.",
    },
    {
      id: "w10",
      name: "Bridal Makeup",
      price: "Upon Consultation",
      duration: "120-180 Mins",
      image: "/images/bridal.png",
      description:
        "Flawless, HD makeup for your special day. Our academy-trained artists ensure your makeup stays impeccable from the ceremony to the reception.",
    },
    {
      id: "w11",
      name: "Party Makeup",
      price: "Starts at ₹1999",
      duration: "60-90 Mins",
      image: "/images/party.jpg",
      description:
        "Glamorous, long-wearing makeup applications perfect for engagements, cocktail parties, and special events tailored to complement your outfit.",
    },
  ];

  return (
    <div className="w-full bg-section min-h-screen">
      {/* Header Banner */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center fade-in">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/gallery5.jpeg"
            alt="Services Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider relative inline-block text-white">
            Our Services
            <div className="absolute w-1/2 h-1 bg-accent bottom-[-10px] left-0"></div>
          </h1>
          <p className="mt-6 text-gray-200 max-w-2xl font-light tracking-wide text-lg">
            Explore our extensive range of premium salon services tailored for
            your perfection.
          </p>
        </div>
      </section>

      {/* Services Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in">
        <ServicesDropdown
          title="Women Services"
          services={womenServices}
          isOpen={openWomen}
          toggleOpen={() => setOpenWomen(!openWomen)}
          expandedServiceId={expandedServiceId}
          setExpandedServiceId={setExpandedServiceId}
        />
        <ServicesDropdown
          title="Men Services"
          services={menServices}
          isOpen={openMen}
          toggleOpen={() => setOpenMen(!openMen)}
          expandedServiceId={expandedServiceId}
          setExpandedServiceId={setExpandedServiceId}
        />
      </section>
    </div>
  );
};

export default Services;
