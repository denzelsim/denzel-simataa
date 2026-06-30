export function scrollToSection(id, behavior = 'smooth') {
	const target = document.getElementById(id)
	const navbar = document.querySelector('[data-navbar]')

	if (!target) return

	const offset = navbar?.offsetHeight ?? 0
	const top = target.getBoundingClientRect().top + window.scrollY - offset

	window.scrollTo({ top, behavior })
}
