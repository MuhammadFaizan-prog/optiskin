import React from 'react';

const Testimonials = () => {
  return (
    <section className="flex w-full items-stretch flex-wrap px-10 py-20 max-md:max-w-full max-md:px-5">
      <div className="min-w-60 grow shrink w-[237px]">
        <div className="w-full text-[#503b23] font-normal gap-5 pr-10 max-md:pr-5">
          <div className="w-full text-base whitespace-nowrap uppercase tracking-[2px]">
            <h2 className="text-base font-normal leading-6 tracking-[2px]">
              Testimonials
            </h2>
          </div>
          <div className="w-full text-[56px] leading-[56px] mt-5 max-md:text-[40px] max-md:leading-[45px]">
            <h3 className="text-[56px] font-normal leading-[56px] max-md:text-[40px] max-md:leading-[45px]">
              What Our
              <br />
              Clients Say
            </h3>
          </div>
        </div>
        <div className="flex flex-col relative aspect-[0.74] w-[148px] max-w-full mt-[185px] max-md:mt-10">
          <img
            src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/1845b05d33209e4b1653070cdf952d991c740ecb?placeholderIfAbsent=true"
            className="absolute h-full w-full object-cover inset-0"
            alt="Client testimonial"
          />
          <div className="relative flex min-h-[200px] w-full" />
        </div>
      </div>
      
      <div className="justify-center items-stretch flex min-h-[500px] min-w-60 flex-col grow shrink w-[533px] gap-10 bg-[#503B23] px-20 py-10 max-md:max-w-full max-md:px-5">
        <div className="w-full gap-2 max-md:max-w-full">
          <div className="max-w-[432px] items-center flex w-full flex-col max-md:max-w-full">
            <img
              src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/1c60e20da85048c04867c4dd9c4bfd2d723f56da?placeholderIfAbsent=true"
              className="aspect-[48.00/38.63] object-contain w-12 max-w-[432px]"
              alt="Quote icon"
            />
          </div>
          <div className="w-full text-base text-white font-normal text-center uppercase tracking-[2px] mt-2 max-md:max-w-full">
            <h4 className="text-base font-normal leading-6 tracking-[2px] max-md:max-w-full">
              Natural Results, Every Time
            </h4>
          </div>
        </div>
        
        <div className="w-full gap-4 mt-10 max-md:max-w-full">
          <div className="flex w-full flex-col pb-[7px] max-md:max-w-full">
            <div className="flex w-7">
              <div className="min-h-7 w-7">
                <img
                  src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/444593248d67e49fb31dd7a6bf1eedca05d368a9?placeholderIfAbsent=true"
                  className="aspect-[1] object-contain w-full"
                  alt="Star rating"
                />
              </div>
            </div>
          </div>
          <blockquote className="w-full text-xl text-white font-normal text-center leading-[30px] mt-4 max-md:max-w-full">
            <p className="text-xl font-normal leading-[30px] max-md:max-w-full">
              I've always been cautious about aesthetic
              <br />
              treatments, but Optiskin made me feel
              <br />
              completely at ease. My skin looks fresh and
              <br />
              glowing — not overdone at all.
            </p>
          </blockquote>
          <div className="rotate-[3.141592653589793rad] flex w-full flex-col mt-4 pt-[35px] pb-[7px] max-md:max-w-full">
            <div className="flex w-7">
              <div className="min-h-7 w-7">
                <img
                  src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/89829a1415da9b6490b8f19bddd63cf533ac2532?placeholderIfAbsent=true"
                  className="aspect-[1] object-contain w-full"
                  alt="Star rating"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="w-full text-white font-normal text-center gap-2 mt-10 max-md:max-w-full">
          <div className="w-full text-xl max-md:max-w-full">
            <cite className="text-xl font-normal leading-[30px] max-md:max-w-full not-italic">
              Sarah L., 32
            </cite>
          </div>
          <div className="w-full text-base leading-none mt-2 max-md:max-w-full">
            <p className="text-base font-normal leading-4 max-md:max-w-full">
              Facial & Brightening Treatment
            </p>
          </div>
        </div>
      </div>
      
      <div className="justify-between items-stretch flex min-w-60 flex-col grow shrink w-[238px]">
        <div className="flex w-full flex-col text-base text-[#503b23] font-normal leading-6 pl-10 max-md:pl-5">
          <div className="max-w-[296px] w-full">
            <p className="text-base font-normal leading-6">
              Every result we create tells a story
              <br />
              of confidence and care. At
              <br />
              Optiskin, our clients trust us not
              <br />
              only for visible results — but for
              <br />
              the warmth, precision, and
              <br />
              comfort they experience
              <br />
              throughout their journey.
            </p>
          </div>
        </div>
        <div className="flex flex-col relative aspect-[0.79] w-[237px] max-w-full mt-[73px] max-md:mt-10">
          <img
            src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/df544cbf40b825f697327de7ddd5785c2169eff5?placeholderIfAbsent=true"
            className="absolute h-full w-full object-cover inset-0"
            alt="Happy client"
          />
          <div className="relative flex min-h-[300px] w-full" />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
