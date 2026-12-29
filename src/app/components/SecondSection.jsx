import Events from "./Events";
export default function SecondSection() {
  return (
    <>
      <div
        className=" w-full
    bg-[#fce2c5]
    
   "
      >
        <Events />
        <img
          src="/assets/events_bottom.webp"
          alt="Wedding Logo"
          className="w-full mt-10"
        />

        <section className="w-full px-4 md:px-6 pt-8 mt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1200px] mx-auto">
            <div className="bg-[url('/assets/rsvp_bg.webp')] bg-no-repeat bg-cover rounded-xl px-6 py-5 min-h-[360px] flex flex-col items-center text-center">
              <h3 className="cormorant-upright-regular text-[24px] tracking-wider italic text-[#A26700] leading-7 mt-22 px-16">
                Awaiting the Pleasure of Your Company
              </h3>

              <p className="text-[15px] leading-[1.35] tracking-[0.02em] text-[#A26700] playfair-display m-0 max-w-[280px] mt-4">
                Click the link to RSVP
              </p>
              <div className="flex flex-col justify-center items-center">
                <a
                  href="https://wa.me/919818898596"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center"
                >
                  <img
                    src="/assets/whatsapp.png"
                    alt="WhatsApp"
                    className="w-10 mt-3 cursor-pointer"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>

        <p className="text-[12px] md:text-2xl text-[#A26700] jacques-francois-regular uppercase tracking-[4px] font-semibold text-center px-8 mt-25">
          Your Style Guide to Our Wedding Festivities
        </p>
        <h2 className="text-[#A26700] great-vibes-regular text-center md:text-4xl text-[40px] lg:text-[60px] leading-tight mt-4">
          Dress to Celebrate
        </h2>

        <div className="flex flex-col justify-center items-center w-full mt-6">
          <img
            src="/assets/wardrobe2.webp"
            alt="Wedding Wardrobe 1"
            className="w-2/3 mt-3"
          />

          <img
            src="/assets/wardrobe4.webp"
            alt="Wedding Wardrobe 2"
            className="w-2/3 mt-5"
          />
          <img
            src="/assets/wardrobe1.webp"
            alt="Wedding Wardrobe3"
            className="w-2/3 mt-7"
          />
          <img
            src="/assets/wardrobe3.webp"
            alt="Wedding Wardrobe3"
            className="w-2/3 mt-7"
          />
        </div>

        <h2 className="text-[#A26700] playfair-display text-center md:text-2xl text-[18px] lg:text-[34px] leading-tight mt-22 px-4">
          Celebrations are sweeter when shared with loved ones.
        </h2>
        <h2 className="text-[#A26700] playfair-display text-center md:text-xl text-[14px] lg:text-[30px] leading-tight mt-4 px-4">
          As Akshat & Harshika begin their forever, we invite you to be a part
          of the happiness, laughter and memories that make this occasion truly
          special.
        </h2>
        <h2 className="text-[#A26700] cormorant-upright-regular text-center md:text-2xl text-[25px] lg:text-[34px] leading-tight mt-4 px-4">
          Much love,
          <br /> Dadke <br />& <br />
          Nanke Parivar
        </h2>

        <div className="flex flex-col justify-center items-center md:mt-22 mt-12">
          <a
            href="https://invitearc.com/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center"
          >
            {" "}
            <img
              src="/assets/invite.png"
              alt="Wedding Logo"
              className="md:w-17 w-15"
            />
          </a>

          <a
            href="https://www.instagram.com/theinvitearc/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center gap-2 font-serif text-[14px] md:text-[16px] text-[#5A4D33] mt-2"
          >
            <img
              src="/assets/instagram.png"
              alt="Instagram"
              className="object-contain h-3 w-4"
            />

            <span>Follow us on Instagram</span>
          </a>
        </div>

        <img
          src="/assets/temp_bottom.webp"
          alt="Wedding Logo"
          className="w-full mt-4"
        />
      </div>
    </>
  );
}
