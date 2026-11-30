import Navbar from "../../components/navbar/navbar"
import Footer from "../../components/footer/footer"
import { Link } from "react-router-dom"

const FacultyExcellence = () => {
  const faculty = [
    {
      name: "MR M. ILYAS.",
      specialization: "Physics & Quantum Mechanics",
      qualification: "Ph.D. Physics",
      experience: "40+ years",
      icon: "👨‍🎓"
    },
    {
      name: "Ms Saira Khan.",
      specialization: "Chemistry & Organic Synthesis",
      qualification: "M.Sc. Chemistry",
      experience: "35+ years",
      icon: "👩‍🎓"
    },
    {
      name: "Ms Sadia.",
      specialization: "Biology & Genetics",
      qualification: "Ph.D. Biology",
      experience: "38+ years",
      icon: "👩‍🎓"
    },
    {
      name: "MR Khallid Javed Siddiqui",
      specialization: "Mathematics & Calculus",
      qualification: "M.A. Mathematics",
      experience: "45+ years",
      icon: "👨‍🎓"
    },
    {
      name: "Ms Saira Khan.",
      specialization: "Computer Science",
      qualification: "Ph.D. Computer Science",
      experience: "36+ years",
      icon: "👩‍🎓"
    },
    {
      name: "Mr Shakil Ahmed",
      specialization: "English & Literature",
      qualification: "M.A. English",
      experience: "40+ years",
      icon: "👨‍🎓"
    },
    {
      name: "Muhammad Umair Tariq",
      specialization: " BE Mechanical Engineering (SMME NUST) and MS Mechanical Engineering (SMME NUST)",
      qualification: "Experience in Design and Simulation",
      experience: "7+ years",
      icon: "👨‍🎓"
    }
  ]


  const qualities = [
    {
      title: "Expertise",
      description: "Master-level knowledge and specialized certifications in their fields",
      icon: "🎯"
    },
    {
      title: "Dedication",
      description: "Committed to student success and personal growth",
      icon: "❤️"
    },
    {
      title: "Innovation",
      description: "Modern teaching methods and continuous curriculum updates",
      icon: "💡"
    },
    {
      title: "Mentorship",
      description: "Personal guidance and career counseling for students",
      icon: "🤝"
    },
    {
      title: "Accessibility",
      description: "Available for student consultations and doubt clearing sessions",
      icon: "🔓"
    },
    {
      title: "Excellence",
      description: "Consistent achievement of outstanding academic results",
      icon: "⭐"
    }
  ]

  return (
    <main>
      <Navbar />
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-slate-950 text-slate-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16 px-2">
            <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider bg-blue-950/80 border border-blue-500/30 text-blue-400 uppercase shadow-inner mb-4 sm:mb-6">
              World-Class Mentorship
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white mb-4 sm:mb-6">
              Faculty{' '}
              <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
                EXCELLENCE
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto px-2">
              Meet our team of highly qualified and experienced professors dedicated to your academic success
            </p>
          </div>

          {/* Faculty Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 mb-12 md:mb-16">
            {faculty.map((prof, index) => (
              <div
                key={index}
                className={`bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 ${index === faculty.length - 1 ? "sm:col-start-2" : ""
                  }`}
              >
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 text-center">
                  {prof.icon}
                </div>

                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 text-center">
                  {prof.name}
                </h3>

                <p className="text-emerald-400 text-xs sm:text-sm font-semibold mb-2 text-center">
                  {prof.specialization}
                </p>

                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-slate-300 text-center">
                  <p>
                    <span className="font-semibold">Qualification:</span>{" "}
                    {prof.qualification}
                  </p>
                  <p>
                    <span className="font-semibold">Experience:</span>{" "}
                    {prof.experience}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Qualities Section */}
          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-8 sm:mb-12">What Makes Our Faculty Exceptional?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {qualities.map((quality, index) => (
                <div
                  key={index}
                  className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{quality.icon}</div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 sm:mb-3">{quality.title}</h3>
                  <p className="text-xs sm:text-sm md:text-base text-slate-300">{quality.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 rounded-2xl p-6 sm:p-8 md:p-12">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">Learn from the Best</h3>
            <p className="text-xs sm:text-sm md:text-base text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Our faculty is committed to providing personalized attention and guidance to help you achieve your academic goals
            </p>
            <Link to="/explore-courses" className="px-6 sm:px-8 py-3 sm:py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/30 transform hover:-translate-y-0.5 transition-all duration-200 inline-block text-sm sm:text-base">
              Enroll in Our Courses
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default FacultyExcellence
