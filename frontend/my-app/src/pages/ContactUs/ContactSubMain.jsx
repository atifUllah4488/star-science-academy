
import ContactMainImage from "../../assets/contact/contactMainImage.jpg";

const ContactSubMain = () => {
	return (
		<section className="border-t border-slate-800 px-4 sm:px-6 py-12 sm:py-16 md:px-12 md:py-20">
			<div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 md:grid-cols-2">
				<div>
					<img
						src={ContactMainImage}
						alt="Contact Us"
						className="w-full h-auto max-h-[200px] md:max-h-[250px] md:w-full object-cover rounded-2xl"
					/>
					<p className="pt-3 sm:pt-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-emerald-400">Helpful information</p>
					<h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-white">We make it easy to reach us.</h2>
				</div>
				<div className="space-y-4 sm:space-y-6 text-slate-300">
					<div>
						<h3 className="font-semibold text-white text-sm sm:text-base">When will I hear back?</h3>
						<p className="mt-2 text-xs sm:text-sm leading-6 sm:leading-7">Our team usually responds within one working day. Urgent questions are best handled by phone.</p>
					</div>
					<div>
						<h3 className="font-semibold text-white text-sm sm:text-base">Admissions and course questions</h3>
						<p className="mt-2 text-xs sm:text-sm leading-6 sm:leading-7">Include your preferred course and a phone number so an advisor can give you a useful answer.</p>
					</div>
				</div>
			</div>
		</section>
	)
}

export default ContactSubMain
