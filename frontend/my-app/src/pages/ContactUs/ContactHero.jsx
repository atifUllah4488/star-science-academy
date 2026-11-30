
import ContactHeroImage from "../../assets/contact/contactHeroImage.jpg";

const ContactHero = () => {
  return (
    <section className="relative pb-8 sm:pb-12 md:pb-20 bg-slate-950 text-slate-100 overflow-hidden">
      {/* Banner Container with fixed height and 100% width */}
      <div className="relative w-full h-44 sm:h-52 md:h-64 lg:h-80 overflow-hidden">
        {/* Blurred Image */}
        <img
          src={ContactHeroImage}
          alt="Contact Star Science Academy"
          className="w-full h-full object-cover object-center blur-[1px] scale-105 opacity-40"
        />
        {/* Dark Overlay gradient for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/40"></div>

        {/* Centered Text Overlay */}
        <div className="pt-16 sm:pt-20 absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6">
          <p className="mb-2 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-blue-400">
            Start a conversation
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-white px-2">
            Contact Star Science Academy
          </h1>
          <p className="mt-2 sm:mt-3 max-w-2xl text-xs sm:text-sm md:text-base lg:text-lg text-slate-300 px-4">
            Have a question about admissions, courses, or student support? Our team is ready to help.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;