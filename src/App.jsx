import { useEffect } from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Work from './sections/Work'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { scrollToSection } from './utils/scrollToSection'

function App() {
	useEffect(() => {
		const hash = window.location.hash.replace('#', '')
		if (hash) {
			requestAnimationFrame(() => scrollToSection(hash, 'auto'))
		}
	}, [])

	return (
		<div className="min-h-screen bg-background text-foreground">
			<Navbar />
			<main>
				<Hero />
				<About />
				<Services />
				<Work />
				<Contact />
			</main>
			<Footer />
		</div>
	)
}

export default App
