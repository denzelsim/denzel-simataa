function GitHubIcon() {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[18px] w-[18px] overflow-visible">
			<path d="M12 0.5C5.65 0.5 0.5 5.65 0.5 12c0 5.08 3.29 9.39 7.86 10.92.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.32-1.28-1.67-1.28-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.14 1.18a10.86 10.86 0 0 1 5.72 0c2.18-1.49 3.14-1.18 3.14-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.83 1.18 3.09 0 4.43-2.7 5.4-5.26 5.68.41.36.78 1.08.78 2.18v3.23c0 .32.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35 0.5 12 0.5Z" />
		</svg>
	)
}

function LinkedInIcon() {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[18px] w-[18px]">
			<path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 5 2.12 5 3.5ZM.5 8.75h4V23h-4V8.75ZM8.25 8.75h3.84v1.95h.06c.54-1.02 1.86-2.1 3.84-2.1 4.11 0 4.87 2.7 4.87 6.21V23h-4v-6.67c0-1.59-.03-3.64-2.22-3.64-2.22 0-2.56 1.73-2.56 3.52V23h-3.83V8.75Z" />
		</svg>
	)
}

function Footer() {
	return (
		<footer className="border-t border-border bg-background py-12">
			<div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 md:px-16">
				<div className="flex items-center gap-4">
					<a
						href="https://github.com/denzelsim"
						target="_blank"
						rel="noreferrer"
						aria-label="GitHub"
						className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/60 transition-colors hover:border-foreground hover:text-foreground"
					>
						<GitHubIcon />
					</a>
					<a
						href="https://www.linkedin.com/in/denzel-simataa-362a9a350/"
						target="_blank"
						rel="noreferrer"
						aria-label="LinkedIn"
						className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/60 transition-colors hover:border-foreground hover:text-foreground"
					>
						<LinkedInIcon />
					</a>
				</div>

				<p className="text-xs text-muted-foreground">
					&copy; {new Date().getFullYear()} Denzel Simataa. All rights reserved.
				</p>
			</div>
		</footer>
	)
}

export default Footer
