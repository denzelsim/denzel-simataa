import { scrollToSection } from '../utils/scrollToSection'

const navLinks = ['Home', 'About', 'Services', 'Work', 'Contact']

function handleNavClick(event, sectionId) {
	event.preventDefault()
	scrollToSection(sectionId)
}

function Navbar() {
	return (
		<header
			data-navbar
			className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm"
		>
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-10">
				<a
					href="#home"
					onClick={(event) => handleNavClick(event, 'home')}
					className="text-xl font-extrabold tracking-tight text-foreground"
				>
					DenzelSim.
				</a>

				<nav aria-label="Primary" className="hidden md:block">
					<ul className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
						{navLinks.map((link) => (
							<li key={link}>
								<a
									href={`#${link.toLowerCase()}`}
									onClick={(event) => handleNavClick(event, link.toLowerCase())}
									className="transition-colors duration-200 hover:text-foreground focus:outline-none focus-visible:text-foreground"
								>
									{link}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<div className="flex items-center gap-3">
					<a
						href="#contact"
						onClick={(event) => handleNavClick(event, 'contact')}
						className="inline-flex items-center rounded-full border border-border bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
					>
						Hire Me
					</a>

					<button
						type="button"
						aria-label="Open navigation menu"
						className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden"
					>
						<span className="text-lg leading-none">☰</span>
					</button>
				</div>
			</div>
		</header>
	)
}

export default Navbar
