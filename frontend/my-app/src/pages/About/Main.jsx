

import About1 from "../../assets/about1.jpg";
import About2 from "../../assets/about2.jpg";
import About3 from "../../assets/about3.jpg";

const AboutImages = [
  {
    src: About1,
    alt: "Star Science Academy Campus",
    title: "A Place to Grow",
    text: "A focused learning environment designed to help students build confidence and achieve their goals.",
  },
  {
    src: About2,
    alt: "Star Science Academy Students",
    title: "Curiosity in Action",
    text: "Our students learn through meaningful practice, thoughtful questions, and a commitment to improvement.",
  },
  {
    src: About3,
    alt: "Star Science Academy Faculty",
    title: "Guided by Experts",
    text: "Dedicated teachers provide the mentorship and subject expertise students need to move forward.",
  },
]


const AboutMain = () => {
  return (
    <main className="bg-slate-950 text-slate-100 min-h-screen pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <header className="text-center max-w-3xl mx-auto mb-12 md:mb-16 lg:mb-20 px-2">
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider bg-blue-950/80 border border-blue-500/30 text-blue-400 uppercase shadow-inner mb-4 sm:mb-6">
            About Star Science Academy
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white mb-4 sm:mb-6">
            Inspiring the Next Generation of{' '}
            <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
              Scientists
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 leading-relaxed px-2">
            Star Science Academy combines expert teaching, practical learning, and personal mentorship to help students turn their ambition into achievement.
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" aria-label="About Star Science Academy">
          {AboutImages.map((image) => (
            <article key={image.title} className="overflow-hidden bg-slate-900/70 border border-slate-800 rounded-2xl hover:border-blue-500/50 transition-colors duration-300">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 sm:p-5 md:p-6">
                <h2 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">{image.title}</h2>
                <p className="text-xs sm:text-sm md:text-base text-slate-400 leading-relaxed">{image.text}</p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>

  )
}

export default AboutMain;