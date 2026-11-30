
import {useNavigate} from "react-router-dom";

const features = [
  {
    title: "Expert Faculty",
    description: "Learn from top educators and subject specialists with years of proven success in medical and engineering test prep.",
    badge: "Top Rated",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    title: "Modern Science Labs",
    description: "Hands-on learning with advanced laboratory tools and experimental setups designed for deep conceptual clarity.",
    badge: "Interactive",
    gradient: "from-sky-500 to-blue-600",
  },
  {
    title: "Comprehensive Study Material",
    description: "Access curated notes, practice question banks, mock tests, and past paper analysis tailored for top grades.",
    badge: "Updated",
    gradient: "from-indigo-600 to-violet-600",
  },
  {
    title: "Proven Track Record",
    description: "Consistently producing top position holders and high acceptance rates in leading medical and engineering universities.",
    badge: "98% Success",
    gradient: "from-blue-500 to-cyan-500",
  },
];

const WhyChooseUs = () => {
  const navigate = useNavigate();

  return (
    <section className="reveal py-16 sm:py-20 md:py-28 bg-slate-900 text-slate-100 relative overflow-hidden border-t border-slate-800">
      {/* Background Glows */}
      <div className="absolute top-1/3 left-0 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 md:mb-16 lg:mb-20 px-2">
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider bg-blue-950/80 border border-blue-500/30 text-blue-400 uppercase shadow-inner">
            Excellence & Innovation
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
              Star Science Academy?
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-400 leading-relaxed px-2">
            We combine rigorous academic preparation with state-of-the-art resources to empower every student to reach their fullest potential.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-slate-950/70 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-4 sm:p-5 md:p-6 transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col justify-between"
            >
              {/* Card Accent Highlight Bar */}
              <div className={`absolute top-0 left-4 sm:left-6 right-4 sm:right-6 h-1 rounded-b-full bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

              <div>
                {/* Badge & Number */}
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <span className="text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-1 rounded-full bg-slate-800 text-blue-400 border border-slate-700">
                    {feature.badge}
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-slate-700 group-hover:text-blue-500/40 transition-colors duration-300">
                    0{index + 1}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-blue-400 transition-colors duration-200">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Interactive Arrow */}
              <button
                type="button"
                className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-slate-800/80 flex items-center text-[10px] sm:text-xs font-semibold text-blue-400 opacity-80 group-hover:opacity-100 w-full text-left"
                onClick={() => navigate('/learn-more')}
              >
                <span>
                  Learn Details
                </span>
                <svg
                  className="w-3 sm:w-4 h-3 sm:h-4 ml-1 sm:ml-1.5 transform group-hover:translate-x-1.5 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;