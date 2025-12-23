import React from 'react';
import logo from '@/assets/logo.svg';

const WhyChoose = () => {
  return (
    <section className="items-stretch flex min-h-[890px] w-full gap-20 flex-wrap px-10 py-20 max-md:max-w-full max-md:px-5">
      <div className="flex flex-col relative aspect-[0.454] min-w-60 grow shrink w-[265px]">
        <img
          src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/029f4aa92c95712ac8ed2e71f39f3550dd259c9e?placeholderIfAbsent=true"
          className="absolute h-full w-full object-cover inset-0"
          alt="Professional aesthetic treatment"
        />
        <div className="relative flex min-h-[500px] w-full" />
      </div>
      
      <div className="min-w-60 grow shrink w-[708px] max-md:max-w-full">
        <div className="w-full gap-2.5 max-md:max-w-full">
          <div className="max-w-[773px] flex w-full flex-col max-md:max-w-full">
            <img
              src={logo}
              className="h-10 object-contain w-fit"
              alt="OptiSkin Logo"
            />
          </div>
          <div className="w-full text-base text-[#503b23] font-normal uppercase tracking-[2px] mt-2.5 max-md:max-w-full">
            <h2 className="text-base font-normal leading-6 tracking-[2px] max-md:max-w-full">
              Awards and Associations
            </h2>
          </div>
        </div>
        
        <div className="w-[619px] max-w-full text-[#503b23] font-normal gap-2.5 mt-8">
          <div className="w-full text-[56px] leading-[56px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
            <h3 className="text-[56px] font-normal leading-[56px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
              "I don't cut if I can help it."
            </h3>
          </div>
          <div className="w-full text-[40px] leading-[45px] mt-5 max-md:max-w-full max-md:text-[32px] max-md:leading-[38px]">
            <h4 className="text-[40px] font-normal leading-[45px] max-md:max-w-full max-md:text-[32px] max-md:leading-[38px]">
              Cutting Edge
              <br />
              Without the Cutting
            </h4>
          </div>
          <div className="w-full text-base leading-6 mt-2.5 max-md:max-w-full">
            <p className="text-base font-normal leading-6 max-md:max-w-full">
              Dr. Markowitz's groundbreaking noninvasive diagnostic and treatment protocols
              <br />
              have been lauded as the best future of skin cancer treatment.
            </p>
          </div>
        </div>
        
        <div className="flex gap-4 mt-8">
          <button className="border bg-white flex px-[30px] py-2.5 rounded-[30px] border-solid border-[#503B23] max-md:px-5 hover:bg-[#503B23] hover:text-white transition-colors">
            <div className="flex items-stretch justify-center">
              <div className="flex flex-col items-center">
                <div className="text-base font-medium leading-6 text-[#503b23] hover:text-white">
                  About Dr. Markowitz
                </div>
              </div>
            </div>
          </button>
          <button className="border bg-white flex px-[30px] py-2.5 rounded-[30px] border-solid border-[#503B23] max-md:px-5 hover:bg-[#503B23] hover:text-white transition-colors">
            <div className="flex items-stretch justify-center">
              <div className="flex flex-col items-center">
                <div className="text-base font-medium leading-6 text-[#503b23] hover:text-white">
                  About Our Team
                </div>
              </div>
            </div>
          </button>
        </div>
        
        <div className="w-full mt-8 max-md:max-w-full">
          <div className="max-md:max-w-full">
            <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
              <div className="w-6/12 max-md:w-full max-md:ml-0">
                <div className="grow text-[#503b23] font-normal gap-5 p-10 border-r-[0.667px] border-r-[#503B23] border-b-[0.667px] border-b-[#503B23] border-solid max-md:px-5">
                  <div className="max-w-full w-[306px] text-xl">
                    <h4 className="text-xl font-normal leading-[30px]">
                      Certified Medical Experts
                    </h4>
                  </div>
                  <div className="max-w-[387px] w-[306px] text-base leading-6 mt-5">
                    <p className="text-base font-normal leading-6">
                      All treatments are performed by licensed
                      <br />
                      professionals using clinically approved
                      <br />
                      methods.
                    </p>
                  </div>
                </div>
              </div>
              <div className="w-6/12 ml-5 max-md:w-full max-md:ml-0">
                <div className="grow text-[#503b23] font-normal gap-5 p-10 border-b-[0.667px] border-b-[#503B23] border-solid max-md:px-5">
                  <div className="w-full text-xl">
                    <h4 className="text-xl font-normal leading-[30px]">
                      Personalized Care
                    </h4>
                  </div>
                  <div className="w-full text-base leading-6 mt-5">
                    <p className="text-base font-normal leading-6">
                      Every face is unique — that's why each
                      <br />
                      treatment plan is tailored to your specific
                      <br />
                      goals and skin needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="max-md:max-w-full">
            <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
              <div className="w-6/12 max-md:w-full max-md:ml-0">
                <div className="grow text-[#503b23] font-normal gap-5 pt-10 pb-[41px] px-10 border-r-[0.667px] border-r-[#503B23] border-solid max-md:px-5">
                  <div className="max-w-full w-[306px] text-xl">
                    <h4 className="text-xl font-normal leading-[30px]">
                      Advanced Technology
                    </h4>
                  </div>
                  <div className="max-w-full w-[306px] text-base leading-6 mt-5">
                    <p className="text-base font-normal leading-6">
                      We use state-of-the-art medical
                      <br />
                      aesthetic equipment to ensure safety,
                      <br />
                      comfort, and visible results.
                    </p>
                  </div>
                </div>
              </div>
              <div className="w-6/12 ml-5 max-md:w-full max-md:ml-0">
                <div className="grow text-[#503b23] font-normal gap-5 pt-10 pb-[41px] px-10 max-md:px-5">
                  <div className="w-full text-xl">
                    <h4 className="text-xl font-normal leading-[30px]">
                      Natural & Lasting Results
                    </h4>
                  </div>
                  <div className="w-full text-base leading-6 mt-5">
                    <p className="text-base font-normal leading-6">
                      Our approach focuses on enhancing your
                      <br />
                      natural features, never overdone — for
                      <br />
                      beauty that lasts gracefully.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
