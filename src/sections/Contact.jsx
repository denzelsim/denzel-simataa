import { useState } from 'react'
import { Send } from 'lucide-react'
import { CONTACT_INFO, SOCIAL_LINKS } from '../constants/data'

const initialForm = {
	name: '',
	email: '',
	subject: '',
	message: '',
}

function Contact() {
	const [sent, setSent] = useState(false)
	const [sending, setSending] = useState(false)
	const [error, setError] = useState('')
	const [form, setForm] = useState(initialForm)

	async function handleSubmit(event) {
		event.preventDefault()
		setSending(true)
		setError('')

		try {
			const response = await fetch('https://formsubmit.co/ajax/denzelsimataa97@gmail.com', {
				method: 'POST',
				headers: {
					Accept: 'application/json',
				},
				body: new URLSearchParams({
					name: form.name,
					email: form.email,
					subject: form.subject,
					message: form.message,
					_captcha: 'false',
					_template: 'table',
				}),
			})

			if (!response.ok) {
				throw new Error('Message could not be sent.')
			}

			setSent(true)
			setForm(initialForm)
		} catch {
			setError('Unable to send your message right now. Please try again in a moment.')
		} finally {
			setSending(false)
		}
	}

	return (
		<section id="contact" aria-labelledby="contact-heading" className="w-full bg-background pt-10 pb-20">
			<div className="mx-auto max-w-7xl px-6 md:px-16">
				<div className="mb-8">
					<p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
						Let&apos;s talk
					</p>
					<h2 id="contact-heading" className="text-5xl font-extrabold tracking-tight leading-none md:text-7xl">
						Contact
					</h2>
				</div>

				<div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_380px]">
					<div>
						{sent ? (
							<div className="border border-border p-10 text-center">
								<div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background">
									<Send size={22} />
								</div>
								<h3 className="mb-2 text-xl font-bold">Message sent!</h3>
								<p className="text-sm text-muted-foreground">I&apos;ll get back to you within 24 hours.</p>
								<button
									type="button"
									onClick={() => setSent(false)}
									className="mt-6 text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
								>
									Send another message
								</button>
							</div>
						) : (
							<form onSubmit={handleSubmit} className="space-y-5">
								<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
									<div>
										<label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
											Name
										</label>
										<input
											type="text"
											required
											placeholder="Enter your name"
											value={form.name}
											onChange={(event) => setForm({ ...form, name: event.target.value })}
											className="w-full border border-border bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none"
										/>
									</div>
									<div>
										<label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
											Email
										</label>
										<input
											type="email"
											required
											placeholder="Enter your email"
											value={form.email}
											onChange={(event) => setForm({ ...form, email: event.target.value })}
											className="w-full border border-border bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none"
										/>
									</div>
								</div>

								<div>
									<label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
										Subject
									</label>
									<input
										type="text"
										required
										placeholder="Project inquiry"
										value={form.subject}
										onChange={(event) => setForm({ ...form, subject: event.target.value })}
										className="w-full border border-border bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none"
									/>
								</div>

								<div>
									<label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
										Message
									</label>
									<textarea
										required
										rows={6}
										placeholder="Enter your message"
										value={form.message}
										onChange={(event) => setForm({ ...form, message: event.target.value })}
										className="w-full resize-none border border-border bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none"
									/>
								</div>

								<button
									type="submit"
									disabled={sending}
									className="inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-3.5 text-sm font-semibold text-background transition-colors hover:opacity-90"
								>
									<Send size={14} />
									{sending ? 'Sending...' : 'Send Message'}
								</button>

								{error ? <p className="text-sm text-red-500">{error}</p> : null}
							</form>
						)}
					</div>

					<div className="space-y-8">
						<div>
							<h3 className="mb-4 text-lg font-bold">Let&apos;s build something together.</h3>
							<p className="text-sm leading-relaxed text-muted-foreground">
								I&apos;m open to freelance projects, full-time opportunities, and technical collaborations.
								Drop me a message and I&apos;ll respond within 24 hours.
							</p>
						</div>

						<div className="space-y-4">
							{CONTACT_INFO.map(({ icon: Icon, label, value }) => (
								<div key={label} className="flex items-center gap-4 border-b border-border pb-4 last:border-0 last:pb-0">
									<div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-border">
										<Icon size={14} />
									</div>
									<div>
										<p className="text-xs uppercase tracking-widest text-muted-foreground">
											{label}
										</p>
										<p className="text-sm font-medium">{value}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Contact