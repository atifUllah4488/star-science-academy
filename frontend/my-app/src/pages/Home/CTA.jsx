
// import { FaPhoneVolume, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa6";
// import { IoMailUnreadOutline } from "react-icons/io5";
// import { FaFacebook } from "react-icons/fa";

// const contactFeatures = [
//   {
//     icon: <FaPhoneVolume className="text-2xl text-blue-400" />,
//     title: "Direct Call",
//     description: "Connect immediately with our admissions counselor for instant support.",
//     link: "tel:+923000000000"
//   },
//   {
//     icon: <IoMailUnreadOutline className="text-2xl text-blue-400" />,
//     title: "Email Support",
//     description: "Send us your queries and receive detailed academic guidance.",
//     link: "mailto:info@starscience.edu"
//   },
//   {
//     icon: <FaLinkedin className="text-2xl text-blue-400" />,
//     title: "LinkedIn",
//     description: "Follow our professional network for faculty updates and news.",
//     link: "#"
//   },
//   {
//     icon: <FaInstagram className="text-2xl text-blue-400" />,
//     title: "Instagram",
//     description: "Explore campus life, student activities, and achievements.",
//     link: "#"
//   },
//   {
//     icon: <FaTwitter className="text-2xl text-blue-400" />,
//     title: "Twitter",
//     description: "Get real-time announcements, test schedules, and updates.",
//     link: "#"
//   },
//   {
//     icon: <FaFacebook className="text-2xl text-blue-400" />,
//     title: "Facebook",
//     description: "Follow our professional network for faculty updates and news.",
//     link: "#"
//   },
// ];

// const CTA = () => {
//   return (
//     <section className="reveal py-16 md:py-24 bg-slate-900 text-slate-100 border-t border-slate-800">
//       <div className="max-w-7xl mx-auto px-6 md:px-12">
        
//         {/* Header */}
//         <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
//           <h2 className="text-3xl sm:text-4xl font-bold text-white">
//             Ready to Transform Your Academic Journey?
//           </h2>
//           <p className="text-slate-400 text-base sm:text-lg">
//             Reach out through any of our channels to get started with Star Science Academy.
//           </p>
//         </div>

//         {/* 3 Columns on lg, 1 Column on sm */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {contactFeatures.map((item, index) => (
//             <a
//               key={index}
//               href={item.link}
//               className="bg-slate-800 border border-slate-700/60 hover:border-blue-500/50 p-6 rounded-xl transition-all duration-200 flex flex-col items-start space-y-3 group"
//             >
//               <div className="p-3 bg-slate-900 rounded-lg group-hover:bg-blue-600/20 transition-colors">
//                 {item.icon}
//               </div>
//               <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
//                 {item.title}
//               </h3>
//               <p className="text-sm text-slate-400 leading-relaxed">
//                 {item.description}
//               </p>
//             </a>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default CTA;