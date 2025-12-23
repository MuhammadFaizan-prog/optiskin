import React from 'react';

const ProcessStep = ({ 
  number, 
  title, 
  description, 
  isLast = false,
  isEven = false 
}: {
  number: string;
  title: string;
  description: string;
  isLast?: boolean;
  isEven?: boolean;
}) => {
  const marginClass = isEven ? "pt-[100px]" : "pb-[100px]";
  const borderClass = isEven 
    ? "border-r-[0.667px] border-r-[#503B23] border-t-[0.667px] border-t-[#503B23]"
    : "border-r-[0.667px] border-r-[#503B23] border-b-[0.667px] border-b-[#503B23]";
  
  return (
    <div className={`flex min-w-60 flex-col items-stretch justify-center flex-1 shrink basis-[0%] ${marginClass}`}>
      <div className={`min-h-[340px] w-full gap-5 px-10 py-[41px] ${!isLast ? borderClass : isEven ? "border-t-[0.667px] border-t-[#503B23]" : "border-b-[0.667px] border-b-[#503B23]"} border-solid max-md:px-5`}>
        <div className="max-w-full w-[216px] text-[68px] whitespace-nowrap leading-none max-md:text-[40px]">
          <h3 className="text-[68px] font-normal leading-[68px] max-md:text-[40px]">
            {number}
          </h3>
        </div>
        <div className="max-w-full w-[216px] text-xl mt-5">
          <h4 className="text-xl font-normal leading-[30px]">
            {title}
          </h4>
        </div>
        <div className="max-w-full w-[216px] text-base leading-6 mt-5">
          <p className="text-base font-normal leading-6">
            {description}
          </p>
        </div>
        {isLast && (
          <div className="max-w-[296px] flex w-full flex-col font-medium text-center mt-5">
            <button className="border bg-white flex px-[30px] py-2.5 rounded-[30px] border-solid border-[#503B23] max-md:px-5 hover:bg-[#503B23] hover:text-white transition-colors">
              <div className="flex items-stretch justify-center">
                <div className="flex flex-col items-center">
                  <div className="text-base font-medium leading-6">
                    Book Now
                  </div>
                </div>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const HowItWorks = () => {
  return (
    <section className="w-full text-[#503b23] font-normal gap-20 px-10 py-20 max-md:max-w-full max-md:px-5">
      <div className="items-center flex w-full flex-col text-center gap-5 max-md:max-w-full">
        <div className="max-w-[1185px] text-base uppercase tracking-[2px]">
          <div className="flex flex-col items-center">
            <h2 className="text-base font-normal leading-6 tracking-[2px]">
              How It Works
            </h2>
          </div>
        </div>
        <div className="w-[592px] max-w-full gap-2 mt-5">
          <div className="w-full text-[56px] leading-[56px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
            <h3 className="text-[56px] font-normal leading-[56px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
              Your beauty journey, simplified
              <br />
              with expert care.
            </h3>
          </div>
          <div className="max-w-[592px] w-full text-base leading-6 mt-2 max-md:max-w-full">
            <p className="text-base font-normal leading-6 max-md:max-w-full">
              At Optiskin, every treatment begins with understanding you. From
              consultation
              <br />
              to post-care, our process is designed to ensure comfort, safety,
              and beautifully
              <br />
              natural results.
            </p>
          </div>
        </div>
      </div>
      
      <div className="flex w-full items-stretch flex-wrap mt-20 max-md:max-w-full max-md:mt-10">
        <ProcessStep
          number="01."
          title="Book Your Consultation"
          description="Schedule an appointment with our certified aesthetic specialists to discuss your skin goals and concerns."
          isEven={false}
        />
        <ProcessStep
          number="02."
          title="Personalized Assessment"
          description="Our experts evaluate your skin type and needs to create a customized treatment plan tailored just for you."
          isEven={true}
        />
        <ProcessStep
          number="03."
          title="Treatment Session"
          description="Enjoy a relaxing and professional treatment using advanced, medical-grade technology in a serene environment."
          isEven={false}
        />
        <ProcessStep
          number="04."
          title="Post-Treatment Care"
          description="We guide you through aftercare and follow-up steps to ensure lasting, glowing results."
          isEven={true}
          isLast={true}
        />
      </div>
    </section>
  );
};

export default HowItWorks;
