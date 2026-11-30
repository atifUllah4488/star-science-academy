

import chemistryImage from "../../assets/department/chemistry.jpg";
import computerScienceImage from "../../assets/department/computer.jpg";
import mathImage from "../../assets/department/maths.jpg";
import physicsImage from "../../assets/department/physics.jpg";
import englishImage from "../../assets/department/english.jpg";
import BiologyImage from "../../assets/department/bio.jpg";


const OurCourses = [
  { src: chemistryImage, title: "CHEMISTRY DEPARTMENT", description: "MR Muhammad Tariq Naumani Associate Professor in Chemistry, Government Post Graduate Collage Attock. Ex Lecturer in Chemistry, FG Degree Collage, Wah Cantt. Bsc From Punjab University, Lahore. BEd From Punjab University, Lahore.MSc Chemestry From QUAID-E-AZAM University, Islamabad. Cert. Pharmacy, Punjab Pharmacy Council, Lahore. Research : effect of catalyst on trimethyl silylation of silicate minerals. publication in chemical journal in kulalampur, Malaysia." },
  { src: computerScienceImage, title: "Computer Science Department", description: "Ms Saira Khan Bank Officer in Bank of the Punjab. EX LECTURER in Government Post Graduate Collage. BCS From Fatimah Jinnah University, Rawalpindi. MS From Comsats University." },
  { src: mathImage, title: "MATHS DEPARTMENT", description: "MR Khallid Javed Siddiqui Assistant Professor in Mathematics, Postgraduate College, Attock. Bsc From Punjab University. Msc From Punjab University. (Gold Medalist)" },
  { src: physicsImage, title: "PHYSICS DEPARTMENT", description: "Muhammad Umair Tariq BE Mechanical Engineering (SMME NUST)MS Mechanical Engineering (SMME NUST)Experience in Design and Simulation 7+ years Experience across KS3 (All sciences) to KS5 (Physics)Multidimensional Problem solving approach" },
  { src: englishImage, title: "ENGLISH DEPARTMENT", description: "Mr Shakil Ahmed Assistant Professor in English, Postgraduate College, Attock BA From Punjab University lahore. MA English From Punjab University lahore. TEFL From Allama Iqbal Open University Islamabad." },
  { src: BiologyImage, title: "BIOLOGY DEPARTMENT", description: "Ms Sadia. Punjab Education Department Bsc From Punjab University, lahore Msc Zoology From PMAS Arid Agriculture University, Rawalpindi." }
]

const Courses = () => {
  return (
    <section className="reveal py-16 sm:py-20 bg-slate-900 text-slate-100 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-white px-2">
          Our <span className="text-blue-400">Department</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {OurCourses.map((dept, index) => (
            <div
              key={index}
              className="group bg-slate-950/70 border border-slate-800 hover:border-blue-500/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container with Hover Zoom */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                <img
                  src={dept.src}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 md:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                <div>
                  <p className="text-[20px] text-blue-400 font-medium mb-2 sm:mb-3">
                    {dept.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed ">
                    {dept.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Courses
