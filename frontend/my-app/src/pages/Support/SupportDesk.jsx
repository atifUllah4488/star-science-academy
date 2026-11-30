import Navbar from "../../components/navbar/navbar"
import Footer from "../../components/footer/footer"

const SupportDesk = () => {
  const supportChannels = [
    {
      title: "Email Support",
      description: "Get in touch with our support team via email",
      contact: "support@starscienceacademy.com",
      icon: "📧",
      responseTime: "24-48 hours"
    },
    {
      title: "Phone Support",
      description: "Call us directly for immediate assistance",
      contact: "+92 321-5738457",
      icon: "📞",
      responseTime: "Immediate"
    },
    {
      title: "Hotline Support",
      description: "Our dedicated hotline for urgent queries",
      contact: "+92 300-9126216",
      icon: "☎️",
      responseTime: "Immediate"
    }
  ]

  const services = [
    {
      title: "Academic Counseling",
      description: "Guidance on course selection, study plans, and academic progress",
      icon: "📚"
    },
    {
      title: "Technical Support",
      description: "Assistance with online learning platforms and technical issues",
      icon: "💻"
    },
    {
      title: "Career Guidance",
      description: "Professional guidance for career planning and placement support",
      icon: "🎯"
    },
    {
      title: "Admission Support",
      description: "Help with admission process, eligibility, and documentation",
      icon: "📝"
    },
    {
      title: "Fee & Billing",
      description: "Payment options, fee structure, and billing queries",
      icon: "💰"
    },
    {
      title: "Personal Development",
      description: "Counseling and support for student well-being and development",
      icon: "🌟"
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
              Always Here for You
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white mb-4 sm:mb-6">
              Support{' '}
              <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
                DESK
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto px-2">
              We're committed to providing you with comprehensive support throughout your academic journey
            </p>
          </div>

          {/* Contact Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 md:mb-16">
            {supportChannels.map((channel, index) => (
              <div
                key={index}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 text-center"
              >
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{channel.icon}</div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3">
                  {channel.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300 mb-3 sm:mb-4">{channel.description}</p>
                <p className="text-emerald-400 font-semibold mb-2 text-sm sm:text-base">{channel.contact}</p>
                <p className="text-[10px] sm:text-xs text-slate-400">Response Time: {channel.responseTime}</p>
              </div>
            ))}
          </div>

          {/* Services */}
          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-8 sm:mb-12">Our Support Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{service.icon}</div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 sm:mb-3">{service.title}</h3>
                  <p className="text-xs sm:text-sm md:text-base text-slate-300">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Office Hours */}
          <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 rounded-2xl p-6 sm:p-8 md:p-12 mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8 text-center">Office Hours</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="text-center">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2">Weekdays (Monday - Friday)</h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300">9:00 AM - 6:00 PM</p>
              </div>
              <div className="text-center">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2">Weekends (Saturday - Sunday)</h3>
                <p className="text-xs sm:text-sm md:text-base text-slate-300">10:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-slate-900/50 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 md:p-12">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">Need Immediate Help?</h3>
            <p className="text-xs sm:text-sm md:text-base text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Don't hesitate to reach out. Our support team is ready to assist you with any questions or concerns
            </p>
            <a href="mailto:support@starscienceacademy.com" className="px-6 sm:px-8 py-3 sm:py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/30 transform hover:-translate-y-0.5 transition-all duration-200 inline-block text-sm sm:text-base">
              Contact Us Now
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default SupportDesk
