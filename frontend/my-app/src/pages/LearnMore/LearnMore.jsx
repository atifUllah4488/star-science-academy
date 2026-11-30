import Navbar from "../../components/navbar/navbar"
import Footer from "../../components/footer/footer"
import { Link } from "react-router-dom"

const LearnMore = () => {
  return (
    <main>
      <Navbar />
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-slate-950 text-slate-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16 px-2">
            <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider bg-blue-950/80 border border-blue-500/30 text-blue-400 uppercase shadow-inner mb-4 sm:mb-6">
              More About Us
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white mb-4 sm:mb-6">
              Learn More About{' '}
              <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
                STAR SCIENCE ACADEMY
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto px-2">
              Discover our mission, values, and commitment to academic excellence
            </p>
          </div>

          {/* Content Sections */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-12 mb-12 md:mb-16">
            {/* Mission Section */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-blue-500/50 transition-all duration-300">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-400 mb-3 sm:mb-4">Our Mission</h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
                To empower students with comprehensive knowledge in science, medicine, and engineering through expert mentorship and innovative teaching methodologies. We are dedicated to unlocking academic excellence and igniting curiosity in every student.
              </p>
            </div>

            {/* Vision Section */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-blue-500/50 transition-all duration-300">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-400 mb-3 sm:mb-4">Our Vision</h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
                To be the leading educational institution that nurtures future leaders, scientists, and engineers. We envision a world where every student reaches their full potential and contributes meaningfully to society.
              </p>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-8 sm:mb-12">Why Choose Us?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-emerald-500/50 transition-all duration-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl text-emerald-400">🎓</span>
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 sm:mb-3">Expert Faculty</h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300">
                  Experienced educators and subject matter experts dedicated to student success
                </p>
              </div>

              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-emerald-500/50 transition-all duration-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl text-emerald-400">💡</span>
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 sm:mb-3">Innovative Learning</h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300">
                  Modern teaching methods and comprehensive curriculum design
                </p>
              </div>

              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-emerald-500/50 transition-all duration-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl text-emerald-400">🌟</span>
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 sm:mb-3">Proven Results</h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300">
                  Consistent success rate and outstanding student achievements
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 rounded-2xl p-6 sm:p-8 md:p-12">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">Ready to Transform Your Future?</h3>
            <p className="text-xs sm:text-sm md:text-base text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Join thousands of students who have achieved their dreams with Star Science Academy
            </p>
            <Link to="/explore-courses" className="px-6 sm:px-8 py-3 sm:py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/30 transform hover:-translate-y-0.5 transition-all duration-200 inline-block text-sm sm:text-base">
              Explore Our Courses
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default LearnMore
