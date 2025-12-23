import React from 'react';

const ServiceCard = ({ 
  title, 
  description, 
  icon, 
  image, 
  services, 
  imagePosition = 'right' 
}: {
  title: string;
  description: string;
  icon: string;
  image: string;
  services: string[];
  imagePosition?: 'left' | 'right';
}) => {
  const content = (
    <div className="grow shrink w-[164px] p-5">
      <div className="w-full gap-5">
        <div className="w-full pb-5">
          <div className="max-w-[166px] flex w-full flex-col">
            <img
              src={icon}
              className="aspect-[1/1] object-contain w-14 max-w-[166px]"
              alt={`${title} icon`}
            />
          </div>
        </div>
        <div className="w-full text-base text-white font-normal leading-6 mt-5">
          <div className="text-base font-normal leading-6">
            {description}
          </div>
        </div>
        <div className="w-full mt-5">
          {services.map((service, index) => (
            <div key={index} className="flex w-full items-center">
              <div className="self-stretch flex w-2 my-auto pr-px">
                <img
                  src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/b920320c09458edb9be923081157dbfbcea61464?placeholderIfAbsent=true"
                  className="aspect-[1] object-contain w-1.5"
                  alt="bullet point"
                />
              </div>
              <div className="self-stretch text-base text-white font-normal my-auto pl-[5px]">
                <div className="text-base font-normal leading-6">
                  {service}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button className="justify-center border flex w-full text-base text-white font-medium text-center mt-5 px-[30px] py-2.5 rounded-[30px] border-solid border-white max-md:px-5 hover:bg-white hover:text-[#503B23] transition-colors">
        <div className="flex w-[104px] items-stretch justify-center">
          <div className="flex flex-col items-center">
            <div className="text-base font-medium leading-6">
              Learn More
            </div>
          </div>
        </div>
      </button>
    </div>
  );

  const imageContent = (
    <div className="flex flex-col relative aspect-[1.047] min-w-60 text-xl text-[#503b23] font-normal text-right justify-center grow shrink w-[341px] p-5">
      <img
        src={image}
        className="absolute h-full w-full object-cover inset-0"
        alt={title}
      />
      <div className="relative max-w-[382px] items-stretch bg-white flex flex-col justify-center px-6 py-3 rounded-[30px] max-md:px-5">
        <div className="flex flex-col">
          <div>{title}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="items-stretch flex min-h-[365px] grow flex-wrap w-full bg-[#503B23] max-md:max-w-full max-md:mt-2.5">
      {imagePosition === 'left' ? (
        <>
          {imageContent}
          {content}
        </>
      ) : (
        <>
          {content}
          {imageContent}
        </>
      )}
    </div>
  );
};

const Services = () => {
  return (
    <section className="w-full gap-20 px-10 py-20 max-md:max-w-full max-md:px-5">
      <div className="w-full text-[#503b23] gap-5 max-md:max-w-full">
        <div className="w-full text-base font-normal text-center uppercase tracking-[2px] max-md:max-w-full">
          <div className="text-base font-normal leading-6 tracking-[2px] max-md:max-w-full">
            Services
          </div>
        </div>
        <div className="items-stretch flex w-full gap-20 flex-wrap mt-5 max-md:max-w-full">
          <div className="min-w-60 text-[56px] font-normal leading-[56px] grow shrink w-[641px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
            <div className="w-full max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
              <h2 className="text-[56px] font-normal leading-[56px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
                Dr. Orit Markowitz, founder of
                <br />
                OptiSkin, a cutting-edge treatment
                <br />
                and research center
              </h2>
            </div>
          </div>
          <div className="min-w-60 text-base grow shrink w-[310px] gap-5 pt-10">
            <div className="w-full font-normal leading-6">
              <p className="text-base font-normal leading-6">
                Dr. Orit Markowitz, founder of OptiSkin, a cutting-edge
                <br />
                treatment and research center offering innovative care in
                <br />
                a spa-like setting, is a world-renowned expert in
                <br />
                noninvasive cosmetic and nonsurgical skin cancer
                <br />
                treatments. A leading researcher and Assistant Clinical
                <br />
                Professor at Columbia University, Dr. Markowitz
                <br />
                specializes in biostimulation to reverse "Ozempic Face"
                <br />
                by naturally renewing collagen and restoring lost facial
                <br />
                volume. With over 20 years of experience, she is an
                <br />
                award-winning dermatologist recognized with multiple
                <br />
                industry presidential citations and the Melanoma
                <br />
                Research Foundation Humanitarian Award.
                <br />
                <br />
                At OptiSkin, Dr. Markowitz provides comprehensive
                <br />
                dermatologic care for all ages and skin types. Using
                <br />
                the latest advancements in laser technology, she
                <br />
                delivers personalized treatment for skin cancer, hair
                <br />
                disorders, and inflammatory conditions such as acne.
                <br />
                Her cosmetic approach focuses on subtle, effective
                <br />
                rejuvenation—ensuring natural and long-lasting results.
                <br />
                <br />
                Welcome to "The Cutting Edge Without the Cutting."
              </p>
            </div>
            <div className="max-w-[387px] flex w-full flex-col font-medium text-center mt-5">
              <button className="border bg-white flex px-[30px] py-2.5 rounded-[30px] border-solid border-[#503B23] max-md:px-5 hover:bg-[#503B23] hover:text-white transition-colors">
                <div className="flex items-stretch justify-center">
                  <div className="flex flex-col items-center">
                    <div className="text-base font-medium leading-6">
                      View All Services
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="w-full mt-20 max-md:max-w-full max-md:mt-10">
        <div className="w-full max-md:max-w-full">
          <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
            <div className="w-6/12 max-md:w-full max-md:ml-0">
              <ServiceCard
                title="Facial Treatments"
                description="Revitalize your skin, restore your glow."
                icon="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/766c5fa222645c588124f19d60c332ba036ff55c?placeholderIfAbsent=true"
                image="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/7b2c155b00bd6312c640e12220d2b54ab1c9b9c7?placeholderIfAbsent=true"
                services={["Deep Hydration Facial", "Anti-Aging Facial", "Brightening Glow"]}
                imagePosition="right"
              />
            </div>
            <div className="w-6/12 ml-5 max-md:w-full max-md:ml-0">
              <ServiceCard
                title="Injectable Treatments"
                description="Subtle enhancements, beautiful confidence"
                icon="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/c37aaf055156922269b027938f7ea14b3b705137?placeholderIfAbsent=true"
                image="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/c652126ddeb5b7750d74c17198eca982a37b5145?placeholderIfAbsent=true"
                services={["Botox Dermal", "Skin Booster", "Filler"]}
                imagePosition="right"
              />
            </div>
          </div>
        </div>
        
        <div className="w-full mt-2.5 max-md:max-w-full">
          <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
            <div className="w-6/12 max-md:w-full max-md:ml-0">
              <ServiceCard
                title="Laser & Light Therapy"
                description="Precision technology for flawless skin."
                icon="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/b26ed81fca5a7f2369f596ff11ddf4dc421c82eb?placeholderIfAbsent=true"
                image="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/4aa701d2447a400d291c7f6efab413c96cc3d8d7?placeholderIfAbsent=true"
                services={["Laser Hair Removal", "Laser Rejuvenation", "Vascular Therapy"]}
                imagePosition="left"
              />
            </div>
            <div className="w-6/12 ml-5 max-md:w-full max-md:ml-0">
              <ServiceCard
                title="Body Contouring"
                description="Shape your confidence."
                icon="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/357176bc998510096edbedfdf9dba0c6b338a0aa?placeholderIfAbsent=true"
                image="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/fb61d96913d85426450c10a6c346bda6f962d735?placeholderIfAbsent=true"
                services={["Fat Reduction Therapy", "Cellulite Treatment", "Body Sculpting"]}
                imagePosition="left"
              />
            </div>
          </div>
        </div>
        
        <div className="w-full mt-2.5 max-md:max-w-full">
          <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
            <div className="w-6/12 max-md:w-full max-md:ml-0">
              <ServiceCard
                title="Skin Health Programs"
                description="Holistic care for every skin type."
                icon="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/b1cd7a39e8459ae9fb8af01877a576984d9b64b7?placeholderIfAbsent=true"
                image="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/f1c22cba084be5968e43cb32e5ad1f39ca541be0?placeholderIfAbsent=true"
                services={["Acne & Blemish", "Anti-Aging Plan", "Brightening & Repair"]}
                imagePosition="right"
              />
            </div>
            <div className="w-6/12 ml-5 max-md:w-full max-md:ml-0">
              <ServiceCard
                title="Wellness & Recovery"
                description="Balance beauty with inner well-being."
                icon="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/b96a8a3f1ad4b3815257c4f614ff8ec37afe77d2?placeholderIfAbsent=true"
                image="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/9da0d75423ccbc3b731cc81aa2f9ebbe532ec32d?placeholderIfAbsent=true"
                services={["Lymphatic Drainage", "Vitamin Infusion", "Relaxing Therapy"]}
                imagePosition="right"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
