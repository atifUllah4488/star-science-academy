import Navbar from "../../components/navbar/navbar"
import Footer from "../../components/footer/footer"
import { Link } from "react-router-dom"

const DepartmentOverview = () => {
  const departments = [
    {
      name: "Physics Department",
      description: "Comprehensive study of mechanics, thermodynamics, electromagnetism, and modern physics",
      icon: "⚛️"
    },
    {
      name: "Chemistry Department",
      description: "Organic, inorganic, and physical chemistry with laboratory experiments",
      icon: "🧪"
    },
    {
      name: "Biology Department",
      description: "Molecular biology, genetics, ecology, and human physiology",
      icon: "🧬"
    },
    {
      name: "Mathematics Department",
      description: "Algebra, calculus, geometry, and advanced problem-solving techniques",
      icon: "📐"
    },
    {
      name: "English Department",
      description: "Literature, communication, writing skills, and language development",
      icon: "📚"
    },
    {
      name: "Computer Science",
      description: "Programming, algorithms, data structures, and software development",
      icon: "💻"
    }
  ]

  return (
    <main>
      <Navbar />
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-slate-950 text-slate-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          {/* Header */}
          <div className="text-center mb-16 md:mb-24 lg:mb-32 px-2">
            <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider bg-blue-950/80 border border-blue-500/30 text-blue-400 uppercase shadow-inner mb-4 sm:mb-6">
              Campus Academic Structure
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white mb-4 sm:mb-6">
              Department{' '}
              <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
                OVERVIEW
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto px-2">
              Explore our diverse academic departments and specialized programs
            </p>
          </div>

          {/* Departments Grid */}
          <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 md:mb-16">
            {departments.map((dept, index) => (
              <div
                key={index}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{dept.icon}</div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3">
                  {dept.name}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
                  {dept.description}
                </p>
              </div>
            ))}
          </div>

          {/* Department Features */}
          <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 rounded-2xl p-6 sm:p-8 md:p-12 mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8 text-center">Why Choose Our Departments?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl">👨‍🏫</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">Expert Faculty</h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300">Highly qualified professors with years of industry experience</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl">🔬</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">Modern Facilities</h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300">State-of-the-art laboratories and learning resources</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl">🏆</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">Excellence</h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300">Proven track record of student achievements</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-slate-900/50 border border-blue-500/30 rounded-2xl p-6 sm:p-8 md:p-12">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">Interested in Our Departments?</h3>
            <p className="text-xs sm:text-sm md:text-base text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Choose your preferred department and begin your journey towards academic excellence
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

export default DepartmentOverview
