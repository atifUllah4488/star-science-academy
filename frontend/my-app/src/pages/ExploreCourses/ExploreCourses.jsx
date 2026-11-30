import Navbar from "../../components/navbar/navbar"
import Footer from "../../components/footer/footer"

import {useNavigate} from "react-router-dom"

const ExploreCourses = () => {

  const navigate = useNavigate()

  const courses = [
    {
      title: "Science Fundamentals",
      description: "Comprehensive coverage of physics, chemistry, and biology with hands-on experiments",
      icon: "🔬"
    },
    {
      title: "Medical Preparation",
      description: "Targeted preparation for medical entrance exams with expert guidance",
      icon: "🏥"
    },
    {
      title: "Engineering Excellence",
      description: "In-depth engineering concepts and problem-solving strategies",
      icon: "⚙️"
    },
    {
      title: "Advanced Mathematics",
      description: "Master complex mathematical concepts and problem-solving techniques",
      icon: "📐"
    },
    {
      title: "Test Preparation",
      description: "Strategic preparation for competitive entrance examinations",
      icon: "📚"
    },
    {
      title: "Personal Mentorship",
      description: "One-on-one guidance and personalized learning plans",
      icon: "👨‍🏫"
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
              Our Programs
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white mb-4 sm:mb-6">
              Explore Our{' '}
              <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
                COURSES
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto px-2">
              We offer a comprehensive range of courses designed to help you achieve your academic goals
            </p>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 md:mb-16">
            {courses.map((course, index) => (
              <div
                key={index}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 group cursor-pointer"
              >
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  {course.icon}
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3">
                  {course.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
                  {course.description}
                </p>
              </div>
            ))}
          </div>

          {/* Features Section */}
          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-8 sm:mb-12">What You'll Get</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-lg sm:text-xl text-blue-400">✓</span>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">Structured Learning Path</h3>
                  <p className="text-xs sm:text-sm md:text-base text-slate-300">
                    Follow a carefully designed curriculum that builds your knowledge progressively
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-lg sm:text-xl text-blue-400">✓</span>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">Expert Instructors</h3>
                  <p className="text-xs sm:text-sm md:text-base text-slate-300">
                    Learn from experienced educators with proven track records
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-lg sm:text-xl text-blue-400">✓</span>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">24/7 Support</h3>
                  <p className="text-xs sm:text-sm md:text-base text-slate-300">
                    Get help whenever you need it from our dedicated support team
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-lg sm:text-xl text-blue-400">✓</span>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">Flexible Schedule</h3>
                  <p className="text-xs sm:text-sm md:text-base text-slate-300">
                    Choose learning times that fit your lifestyle and commitments
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-emerald-600/20 to-blue-600/20 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 md:p-12">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">Ready to Enroll?</h3>
            <p className="text-xs sm:text-sm md:text-base text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Take the first step towards achieving your academic and career goals
            </p>
            <button className="px-6 sm:px-8 py-3 sm:py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/30 transform hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base" onClick={() => navigate('/contact')}>
              Contact Us to Enroll
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default ExploreCourses
