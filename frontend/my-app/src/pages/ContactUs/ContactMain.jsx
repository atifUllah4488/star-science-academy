import { useState } from "react"
import { addDoc, collection, serverTimestamp, query, where, getDocs } from "firebase/firestore"
import { db } from "../../config/firebase"
import { MdEmail, MdHeadsetMic, MdLocationOn } from "react-icons/md"

const contactDetails = [
	{
		icon: MdHeadsetMic,
		title: "Call our team",
		value: "0321 5738457",
		href: "tel:+923215738457",
	},
	{
		icon: MdEmail,
		title: "Email us",
		value: "info@starscienceacademy.com",
		href: "mailto:info@starscienceacademy.com",
	},
	{
		icon: MdLocationOn,
		title: "Visit us",
		value: "Railway Park, Attock City, Pakistan",
		href: "https://maps.google.com/?q=Railway+Park+Attock+City+Pakistan",
	},
]

const ContactMain = () => {
	const [isSending, setIsSending] = useState(false)
	const [feedback, setFeedback] = useState({ type: "", message: "" })

	const handleSubmit = async (event) => {
		event.preventDefault()
		setIsSending(true)
		setFeedback({ type: "", message: "" })

		const form = event.currentTarget
		const formData = new FormData(form)
		const payload = Object.fromEntries(formData.entries())

		try {
			// Check if email already exists in contactSubmissions
			const emailQuery = query(
				collection(db, "contactSubmissions"),
				where("email", "==", payload.email)
			)
			const emailSnapshot = await getDocs(emailQuery)

			if (!emailSnapshot.empty) {
				setFeedback({ 
					type: "error", 
					message: "This email has already been used to send a message. Please use a different email address." 
				})
				setIsSending(false)
				return
			}

			// If email doesn't exist, proceed with submission
			await addDoc(collection(db, "contactSubmissions"), {
				...payload,
				status: "new",
				createdAt: serverTimestamp(),
			})
			setFeedback({ type: "success", message: "Your message was sent successfully." })
			form.reset()
		} catch (error) {
			console.error("Error submitting form:", error)
			setFeedback({ type: "error", message: "We could not send your message. Please try again." })
		} finally {
			setIsSending(false)
		}
	}

	return (
		<section className="px-4 sm:px-6 pb-16 sm:pb-20 md:mt-16 md:px-12 md:pb-28">
			<div className="mx-auto grid max-w-7xl gap-6 sm:gap-8 lg:gap-10 lg:grid-cols-[0.85fr_1.15fr]">
				<div className="space-y-3 sm:space-y-4">
					{contactDetails.map(({ icon: Icon, title, value, href }) => (
						<a
							key={title}
							href={href}
							target={href.startsWith("https") ? "_blank" : undefined}
							rel={href.startsWith("https") ? "noreferrer" : undefined}
							className="flex items-start gap-3 sm:gap-4 border border-slate-800 bg-slate-900/60 p-4 sm:p-5 transition-colors hover:border-emerald-500/60"
						>
							<Icon className="mt-1 h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-emerald-400" />
							<span>
								<span className="block font-semibold text-white text-sm sm:text-base">{title}</span>
								<span className="mt-1 block text-xs sm:text-sm leading-5 sm:leading-6 text-slate-300">{value}</span>
							</span>
						</a>
					))}
				</div>

				<form
					onSubmit={handleSubmit}
					className="border border-slate-800 bg-slate-900/60 p-4 sm:p-5 md:p-6 lg:p-8"
				>
					<h2 className="text-xl sm:text-2xl font-bold text-white">Send us a message</h2>
					<div className="mt-4 sm:mt-6 grid gap-4 sm:gap-5 sm:grid-cols-2">
						<label className="text-xs sm:text-sm font-medium text-slate-300">
							Name
							<input name="name" required className="mt-2 w-full border border-slate-700 bg-slate-950 px-3 sm:px-4 py-2 sm:py-3 text-white outline-none focus:border-emerald-400 text-sm" />
						</label>
						<label className="text-xs sm:text-sm font-medium text-slate-300">
							Email
							<input name="email" type="email" required className="mt-2 w-full border border-slate-700 bg-slate-950 px-3 sm:px-4 py-2 sm:py-3 text-white outline-none focus:border-emerald-400 text-sm" />
						</label>
					</div>
					<label className="mt-4 sm:mt-5 block text-xs sm:text-sm font-medium text-slate-300">
						Message
						<textarea name="message" required rows="5" className="mt-2 w-full resize-y border border-slate-700 bg-slate-950 px-3 sm:px-4 py-2 sm:py-3 text-white outline-none focus:border-emerald-400 text-sm" />
					</label>
						<button type="submit" disabled={isSending} className="mt-4 sm:mt-6 bg-emerald-500 px-5 sm:px-6 py-2.5 sm:py-3 font-semibold text-slate-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 text-sm sm:text-base">
							{isSending ? "Sending..." : "Send message"}
					</button>
				</form>
			</div>

			{feedback.message && (
				<div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="contact-feedback-title">
					<div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6 text-center shadow-2xl sm:p-8">
						<h2 id="contact-feedback-title" className={`text-2xl font-bold ${feedback.type === "success" ? "text-emerald-400" : "text-red-400"}`}>
							{feedback.type === "success" ? "Message sent" : "Something went wrong"}
						</h2>
						<p role="status" className="mt-3 text-slate-300">{feedback.message}</p>
						<button type="button" onClick={() => setFeedback({ type: "", message: "" })} className="mt-6 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-emerald-400">
							Go back
						</button>
					</div>
				</div>
			)}
		</section>
	)
}

export default ContactMain
