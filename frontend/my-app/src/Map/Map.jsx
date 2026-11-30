

const LocationMap = () => {
  const mapUrl = "https://maps.google.com/?q=Railway+Park+Attock+City+Pakistan";

  return (
    <section className="py-8 sm:py-12 bg-slate-900 text-slate-100 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="text-center md:text-left">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Visit Our Academy</h2>
            <p className="text-slate-400 text-xs sm:text-sm md:text-base mt-1">
              Railway Park, Attock City, Pakistan
            </p>
          </div>
          
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-md transition-all duration-200 flex items-center justify-center space-x-2 w-full md:w-auto"
          >
            <span>Open in Google Maps</span>
            <svg className="w-3 sm:w-4 h-3 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Embedded Map Frame */}
        <div className="w-full h-64 sm:h-72 md:h-80 lg:h-96 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950 relative">
          <iframe
            title="Star Science Academy Location"
            src="https://maps.google.com/maps?q=Railway+Park+Attock+City+Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0 filter grayscale-[20%] contrast-[110%] invert-[90%] hue-rotate-[180deg]"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;