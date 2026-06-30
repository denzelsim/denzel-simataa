import { ExternalLink } from 'lucide-react'
import { PROJECTS } from '../constants/data'

function Work() {
	return (
		<section id="work" aria-labelledby="work-heading" className="w-full bg-background pt-10 pb-20">
			<div className="mx-auto max-w-7xl px-6 md:px-16">
				<div className="mb-8">
					<p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
						Portfolio
					</p>
					<h2 id="work-heading" className="text-5xl font-extrabold tracking-tight leading-none md:text-7xl">
						Work
					</h2>
				</div>

				<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
					{PROJECTS.map((project) => (
						<article key={project.title} className="group cursor-pointer">
							<div className="relative mb-5 aspect-[16/10] overflow-hidden bg-black/5">
								<img
									src={project.image}
									alt={project.title}
									className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
								/>
								<div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
								<div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
									<ExternalLink size={14} />
								</div>
							</div>

							<div className="mb-2 flex items-start justify-between gap-4">
								<span className="text-xs uppercase tracking-widest text-muted-foreground">
									{project.category}
								</span>
								<span className="text-xs text-muted-foreground">
									{project.year}
								</span>
							</div>

							<h3 className="mb-2 text-xl font-bold transition-transform duration-300 group-hover:translate-x-1">
								{project.title}
							</h3>

							<p className="mb-4 text-sm leading-relaxed text-muted-foreground">
								{project.desc}
							</p>

							<div className="flex flex-wrap gap-2">
								{project.tech.map((tech) => (
									<span key={tech} className="rounded-full border border-border px-2.5 py-1 text-xs">
										{tech}
									</span>
								))}
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	)
}

export default Work