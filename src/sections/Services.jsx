import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../constants/data'

function ServiceCard({ icon: Icon, title, desc, tags }) {
	return (
		<article className="group border border-border p-8 transition-colors duration-300 hover:border-foreground">
			<div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
				<Icon size={20} />
			</div>

			<h3 className="mb-3 text-xl font-bold text-foreground">
				{title}
			</h3>

			<p className="mb-6 text-sm leading-relaxed text-foreground/55">
				{desc}
			</p>

			<ul className="flex flex-wrap gap-2">
				{tags.map((tag) => (
					<li
						key={tag}
						className="rounded-full border border-border px-3 py-1 text-xs text-foreground"
					>
						{tag}
					</li>
				))}
			</ul>
		</article>
	)
}

function Services() {
	return (
		<section id="services" aria-labelledby="services-heading" className="w-full bg-background pt-10 pb-20">
			<div className="mx-auto max-w-7xl px-6 md:px-16">
				<div className="mb-8">
					<p className="mb-3 text-xs uppercase tracking-widest text-foreground/40">
					What I Offer
				</p>

				<h2
					id="services-heading"
						className="text-5xl font-extrabold tracking-tight leading-none md:text-7xl"
				>
					Services
				</h2>
				</div>

				<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
					{SERVICES.map((service, index) => (
						<ServiceCard key={service.title} {...service} />
					))}
				</div>
			</div>
		</section>
	)
}

export default Services