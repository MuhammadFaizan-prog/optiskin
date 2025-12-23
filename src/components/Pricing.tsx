import React from 'react';

const PricingCard = ({ 
  title, 
  description, 
  price, 
  image, 
  features 
}: {
  title: string;
  description: string;
  price: string;
  image: string;
  features: string[];
}) => {
  return (
    <div className="border min-w-60 grow shrink w-[311px] border-solid border-[#503B23]">
      <div className="flex max-w-full w-[387px] items-stretch justify-center">
        <div className="items-stretch flex flex-col text-[#503b23] font-normal w-[204px] gap-5 pl-5 pr-[19px] py-5">
          <div className="max-w-[204px] items-stretch flex flex-col text-base text-white whitespace-nowrap uppercase tracking-[2px] justify-center bg-[#503B23] px-4 py-2 rounded-[20px]">
            <div className="text-base font-normal leading-6 tracking-[2px]">
              Bundle
            </div>
          </div>
          <div className="text-4xl leading-[54px] mt-5 pr-[25px] max-md:pr-5">
            <h3 className="text-4xl font-normal leading-[54px]">
              {title}
            </h3>
          </div>
          <div className="max-w-[204px] text-base leading-6 mt-5 pr-[13px]">
            <p className="text-base font-normal leading-6">
              {description}
            </p>
          </div>
          <div className="items-center flex w-full gap-[9.99px] mt-5">
            <div className="max-w-[164px] self-stretch text-[56px] whitespace-nowrap leading-none my-auto max-md:text-[40px]">
              <div className="text-[56px] font-normal leading-[56px] max-md:text-[40px]">
                {price}
              </div>
            </div>
            <div className="max-w-[164px] self-stretch text-sm my-auto">
              <div className="text-sm font-normal leading-[21px]">
                / session
              </div>
            </div>
          </div>
        </div>
        <div className="w-[183px]">
          <div className="max-w-[182.9px] items-center flex w-full flex-col">
            <img
              src={image}
              className="aspect-[182.90/121.93] object-contain w-full max-w-[182.9px]"
              alt={title}
            />
          </div>
        </div>
      </div>
      
      <div className="justify-between flex max-w-full w-[387px] gap-9 mt-6 p-5">
        <div className="max-w-[387px] w-[210px]">
          <div className="w-full max-w-[210px] gap-0.5">
            {features.map((feature, index) => (
              <div key={index} className="flex w-full items-center pb-0.5">
                <div className="self-stretch flex w-2.5 my-auto pr-0.5">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/3016d39322a3f322cd491d8cbd9434d8a383458e?placeholderIfAbsent=true"
                    className="aspect-[1] object-contain w-2"
                    alt="checkmark"
                  />
                </div>
                <div className="self-stretch text-base text-[#503b23] font-normal my-auto pl-[5px]">
                  <div className="text-base font-normal leading-6">
                    {feature}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-[387px] text-base text-[#503b23] font-medium whitespace-nowrap text-center leading-6">
          <button className="border bg-[#FFFAF2] flex min-h-[69px] px-[30px] py-2.5 rounded-[30px] border-solid border-[#503B23] max-md:px-5 hover:bg-[#503B23] hover:text-white transition-colors">
            <div className="flex items-stretch justify-center">
              <div className="flex flex-col items-center">
                <div className="text-base font-medium leading-6">
                  Book
                  <br />
                  Now
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

const Pricing = () => {
  const pricingPlans = [
    {
      title: "Essential White Glow",
      description: "Perfect for first-time clients",
      price: "$99",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/4602ed57efeefc3112729445babe642d4a8e0e07?placeholderIfAbsent=true",
      features: [
        "Deep facial cleansing",
        "Hydration mask & light therapy",
        "Skin analysis & consultation"
      ]
    },
    {
      title: "Radiance Rejuvenation",
      description: "Target signs of aging & uneven tone",
      price: "$189",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/91d778372e54772bb1ee92e9950553ed51727d24?placeholderIfAbsent=true",
      features: [
        "Premium facial & brightening",
        "Micro-needling or laser option",
        "Personalized skincare plan"
      ]
    },
    {
      title: "Timeless Perfection",
      description: "Advanced, long-lasting aesthetic care",
      price: "$299",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/1c9349d2913706b8bafc6002a6674f90baf7bdee?placeholderIfAbsent=true",
      features: [
        "Botox or filler treatment",
        "Skin tightening & contour session",
        "VIP aftercare & follow-up"
      ]
    }
  ];

  return (
    <section className="w-full gap-[39.67px] bg-[#FFFAF2] px-10 py-20 max-md:max-w-full max-md:px-5">
      <div className="w-full text-[#503b23] gap-5 max-md:max-w-full">
        <div className="w-full text-base font-normal text-center uppercase tracking-[2px] max-md:max-w-full">
          <h2 className="text-base font-normal leading-6 tracking-[2px] max-md:max-w-full">
            Our Pricing
          </h2>
        </div>
        <div className="items-stretch flex w-full gap-20 flex-wrap mt-5 max-md:max-w-full">
          <div className="min-w-60 text-[56px] font-normal leading-[56px] grow shrink w-[575px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
            <div className="w-full max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
              <h3 className="text-[56px] font-normal leading-[56px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
                Transparent, tailored, and worth
                <br />
                your confidence.
              </h3>
            </div>
          </div>
          <div className="min-w-60 text-base grow shrink w-[354px] gap-5 pt-10 max-md:max-w-full">
            <div className="w-full font-normal leading-6 max-md:max-w-full">
              <p className="text-base font-normal leading-6 max-md:max-w-full">
                At Optiskin, we believe beauty care should be simple and
                <br />
                transparent.
                <br />
                Our treatment plans are customized to your unique skin
                <br />
                needs, ensuring you only pay for what truly benefits you —
                <br />
                no hidden costs, just visible results.
              </p>
            </div>
            <div className="max-w-[442px] flex w-full flex-col font-medium text-center mt-5 max-md:max-w-full">
              <button className="border bg-[#FFFAF2] flex px-[30px] py-2.5 rounded-[30px] border-solid border-[#503B23] max-md:px-5 hover:bg-[#503B23] hover:text-white transition-colors">
                <div className="flex items-stretch justify-center">
                  <div className="flex flex-col items-center">
                    <div className="text-base font-medium leading-6">
                      Book Now
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="items-stretch flex w-full gap-[9.3px] flex-wrap mt-10 max-md:max-w-full">
        {pricingPlans.map((plan, index) => (
          <PricingCard
            key={index}
            title={plan.title}
            description={plan.description}
            price={plan.price}
            image={plan.image}
            features={plan.features}
          />
        ))}
      </div>
    </section>
  );
};

export default Pricing;
