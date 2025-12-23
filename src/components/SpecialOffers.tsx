import React from 'react';

const SpecialOffers = () => {
  const offers = [
    {
      price: "$99",
      title: "New Client Welcome Package",
      description: "Glow Facial + LED Therapy"
    },
    {
      price: "20% OFF",
      title: "Skin Rejuvenation Laser",
      description: "Glow Facial + LED Therapy"
    },
    {
      price: "$79",
      title: "Hydra Facial Promo",
      description: "Special price this month only."
    }
  ];

  return (
    <section className="relative w-full">
      <div 
        className="relative w-full min-h-[500px] bg-cover bg-center flex flex-col items-center justify-start py-16 px-10 max-md:px-5"
        style={{
          backgroundImage: `linear-gradient(rgba(91, 106, 85, 0.85), rgba(91, 106, 85, 0.85)), url('https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/c9aca177db4c46d64031c408182523ddcaee0f3d?placeholderIfAbsent=true')`
        }}
      >
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-white text-sm uppercase tracking-[3px] mb-4">
            SPECIAL OFFER
          </p>
          <h2 className="text-white text-[48px] font-normal italic leading-[52px] max-md:text-[32px] max-md:leading-[38px]">
            Enhance Your Beauty, Save More
          </h2>
          <p className="text-white/80 text-base mt-4">
            Glow smarter with our exclusive aesthetic promotions crafted just for you.
          </p>
          <button className="mt-6 border border-white bg-transparent text-white px-10 py-3 rounded-full text-base font-medium hover:bg-white hover:text-[#5b6a55] transition-colors">
            Book Now
          </button>
        </div>

        {/* Offer Cards */}
        <div className="flex items-stretch gap-0 max-w-[900px] w-full max-md:flex-col">
          {offers.map((offer, index) => (
            <div 
              key={index} 
              className="flex-1 bg-[#FFFAF2] p-8 text-center border-r border-[#e5e0d8] last:border-r-0 max-md:border-r-0 max-md:border-b max-md:last:border-b-0"
            >
              <div className="text-[#5b6a55] text-[48px] font-normal mb-4 max-md:text-[36px]">
                {offer.price}
              </div>
              <h3 className="text-[#503b23] text-xl font-normal mb-2">
                {offer.title}
              </h3>
              <p className="text-[#5b6a55] text-sm">
                {offer.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
