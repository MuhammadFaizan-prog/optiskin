import React from 'react';

const InstagramGallery = () => {
  const images = [
    "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/029f4aa92c95712ac8ed2e71f39f3550dd259c9e?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/0d302bff66c792228727265dbd449d06a3e81a9f?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/df544cbf40b825f697327de7ddd5785c2169eff5?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/1845b05d33209e4b1653070cdf952d991c740ecb?placeholderIfAbsent=true"
  ];

  return (
    <section className="w-full bg-[#5b6a55] py-10 px-10 max-md:px-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 max-md:flex-col max-md:gap-4">
        <h2 className="text-white text-xl font-normal">
          Follow Our Instagram
        </h2>
        <a 
          href="https://instagram.com/optiskin_beauty" 
          target="_blank" 
          rel="noopener noreferrer"
          className="border border-white text-white px-6 py-2 rounded-full text-sm hover:bg-white hover:text-[#5b6a55] transition-colors"
        >
          @optiskin_beauty
        </a>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-4 gap-0 max-md:grid-cols-2">
        {images.map((image, index) => (
          <div key={index} className="aspect-square overflow-hidden">
            <img
              src={image}
              alt={`Instagram post ${index + 1}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default InstagramGallery;
