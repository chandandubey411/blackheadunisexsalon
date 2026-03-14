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
  isSub = false,
}) => {
  return (
    <div className={`border bg-white ${isSub ? 'border-gray-100 mb-4 shadow-sm' : 'border-gray-200 mb-8'}`}>
      <button
        onClick={toggleOpen}
        className={`w-full flex justify-between items-center transition-colors focus:outline-none ${isSub ? 'p-5 bg-gray-50 hover:bg-gray-100' : 'p-6 bg-section hover:bg-gray-200'}`}
      >
        <h2 className={`font-serif font-medium tracking-wide ${isSub ? 'text-2xl text-primary/90' : 'text-3xl md:text-4xl text-primary'}`}>
          {title}
        </h2>
        {isOpen ? (
          <ChevronUp size={isSub ? 24 : 32} className="text-accent" />
        ) : (
          <ChevronDown size={isSub ? 24 : 32} className="text-accent" />
        )}
      </button>

      <div
        className={`transition-all duration-500 overflow-hidden ${isOpen ? "max-h-[5000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start ${isSub ? 'p-6 bg-white' : 'p-8'}`}>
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
  const [openHair, setOpenHair] = useState(true);
  const [openBeard, setOpenBeard] = useState(false);
  const [openSkin, setOpenSkin] = useState(false);
  const [openHandFoot, setOpenHandFoot] = useState(false);
  const [openPremium, setOpenPremium] = useState(false);
  const [openWomenHair, setOpenWomenHair] = useState(true);
  const [openWomenSkin, setOpenWomenSkin] = useState(false);
  const [openWomenMakeup, setOpenWomenMakeup] = useState(false);
  const [openWomenHandFoot, setOpenWomenHandFoot] = useState(false);
  const [openWomenBeauty, setOpenWomenBeauty] = useState(false);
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

  const womenHairServices = [
    {
      id: "wh1",
      name: "Haircut",
      duration: "45-60 Mins",
      image: "/images/gallery2.jpeg",
      description: "Trend-setting haircuts customized by our senior stylists, including wash, deep conditioning, and signature blowout.",
    },
    {
      id: "wh2",
      name: "Hair Styling",
      duration: "30-45 Mins",
      image: "/images/gallery17.jpeg",
      description: "Whether you prefer sleek straight hair, bouncy curls, or an elegant updo, our stylists use premium tools to craft your desired look.",
    },
    {
      id: "wh3",
      name: "Global Hair Color",
      duration: "90-120 Mins",
      image: "/images/gallery14.jpeg",
      description: "Complete hair color transformation using luxury tint formulas that provide intense shine and 100% gray coverage.",
    },
    {
      id: "wh4",
      name: "Hair Smoothening",
      duration: "180-240 Mins",
      image: "/images/gallery19.jpeg",
      description: "Permanent straightening solutions that leave your hair gorgeously sleek, manageable, and frizz-free for months.",
    },
    {
      id: "wh5",
      name: "Hair Spa",
      duration: "60 Mins",
      image: "/images/womenhairspa.jpg",
      description: "Indulgent, multi-step luxury hair spa treatments infusing vital nutrients directly into your scalp and strands for maximum vitality.",
    },
    {
      id: "wh6",
      name: "Keratin Treatment",
      duration: "120-180 Mins",
      image: "/images/womenkeratin.jpg",
      description: "Restore depleted keratin in your hair, turning dull, damaged locks into incredibly smooth, reflective, and healthy hair.",
    },
    {
      id: "wh7",
      name: "Hair Straightening",
      duration: "180-240 Mins",
      image: "/images/womenhairstaitning.avif",
      description: "Professional structural straightening guaranteeing perfectly straight hair with intense shine and minimal damage.",
    },
    {
      id: "wh8",
      name: "Hair Botox",
      duration: "90-150 Mins",
      image: "/images/womenhairbotox.jpg",
      description: "An intensive conditioning treatment that repairs damaged structural bonds, filling broken areas of the hair shaft.",
    },
    {
      id: "wh9",
      name: "Hair Highlights",
      duration: "90-180 Mins",
      image: "/images/womenhairhilight.jpg",
      description: "Strategic placement of multidimensional color to add movement, depth, and a radiant glow to your hair.",
    },
    {
      id: "wh10",
      name: "Balayage",
      duration: "180+ Mins",
      image: "/images/womenbalayage.jpg",
      description: "Artisanal freehand color painting technique creating soft, natural-looking, sun-kissed gradients.",
    },
    {
      id: "wh11",
      name: "Scalp Treatment",
      duration: "45-60 Mins",
      image: "/images/wonenscalp.jpg",
      description: "Purifying and rebalancing therapies designed to soothe irritation, clear buildup, and promote healthy hair growth.",
    },
    {
      id: "wh12",
      name: "Hair Fall Treatment",
      duration: "60 Mins",
      image: "/images/womenhairfall.jpg",
      description: "Targeted clinical treatments utilizing potent serums and massage to strengthen roots and actively reduce hair fall.",
    }
  ];

  const womenSkinServices = [
    {
      id: "ws1",
      name: "Classic Facial",
      duration: "60 Mins",
      image: "/images/womenfacial.jpg",
      description: "Advanced skin therapies tailored to your unique skin type utilizing luxurious, clinically proven professional skincare lines.",
    },
    {
      id: "ws2",
      name: "Cleanup",
      duration: "30-45 Mins",
      image: "/images/womencleanup.webp",
      description: "Essential deep cleansing, steaming, and exfoliation to maintain a clear, radiant, and healthy complexion.",
    },
    {
      id: "ws3",
      name: "De Tan Treatment",
      duration: "45 Mins",
      image: "/images/woemdetan.jpg",
      description: "Effective pigmentation removal using safe, organic lighteners that instantly brighten sun-damaged skin.",
    },
    {
      id: "ws4",
      name: "Gold Facial",
      duration: "60 Mins",
      image: "/images/womengoldfacial.webp",
      description: "Luxurious treatment infused with 24k gold elements to restore skin elasticity, leaving a brilliant golden glow.",
    },
    {
      id: "ws5",
      name: "Diamond Facial",
      duration: "75 Mins",
      image: "/images/womendiamond.jpeg",
      description: "Premium exfoliating and polishing facial using diamond ash to reveal intensely smooth, flawless skin.",
    },
    {
      id: "ws6",
      name: "Anti-Acne Facial",
      duration: "60 Mins",
      image: "/images/womencleanup.webp",
      description: "Purifying therapy designed to unclog pores, reduce inflammation, and heal active acne breakouts effectively.",
    },
    {
      id: "ws7",
      name: "Anti-Aging Facial",
      duration: "75 Mins",
      image: "/images/womenfacial.jpg",
      description: "Collagen-boosting treatments utilizing highly concentrated serums to visibly reduce fine lines and lift sagging skin.",
    },
    {
      id: "ws8",
      name: "Hydra Facial",
      duration: "60-90 Mins",
      image: "/images/womenhydra.jpg",
      description: "Advanced multi-step vortex technology that cleanses, extracts, and super-hydrates the skin with custom nutrient cocktails.",
    }
  ];

  const womenMakeupServices = [
    {
      id: "wm1",
      name: "Bridal Makeup",
      duration: "120-180 Mins",
      image: "/images/bridal.png",
      description: "Flawless, long-lasting premium makeup for your special day. Our academy-trained artists ensure you look utterly breathtaking.",
    },
    {
      id: "wm2",
      name: "Party Makeup",
      duration: "60-90 Mins",
      image: "/images/party.jpg",
      description: "Glamorous, long-wearing makeup applications perfect for cocktail parties and special events tailored to your outfit.",
    },
    {
      id: "wm3",
      name: "Engagement Makeup",
      duration: "90-120 Mins",
      image: "/images/womenengement.jpg",
      description: "Soft, romantic, and photogenic makeup designed to highlight your natural beauty for your engagement ceremony.",
    },
    {
      id: "wm4",
      name: "Reception Makeup",
      duration: "90-150 Mins",
      image: "/images/womenreception.jpg",
      description: "Bold and striking artistic makeup crafted to make a powerful statement under night-time and stage lighting.",
    },
    {
      id: "wm5",
      name: "HD Makeup",
      duration: "90-120 Mins",
      image: "/images/hdmakeup.avif",
      description: "High-definition micro-pigment makeup that provides flawless coverage invisible to the highest resolution cameras.",
    },
    {
      id: "wm6",
      name: "Airbrush Makeup",
      duration: "60-90 Mins",
      image: "/images/airbrushmakeup.jpg",
      description: "The ultimate lightweight, water-resistant silicone makeup applied via airgun for an unbeatably smooth porcelain finish.",
    }
  ];

  const womenHandFootServices = [
    {
      id: "whf1",
      name: "Classic Manicure & Pedicure",
      duration: "60-90 Mins",
      image: "/images/womenmenicure.jpeg",
      description: "The ultimate luxury hand and foot care experience with extended massage and premium polish selection.",
    },
    {
      id: "whf2",
      name: "Gel Manicure",
      duration: "45-60 Mins",
      image: "/images/gelmenicure.webp",
      description: "Flawless, chip-resistant gel polish application cured under UV light that stays perfect for weeks.",
    },
    {
      id: "whf3",
      name: "Gel Pedicure",
      duration: "45-60 Mins",
      image: "/images/gelpedicure.jpg",
      description: "Long-lasting, incredibly shiny gel finish for your toes combined with our refreshing signature pedicure.",
    },
    {
      id: "whf4",
      name: "Nail Extensions",
      duration: "90-120 Mins",
      image: "/images/nailextention.jpg",
      description: "Expertly sculpted acrylic or hard gel extensions tailored to your desired shape, length, and style.",
    },
    {
      id: "whf5",
      name: "Nail Art",
      duration: "30-60 Mins",
      image: "/images/nailart.webp",
      description: "Customized intricate designs, stones, ombré, or chrome effects hand-painted by our talented nail technicians.",
    }
  ];

  const womenBeautyServices = [
    {
      id: "wb1",
      name: "Eyebrow Threading",
      duration: "10-15 Mins",
      image: "/images/threading.jpg",
      description: "Precise shaping and arch defining using traditional organic cotton thread techniques for flawlessly sculpted brows.",
    },
    {
      id: "wb2",
      name: "Upper Lip Threading",
      duration: "5-10 Mins",
      image: "/images/upperliptreading.webp",
      description: "Gentle and precise removal of fine facial hair from the upper lip area.",
    },
    {
      id: "wb3",
      name: "Full Face Threading",
      duration: "20-30 Mins",
      image: "/images/fullfacetreading.jpg",
      description: "Comprehensive facial hair removal leaving your skin impeccably smooth and preparing a perfect canvas for makeup.",
    },
    {
      id: "wb4",
      name: "Face Bleach",
      duration: "20-30 Mins",
      image: "/images/facebleach.jpg",
      description: "Safe, dermatologically tested skin-lightening creams that camouflage dark facial hair while instantly brightening the skin.",
    },
    {
      id: "wb5",
      name: "Full Body Wax",
      duration: "60-90 Mins",
      image: "/images/fullbodywax.jpg",
      description: "Smooth, painless hair removal using premium liposoluble wax that slows regrowth and reduces skin irritation.",
    },
    {
      id: "wb6",
      name: "Bikini Wax",
      duration: "30-45 Mins",
      image: "/images/bikiniwax.webp",
      description: "Professional, hygienic, and highly discreet intimate waxing utilizing our gentlest sensitive-skin stripless wax.",
    }
  ];

  const hairServices = [
    {
      id: "h1",
      name: "Classic Haircut",
      duration: "30-45 Mins",
      image: "/images/gallery10.jpeg",
      description: "Precision cutting techniques tailored to suit your face shape and personal style, including a refreshing hair wash and professional styling.",
    },
    {
      id: "h2",
      name: "Hair Styling",
      duration: "20-45 Mins",
      image: "/images/menhairstyle.jpg",
      description: "Expert blow-drying and styling using premium products to give your hair volume, texture, and a lasting hold for any occasion.",
    },
    {
      id: "h3",
      name: "Hair Coloring",
      duration: "60-120 Mins",
      image: "/images/haircolor.webp",
      offer: "Ammonia-free Options",
      description: "Transform your look with vibrant, long-lasting color. From root touch-ups to full global coloring using luxury products.",
    },
    {
      id: "h4",
      name: "Hair Spa",
      duration: "45-60 Mins",
      image: "/images/hairspa.jpg",
      description: "Deep conditioning treatment that rejuvenates tired, dry hair providing immense hydration and repairing structural damage.",
    },
    {
      id: "h5",
      name: "Keratin Treatment",
      duration: "120-180 Mins",
      image: "/images/menkertin.avif",
      offer: "Includes Free Consultation",
      description: "A smoothing treatment that seals the hair cuticle with a coating of protein that eliminates frizz, and adds softness and shine.",
    }
  ];

  const beardShaveServices = [
    {
      id: "b1",
      name: "Beard Grooming",
      duration: "20-30 Mins",
      image: "/images/gallery13.jpeg",
      description: "Classic trimming, shaping, and conditioning for a sharp, flawless beard styled exactly to your preference.",
    },
    {
      id: "b2",
      name: "Luxury Shave",
      duration: "30 Mins",
      image: "/images/menshave.jpg",
      description: "Experience the ultimate smooth shave using hot towels, premium pre-shave oils, and soothing aftershave balms.",
    }
  ];

  const skinFacialServices = [
    {
      id: "s1",
      name: "Deep Cleansing Facial",
      duration: "45-60 Mins",
      image: "/images/mencleansing.jpg",
      description: "Reinvigorate your skin with our customized facials targeting hydration, brightening, or deep cleansing with premium organic products.",
    },
    {
      id: "s2",
      name: "Express Cleanup",
      duration: "30 Mins",
      image: "/images/mencleanup.jpg",
      description: "A quick yet effective deep cleansing process to remove dead skin cells, blackheads, and impurities, leaving your skin feeling fresh.",
    },
    {
      id: "s3",
      name: "Anti-Aging Treatment",
      duration: "60 Mins",
      image: "/images/menantiaging.jpg",
      description: "Advanced skin therapies designed to reduce fine lines and promote youthful, glowing skin using luxurious clinical skincare.",
    }
  ];

  const handFootCareServices = [
    {
      id: "hf1",
      name: "Luxury Manicure",
      duration: "30-45 Mins",
      image: "/images/menmenicure.webp",
      description: "Luxury nail shaping, cuticle care, and a relaxing hand massage completed with buffing or polish of your choice.",
    },
    {
      id: "hf2",
      name: "Spa Pedicure",
      duration: "45-60 Mins",
      image: "/images/pedicure.jpg",
      description: "Pamper your feet with a soothing soak, exfoliation, cuticle care, deep massage, and precise nail finishing.",
    }
  ];

  const premiumPackages = [
    {
      id: "p1",
      name: "Groom's Glow Package",
      duration: "180+ Mins",
      image: "/images/mengroomglow.jpg",
      offer: "Complete Bride Care",
      description: "An exquisite pre-wedding package including advanced facial, full body polishing, luxury manicure, and spa pedicure.",
    },
    {
      id: "p2",
      name: "Groom's Executive Package",
      duration: "120 Mins",
      image: "/images/mengroomexclusive.webp",
      offer: "Ultimate Grooming",
      description: "Complete grooming specifically designed for men, including premium haircut, beard sculpting, express facial, and scalp massage.",
    },
    {
      id: "p3",
      name: "The Velvet Signature",
      duration: "150 Mins",
      image: "/images/menfacial.webp",
      description: "Our signature head-to-toe relaxation and beautification experience combining hair spa, luxury facial, and mani-pedi.",
    }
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

        {/* Men Services Accordion */}
        <div className="mb-8 border border-gray-200 bg-white">
          <button
            onClick={() => setOpenMen(!openMen)}
            className="w-full flex justify-between items-center p-6 bg-section hover:bg-gray-200 transition-colors focus:outline-none"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-medium tracking-wide">
              Men Services
            </h2>
            {openMen ? (
              <ChevronUp size={32} className="text-accent" />
            ) : (
              <ChevronDown size={32} className="text-accent" />
            )}
          </button>

          <div
            className={`transition-all duration-700 overflow-hidden ${openMen ? "max-h-[10000px] opacity-100" : "max-h-0 opacity-0"}`}
          >
            <div className="p-4 md:p-8 bg-white border-t border-gray-100">
              <ServicesDropdown
                title="Hair Services"
                services={hairServices}
                isOpen={openHair}
                toggleOpen={() => setOpenHair(!openHair)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
              <ServicesDropdown
                title="Beard & Shave"
                services={beardShaveServices}
                isOpen={openBeard}
                toggleOpen={() => setOpenBeard(!openBeard)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
              <ServicesDropdown
                title="Skin & Facial"
                services={skinFacialServices}
                isOpen={openSkin}
                toggleOpen={() => setOpenSkin(!openSkin)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
              <ServicesDropdown
                title="Hand & Foot Care"
                services={handFootCareServices}
                isOpen={openHandFoot}
                toggleOpen={() => setOpenHandFoot(!openHandFoot)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
              <ServicesDropdown
                title="Premium Groom Packages"
                services={premiumPackages}
                isOpen={openPremium}
                toggleOpen={() => setOpenPremium(!openPremium)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
            </div>
          </div>
        </div>

        {/* Women Services Accordion */}
        <div className="mb-8 border border-gray-200 bg-white">
          <button
            onClick={() => setOpenWomen(!openWomen)}
            className="w-full flex justify-between items-center p-6 bg-section hover:bg-gray-200 transition-colors focus:outline-none"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-medium tracking-wide">
              Women Services
            </h2>
            {openWomen ? (
              <ChevronUp size={32} className="text-accent" />
            ) : (
              <ChevronDown size={32} className="text-accent" />
            )}
          </button>

          <div
            className={`transition-all duration-700 overflow-hidden ${openWomen ? "max-h-[10000px] opacity-100" : "max-h-0 opacity-0"}`}
          >
            <div className="p-4 md:p-8 bg-white border-t border-gray-100">
              <ServicesDropdown
                title="Hair Services"
                services={womenHairServices}
                isOpen={openWomenHair}
                toggleOpen={() => setOpenWomenHair(!openWomenHair)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
              <ServicesDropdown
                title="Skin & Facial"
                services={womenSkinServices}
                isOpen={openWomenSkin}
                toggleOpen={() => setOpenWomenSkin(!openWomenSkin)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
              <ServicesDropdown
                title="Makeup Services"
                services={womenMakeupServices}
                isOpen={openWomenMakeup}
                toggleOpen={() => setOpenWomenMakeup(!openWomenMakeup)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
              <ServicesDropdown
                title="Hand & Foot Care"
                services={womenHandFootServices}
                isOpen={openWomenHandFoot}
                toggleOpen={() => setOpenWomenHandFoot(!openWomenHandFoot)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
              <ServicesDropdown
                title="Beauty & Grooming"
                services={womenBeautyServices}
                isOpen={openWomenBeauty}
                toggleOpen={() => setOpenWomenBeauty(!openWomenBeauty)}
                expandedServiceId={expandedServiceId}
                setExpandedServiceId={setExpandedServiceId}
                isSub={true}
              />
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default Services;
