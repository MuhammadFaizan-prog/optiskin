import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
    newsletter: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full gap-5 max-md:max-w-full">
      <div className="w-full text-base max-md:max-w-full">
        <label className="w-full text-[#503b23] font-medium leading-none pb-2.5 max-md:max-w-full block">
          <span className="text-base font-medium leading-4 max-md:max-w-full">
            <span style={{color: 'rgba(80,59,35,1)'}}>Full Name </span>
            <span style={{color: 'rgba(91,106,85,1)'}}>*</span>
          </span>
        </label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleInputChange}
          placeholder="Enter your full name"
          required
          className="justify-center border flex w-full overflow-hidden text-[#bebebe] font-normal bg-neutral-50 pt-3 pb-[13px] px-6 border-solid border-[#F3F3F3] max-md:max-w-full max-md:px-5 focus:outline-none focus:border-[#503B23]"
        />
      </div>
      
      <div className="w-full mt-5 max-md:max-w-full">
        <div className="flex items-stretch gap-5 text-base">
          <div className="max-w-[471px] flex-1 pb-[3px]">
            <label className="w-full text-[#503b23] font-medium leading-none pb-2.5 block">
              <span className="text-base font-medium leading-4">
                <span style={{color: 'rgba(80,59,35,1)'}}>Phone Number </span>
                <span style={{color: 'rgba(91,106,85,1)'}}>*</span>
              </span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              required
              className="justify-center border flex w-full overflow-hidden text-[#bebebe] font-normal bg-neutral-50 pt-3 pb-[13px] px-6 border-solid border-[#EAEAEA] max-md:px-5 focus:outline-none focus:border-[#503B23]"
            />
          </div>
          <div className="max-w-[471px] flex-1 pb-[3px]">
            <label className="w-full text-[#503b23] font-medium leading-none pb-2.5 block">
              <span className="text-base font-medium leading-4">
                <span style={{color: 'rgba(80,59,35,1)'}}>Email </span>
                <span style={{color: 'rgba(91,106,85,1)'}}>*</span>
              </span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email address"
              required
              className="justify-center border flex w-full overflow-hidden text-[#bebebe] font-normal bg-neutral-50 pt-3 pb-[13px] px-6 border-solid border-[#EAEAEA] max-md:px-5 focus:outline-none focus:border-[#503B23]"
            />
          </div>
        </div>
      </div>
      
      <div className="w-full text-base mt-5 max-md:max-w-full">
        <label className="w-full text-[#503b23] font-medium leading-none pb-2.5 max-md:max-w-full block">
          <span className="text-base font-medium leading-4 max-md:max-w-full">
            <span style={{color: 'rgba(80,59,35,1)'}}>Message </span>
            <span style={{color: 'rgba(91,106,85,1)'}}>*</span>
          </span>
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          placeholder="How can we help you?"
          rows={8}
          required
          className="justify-center border flex min-h-[200px] w-full overflow-hidden text-[#c9c1c1] font-normal leading-none bg-neutral-50 pt-[13px] px-6 border-solid border-[#EAEAEA] max-md:max-w-full max-md:px-5 focus:outline-none focus:border-[#503B23] resize-none"
        />
      </div>

      <div className="flex items-center gap-3 mt-5">
        <input
          type="checkbox"
          name="newsletter"
          id="newsletter"
          checked={formData.newsletter}
          onChange={handleInputChange}
          className="w-4 h-4 accent-[#503B23]"
        />
        <label htmlFor="newsletter" className="text-base text-[#503b23] font-normal">
          Sign up for our monthly newsletters.
        </label>
      </div>
      
      <div className="flex w-full flex-col text-base text-white font-medium text-center leading-none mt-5 max-md:max-w-full">
        <button
          type="submit"
          className="max-w-[471px] justify-center border bg-[#503B23] relative flex px-6 py-[9px] rounded-[30px] border-solid border-[#503B23] max-md:px-5 hover:bg-[#6b4d2f] transition-colors"
        >
          <span className="text-base font-medium leading-[18px]">
            Send Message
          </span>
        </button>
      </div>
    </form>
  );
};

const Appointment = () => {
  return (
    <section className="items-center flex w-full gap-20 flex-wrap px-10 py-20 max-md:max-w-full max-md:px-5">
      <div className="justify-center items-stretch border self-stretch flex min-w-60 flex-col grow shrink w-[442px] gap-5 my-auto p-10 border-solid border-[#503B23] max-md:max-w-full max-md:px-5">
        <div className="max-w-[552px] w-[471px] text-xl text-[#503b23] font-normal">
          <div className="w-full max-md:max-w-full">
            <h2 className="text-xl font-normal leading-[30px] max-md:max-w-full">
              Contact Us
            </h2>
          </div>
        </div>
        <div className="max-w-[552px] w-[471px] mt-5">
          <ContactForm />
        </div>
      </div>
      
      <div className="self-stretch min-w-60 grow shrink w-[443px] gap-5 my-auto p-10 max-md:max-w-full max-md:px-5">
        <div className="w-full text-base text-[#503b23] font-normal gap-5 max-md:max-w-full">
          <div className="w-full whitespace-nowrap uppercase tracking-[2px] max-md:max-w-full">
            <h2 className="text-base font-normal leading-6 tracking-[2px] max-md:max-w-full">
              Contact Us
            </h2>
          </div>
          <div className="w-full text-[56px] leading-[56px] mt-5 max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
            <h3 className="text-[56px] font-normal leading-[56px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
              We look forward to
              <br />
              meeting you
            </h3>
          </div>
          <div className="max-w-[472px] w-full leading-6 mt-5 max-md:max-w-full">
            <p className="text-base font-normal leading-6 max-md:max-w-full">
              We look forward to meeting you and offering the care and
              <br />
              expertise you deserve. To expedite a request for a
              <br />
              consultation, message us securely. You may also contact
              <br />
              the office by phone at 212-828-3120, or fill out the
              <br />
              information below.
            </p>
          </div>
        </div>
        
        <div className="w-full text-[#503b23] font-normal gap-5 mt-5 max-md:max-w-full">
          <div className="justify-center items-stretch flex w-full gap-[19.99px] max-md:max-w-full">
            <div className="flex-1 shrink basis-[0%] gap-2">
              <div className="w-full text-xl">
                <h4 className="text-xl font-normal leading-[30px]">
                  Opening Hours
                </h4>
              </div>
              <div className="w-full text-base gap-1 mt-2">
                <div className="w-full">
                  <p className="text-base font-normal leading-6">
                    Mon – Fri : 9AM – 4PM
                  </p>
                </div>
                <div className="w-full mt-1">
                  <p className="text-base font-normal leading-6">
                    Sunday: 9AM – 4PM
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 shrink basis-[0%] gap-2">
              <div className="w-full text-xl whitespace-nowrap">
                <h4 className="text-xl font-normal leading-[30px]">
                  Contact
                </h4>
              </div>
              <div className="w-full text-base gap-1 mt-2">
                <div className="w-full">
                  <p className="text-base font-normal leading-6">
                    212-828-3120
                  </p>
                </div>
                <div className="w-full whitespace-nowrap mt-1">
                  <p className="text-base font-normal leading-6">
                    info@optiskinmedical.com
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full gap-2 mt-5 max-md:max-w-full">
            <div className="w-full text-xl whitespace-nowrap max-md:max-w-full">
              <h4 className="text-xl font-normal leading-[30px] max-md:max-w-full">
                Address
              </h4>
            </div>
            <div className="w-full text-base mt-2 max-md:max-w-full">
              <p className="text-base font-normal leading-6 max-md:max-w-full">
                1150 Fifth Ave, Suite 1A
                <br />
                New York, NY 10128
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col relative min-h-[150px] w-full mt-5 max-md:max-w-full">
          <img
            src="https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/082c44c3f5c7f9b836cd5ea531eaab3557dc544d?placeholderIfAbsent=true"
            className="absolute h-full w-full object-cover inset-0"
            alt="Location map"
          />
          <div className="relative flex min-h-[150px] w-full max-md:max-w-full" />
        </div>
      </div>
    </section>
  );
};

export default Appointment;
