import { GraduationCap, Trophy } from 'lucide-react'
import aboutImage from '../assets/hero.png'
import {
	ABOUT_ACHIEVEMENT,
	ABOUT_BIO,
	ABOUT_EDUCATION,
	ABOUT_TECH_STACK,
	ABOUT_TOOL_CATEGORIES,
} from '../constants/data'

function SectionLabel({ children }) {
	return (
		<p className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
			{children}
		</p>
	)
}

function About() {
	return (
		<section
			id="about"
			aria-labelledby="about-heading"
			className="flex min-h-[calc(100vh-var(--navbar-height))] w-full items-center bg-background py-10 lg:py-12"
		>
			<div className="mx-auto w-full max-w-7xl px-6 md:px-16">
				<div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(300px,38%)_1fr] lg:gap-14">
					<div className="relative mx-auto h-[clamp(360px,48vw,600px)] w-[clamp(280px,38vw,480px)] flex-shrink-0 justify-self-center lg:justify-self-start lg:-ml-8">
						<div className="absolute bottom-0 left-1/2 h-[clamp(280px,38vw,480px)] w-[clamp(280px,38vw,480px)] -translate-x-1/2 rounded-full bg-foreground/5" />

						<img
							src={aboutImage}
							alt="Denzel Simataa - Software Engineer"
							className="relative z-10 mx-auto h-full w-auto object-contain object-bottom"
						/>
						</div>

					<div className="space-y-7 lg:space-y-6">
						<div>
							<SectionLabel>Introduction</SectionLabel>
							<h2
								id="about-heading"
								className="mb-4 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl"
							>
								About me
							</h2>
							<div className="space-y-3">
								{ABOUT_BIO.map((paragraph) => (
									<p key={paragraph} className="text-sm leading-relaxed text-muted-foreground md:text-base">
										{paragraph}
									</p>
								))}
							</div>
						</div>

						<div>
							<SectionLabel>Education</SectionLabel>
							<div className="flex gap-3 border border-border p-3">
								<GraduationCap
									size={16}
									className="mt-0.5 flex-shrink-0 text-foreground"
									strokeWidth={1.5}
								/>
								<div>
									<p className="text-sm font-bold text-foreground md:text-base">
										{ABOUT_EDUCATION.degree}
									</p>
									<p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
										{ABOUT_EDUCATION.school} · {ABOUT_EDUCATION.period}
									</p>
								</div>
							</div>
						</div>

						<div>
							<SectionLabel>Achievements</SectionLabel>
							<div className="flex gap-3 border border-border p-3">
								<Trophy size={16} className="mt-0.5 flex-shrink-0 text-foreground" strokeWidth={1.5} />
								<div>
									<p className="text-sm font-bold text-foreground md:text-base">
										{ABOUT_ACHIEVEMENT.title}
									</p>
									<p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
										{ABOUT_ACHIEVEMENT.desc}
									</p>
								</div>
							</div>
						</div>

						<div>
							<SectionLabel>Tech stack &amp; languages</SectionLabel>
							<ul className="flex flex-wrap gap-2 list-none">
								{ABOUT_TECH_STACK.map((tech) => (
									<li
										key={tech}
										className="rounded-full border border-border px-3.5 py-1 text-xs text-foreground md:text-sm"
									>
										{tech}
									</li>
								))}
							</ul>
						</div>

						<div>
							<SectionLabel>Tools &amp; platforms</SectionLabel>
							<div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
								{ABOUT_TOOL_CATEGORIES.map((category) => (
									<div key={category.title}>
										<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-foreground">
											{category.title}
										</p>
										<ul className="space-y-1">
											{category.items.map((item) => (
												<li key={item} className="text-xs text-muted-foreground md:text-sm">
													{item}
												</li>
											))}
										</ul>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default About
