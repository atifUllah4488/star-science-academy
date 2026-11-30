

import { useNavigate } from 'react-router-dom';
import departmentImage from '../../assets/Faculty/department.jpg';
import BooksImage from '../../assets/Faculty/book.png';
import contactUsImage from '../../assets/Faculty/cont us.png';

const FacultySection = [
    {
      src: departmentImage,
      name: "Department Overview",
      title: "Campus Departments",
      description: "Informations About All Departments",
      alt: "Departments",
      route: "/departments"
    },
    {
      src: BooksImage,
      name: "Faculty Excellence",
      title: "Qualified Professors",
      description: "Experienced and Quielified Professors.",
      alt: "Book",
      route: "/faculty-excellence"
    },
    {
      src: contactUsImage,
      name: "Need Guidance",
      title: "Support Desk",
      description: "Contact Us for More Information",
      alt: "Contact Us",
      route: "/support-desk"
    }
]

const Faculty = () => {
    const navigate = useNavigate();
    return (
    <section className="reveal py-16 sm:py-20 md:py-28 bg-slate-900 text-slate-100 relative overflow-hidden border-t border-slate-800">
      {/* Background Accent Lights */}
      <div className="absolute top-1/4 -right-10 sm:-right-20 w-40 sm:w-64 md:w-80 h-40 sm:h-64 md:h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 -left-10 sm:-left-20 w-40 sm:w-64 md:w-80 h-40 sm:h-64 md:h-80 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 md:mb-16 lg:px-4">
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider bg-blue-950/80 border border-blue-500/30 text-blue-400 uppercase shadow-inner">
            World-Class Mentorship
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Our Exceptional{' '}
            <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
              Faculty
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-400 leading-relaxed px-2">
            Meet our dedicated team of experienced professors, subject specialists, and educators committed to your academic success.
          </p>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FacultySection.map((item, index) => (
            <div
              key={index}
              className="group bg-slate-950/70 border border-slate-800 hover:border-blue-500/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container with Hover Zoom */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 md:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-200">
                    {item.name}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-blue-400 font-medium mb-2 sm:mb-3">
                    {item.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                {/* Read More Button */}
                <button onClick={() => navigate(item.route)} className="w-full mt-3 sm:mt-4 py-2 sm:py-2.5 px-3 sm:px-4 bg-slate-900 hover:bg-blue-600 text-slate-200 hover:text-white font-semibold text-xs sm:text-sm rounded-xl border border-slate-700/80 hover:border-blue-600 transition-all duration-200 shadow-sm flex items-center justify-center space-x-2">
                  <span>Read More</span>
                  <svg
                    className="w-3 sm:w-4 h-3 sm:h-4 transform group-hover:translate-x-1 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    )
}

export default Faculty