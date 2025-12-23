import React from 'react';

const BlogCard = ({ 
  title, 
  image, 
  author = "urbanstudio", 
  date = "November 14, 2025" 
}: {
  title: string;
  image: string;
  author?: string;
  date?: string;
}) => {
  return (
    <article className="max-w-[405px] min-w-60 flex-1 shrink basis-[0%] px-[15px]">
      <div className="border bg-[#503B23] w-full gap-[-0.01px] border-solid border-[#503B23]">
        <div className="max-w-full w-[374px] overflow-hidden pb-1.5">
          <img
            src={image}
            className="aspect-[1.5] object-contain w-full"
            alt={title}
          />
        </div>
        <div className="w-full max-w-[374px] gap-2 p-5">
          <div className="flex w-full gap-1 pr-[67px] py-[5px] max-md:pr-5">
            <div className="flex items-center text-sm text-white font-normal whitespace-nowrap leading-none">
              <div className="self-stretch my-auto">
                <div className="text-sm font-normal leading-[14px]">
                  {author}
                </div>
              </div>
            </div>
            <div className="items-center flex gap-1">
              <div className="self-stretch min-h-2 w-6 my-auto px-2">
                <div className="flex min-h-2 w-2 flex-col overflow-hidden items-stretch justify-center">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/4b226ef79e19b68ad4cd40c5983c6b9386cf9e4b?placeholderIfAbsent=true"
                    className="aspect-[1] object-contain w-full flex-1"
                    alt="Date icon"
                  />
                </div>
              </div>
              <div className="self-stretch text-sm text-white font-normal leading-none my-auto">
                <div className="text-sm font-normal leading-[14px]">
                  {date}
                </div>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col text-xl text-white font-normal mt-2">
            <div className="flex">
              <h3 className="text-xl font-normal leading-[30px]">
                {title}
              </h3>
            </div>
          </div>
          <div className="flex w-full flex-col text-base text-white font-medium text-center leading-none mt-2 pt-5">
            <button className="justify-center items-start relative flex gap-6 pl-6 pr-[23px] py-3 max-md:px-5 border border-solid border-white hover:bg-white hover:text-[#503B23] transition-colors">
              <span className="text-base font-medium leading-4 z-0 my-auto">
                Learn more
              </span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

const Blog = () => {
  const blogPosts = [
    {
      title: "Consistent Aesthetic Maintenance",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/d41cb54ecdbd6694e8dfab888738c4cb2af3d62a?placeholderIfAbsent=true"
    },
    {
      title: "Get Radiant Skin Before Big Events",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/dfe3d711bde36edc8da1fc3ee161f2138ee16377?placeholderIfAbsent=true"
    },
    {
      title: "The Truth About Laser Treatments",
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/67109a49a0ed27f917d4648f417ac6ad2864aab9?placeholderIfAbsent=true"
    }
  ];

  return (
    <section className="items-stretch flex w-full flex-col gap-5 pl-[25px] pr-10 py-20 max-md:max-w-full max-md:px-5">
      <div className="justify-center items-stretch flex w-full gap-5 text-[#503b23] flex-wrap max-md:max-w-full">
        <div className="min-w-60 font-normal flex-1 shrink basis-[0%] gap-5 max-md:max-w-full">
          <div className="w-full text-base uppercase tracking-[2px] max-md:max-w-full">
            <h2 className="text-base font-normal leading-6 tracking-[2px] max-md:max-w-full">
              Blog & News
            </h2>
          </div>
          <div className="w-full text-[56px] leading-none mt-5 max-md:max-w-full max-md:text-[40px]">
            <h3 className="text-[56px] font-normal leading-[56px] max-md:max-w-full max-md:text-[40px]">
              Featured In
            </h3>
          </div>
        </div>
        <div className="flex min-w-60 flex-col items-stretch text-base justify-center flex-1 shrink basis-[0%] pt-10 max-md:max-w-full">
          <div className="flex h-[89px] w-full flex-col gap-5 max-md:max-w-full">
            <div className="max-w-[582px] font-normal text-right max-md:max-w-full">
              <div className="flex flex-col max-md:max-w-full">
                <p className="text-base font-normal leading-6 max-md:max-w-full">
                  Expert tips, skincare guides, and aesthetic knowledge —
                  curated for your glow.
                </p>
              </div>
            </div>
            <div className="max-w-[582px] font-medium text-center mt-5">
              <button className="border bg-white flex px-[30px] py-2.5 rounded-[30px] border-solid border-[#503B23] max-md:px-5 hover:bg-[#503B23] hover:text-white transition-colors">
                <div className="flex items-stretch justify-center">
                  <div className="flex flex-col items-center">
                    <div className="text-base font-medium leading-6">
                      Read All
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="w-full max-w-[1200px] mt-5 max-md:max-w-full">
        <div className="flex min-h-[447px] w-full items-stretch justify-center flex-wrap">
          {blogPosts.map((post, index) => (
            <BlogCard
              key={index}
              title={post.title}
              image={post.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
