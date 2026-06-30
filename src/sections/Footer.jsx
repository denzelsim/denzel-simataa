import { SOCIAL_LINKS } from '../constants/data'

function Footer() {
	return (
		<footer className="border-t border-border bg-background py-12">
			<div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 md:px-16">
				<div className="flex items-center gap-4">
					{SOCIAL_LINKS.map(({ mark, label }) => (
						<a
							key={label}
							href="#"
							aria-label={label}
							className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/60 transition-colors hover:border-foreground hover:text-foreground"
						>
							<span className="text-[10px] font-semibold uppercase tracking-wider">{mark}</span>
						</a>
					))}
				</div>

				<p className="text-xs text-muted-foreground">
					&copy; {new Date().getFullYear()} Denzel Simataa. All rights reserved.
				</p>
			</div>
		</footer>
	)
}

export default Footer
