import React from 'react';
import logo from '@/assets/logo.svg';

const Hero = () => {
  return (
    <section className="items-stretch flex w-full flex-col gap-20 bg-[#FFFAF2] py-20 max-md:max-w-full">
      <div className="items-center self-center flex w-[822px] max-w-full flex-col text-[#503b23] font-normal text-center gap-5">
        <img
          src={logo}
          className="h-12 object-contain"
          alt="OptiSkin Logo"
        />
        <div className="text-[88px] leading-[88px] mt-5 max-md:text-[40px] max-md:leading-[45px] max-md:px-5">
          <h1 className="text-[88px] font-normal leading-[88px] max-md:text-[40px] max-md:leading-[45px]">
            <span className="whitespace-nowrap">Medical Excellence,</span>
            <br />
            <span className="whitespace-nowrap">Compassionate Care</span>
          </h1>
        </div>
      </div>
      
      <div className="flex w-full items-stretch flex-wrap mt-20 max-md:max-w-full max-md:mt-10">
        <div className="flex min-w-60 flex-col items-stretch justify-center grow shrink w-[253px] pr-40">
          <div className="flex flex-col relative aspect-[0.446] w-[156px]">
            <img
              src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/337f5f2141ca2d05b3908a051ebc9a946d5c9777?placeholderIfAbsent=true"
              className="absolute h-full w-full object-cover inset-0"
              alt="Beauty treatment"
            />
            <div className="relative flex min-h-[350px] w-full" />
          </div>
        </div>
        
        <div className="flex flex-col justify-end items-stretch overflow-hidden relative min-h-[640px] min-w-60 text-white font-normal grow shrink w-[569px] max-md:max-w-full">
          <img
            src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/c9aca177db4c46d64031c408182523ddcaee0f3d?placeholderIfAbsent=true"
            className="absolute h-full w-full object-cover inset-0"
            alt="Treatment services background"
          />
          <div className="relative justify-center items-stretch flex w-full flex-col text-base uppercase tracking-[2px] p-5 max-md:max-w-full">
            <div className="justify-center items-center flex w-full gap-10 leading-6 flex-wrap max-md:max-w-full">
              <div className="max-w-[592px] self-stretch whitespace-nowrap my-auto pr-[52px]">
                <div>
                  Facial
                  <br />
                  Treatments
                </div>
              </div>
              <div className="max-w-[592px] self-stretch whitespace-nowrap text-center my-auto">
                <div className="flex flex-col items-center px-11 max-md:px-5">
                  <div>
                    Injectable
                    <br />
                    Treatments
                  </div>
                </div>
              </div>
              <div className="max-w-[592px] self-stretch text-right my-auto">
                <div className="flex flex-col pl-[68px] max-md:pl-5">
                  <div>
                    Laser & Light
                    <br />
                    Therapy
                  </div>
                </div>
              </div>
            </div>
            <div className="justify-between items-stretch flex w-full gap-[40px_49px] flex-wrap mt-5 max-md:max-w-full">
              <div className="max-w-[592px]">
                <div>Body Contouring</div>
              </div>
              <div className="max-w-[592px] text-center">
                <div className="flex flex-col items-center">
                  <div>Skin Health Programs</div>
                </div>
              </div>
              <div className="max-w-[592px] text-right">
                <div className="flex flex-col">
                  <div>Wellness & Recovery</div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative justify-center items-center self-center z-10 flex w-[379px] max-w-full flex-col text-center mt-[386px] max-md:mt-10">
            <div className="max-w-[379.4px] text-base uppercase tracking-[2px] leading-6">
              <div className="flex flex-col items-center pl-[39px] pr-[38px] max-md:px-5">
                <div>
                  Experience advanced aesthetic care
                  <br />
                  designed for timeless elegance.
                </div>
              </div>
            </div>
            <div className="max-w-[379.4px] text-[68px] leading-none mt-5 max-md:text-[40px]">
              <div className="flex flex-col items-center max-md:text-[40px]">
                <div className="max-md:text-[40px]">Beauty In YOU</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="min-w-60 text-base text-[#503b23] grow shrink w-[254px] gap-5 pl-[60px] pr-10 max-md:px-5">
          <div className="max-w-[316px] w-full font-normal leading-6">
            <div className="w-full">
              <div className="text-base font-normal leading-6">
                Patients receive world-class,
                <br />
                innovative medical care rarely
                <br />
                found outside of a hospital.
                <br />
                Designed as a state-of-the-art
                <br />
                dermatologic treatment, training,
                <br />
                and research center, Dr. Orit
                <br />
                Markowitz opened in 2021 to
                <br />
                provide patients with the very
                <br />
                best in dermatologic care in a
                <br />
                nurturing, spa-like environment.
              </div>
            </div>
          </div>
          <div className="max-w-[316px] flex w-full flex-col font-medium text-center mt-5">
            <button className="border bg-[#FFFAF2] flex px-[30px] py-2.5 rounded-[30px] border-solid border-[#503B23] max-md:px-5 hover:bg-[#503B23] hover:text-white transition-colors">
              <div className="flex items-stretch justify-center">
                <div className="flex flex-col items-center">
                  <div className="text-base font-medium leading-6">
                    Learn More
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
