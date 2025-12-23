import React from 'react';

const TeamMember = ({ 
  name, 
  title, 
  image 
}: {
  name: string;
  title: string;
  image: string;
}) => {
  return (
    <div className="grow shrink w-[183px] bg-white">
      <div className="max-w-[229px] items-center flex w-full flex-col">
        <img
          src={image}
          className="aspect-[229.43/229.43] object-contain w-full max-w-[229px]"
          alt={name}
        />
      </div>
      <div className="w-full text-[#503b23] font-normal text-center gap-2 p-5">
        <div className="w-full text-[26px] leading-[39px]">
          <h3 className="text-[26px] font-normal leading-[39px]">
            {name}
          </h3>
        </div>
        <div className="w-full text-base leading-4 mt-2">
          <p className="text-base font-normal leading-4">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
};

const Team = () => {
  const teamMembers = [
    {
      name: "Orit Markowitz, M.D.",
      title: "Dermatologist, Skin Cancer Specialist",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/03ef895d16b3b0bd0ab48e8135c072c9c18e43c2?placeholderIfAbsent=true"
    },
    {
      name: "Todd Coven, M.D.",
      title: "Director of Micrographic MOHS Surgery",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/8b33c911f461a14915f10b45d91a0906e4caf325?placeholderIfAbsent=true"
    },
    {
      name: "Ali Hassan, M.D.",
      title: "Plastic Surgeon",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/c3ead8e98304c800f369e43871c31c97daca7cae?placeholderIfAbsent=true"
    },
    {
      name: "Rita Malayeva",
      title: "Manager, Front Office",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/b4ac9747bc3c32c02a1e6cd2e834431afcadc9c8?placeholderIfAbsent=true"
    }
  ];

  return (
    <section className="items-stretch flex w-full flex-col gap-20 bg-[#FFFAF2] px-10 py-20 max-md:max-w-full max-md:px-5">
      <div className="flex w-full flex-col items-stretch text-base text-[#503b23] font-normal max-md:max-w-full">
        <div className="uppercase tracking-[2px] max-md:max-w-full">
          <h2 className="text-base font-normal leading-6 tracking-[2px]">
            Our Team
          </h2>
        </div>
        <div className="w-[900px] max-w-full text-[68px] leading-[68px] mt-5 max-md:text-[40px] max-md:leading-[45px]">
          <div className="w-full max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
            <h3 className="text-[68px] font-normal leading-[68px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
              Meet the experts behind
              <br />
              your natural beauty.
            </h3>
          </div>
        </div>
        <div className="self-center flex w-[711px] max-w-full items-stretch leading-6 mt-5">
          <div className="max-w-[711px] min-w-60 pr-[91px] max-md:max-w-full">
            <p className="text-base font-normal leading-6 max-md:max-w-full">
              At OptiSkin, our team of certified aesthetic doctors, skincare
              specialists, and beauty
              <br />
              professionals share one mission — to help you look and feel your
              best.
            </p>
          </div>
        </div>
      </div>
      
      <div className="items-stretch flex w-[948px] max-w-full gap-2.5 flex-wrap mt-20 max-md:mt-10">
        {teamMembers.map((member, index) => (
          <TeamMember
            key={index}
            name={member.name}
            title={member.title}
            image={member.image}
          />
        ))}
      </div>
    </section>
  );
};

export default Team;
