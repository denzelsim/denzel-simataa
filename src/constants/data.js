import heroImage from '../assets/hero.png'
import { BarChart3, Code2, Database, Mail, MapPin, Phone, Server } from 'lucide-react'

export const ABOUT_BIO = [
	"I'm a passionate software engineer with a knack for building robust applications and insightful data solutions across full-stack development and analytics.",
	"My journey in tech began with curiosity for how things work, evolving into a career where I create meaningful software every day.",
]

export const ABOUT_EDUCATION = {
	degree: 'BSc Computer Science',
	school: 'Namibia University of Science and Technology(NUST)',
	period: '2024 - Present',
}

export const ABOUT_ACHIEVEMENT = {
	title: '1st Place —  Windhoek Deep Learning Hackathon Indaba X 2025',
	desc: 'Built a RAG chatbot that topped 5+ teams.',
}

export const ABOUT_TECH_STACK = [
	'Java',
	'Springboot',
	'JavaScript',
	'HTML',
	'CSS',
	'React.js',
	'Next.js',
	'Tailwind CSS',
	'Python',
	'MySQL',
	'PostgreSQL',
]

export const ABOUT_TOOL_CATEGORIES = [
	{ title: 'Dev', items: ['VS Code', 'Git', 'Postman'] },
	{ title: 'Cloud', items: ['Docker', 'Vercel'] },
	{ title: 'Databases', items: ['MySQL', 'PostgreSQL'] },
	{ title: 'Collab', items: ['Figma', 'Jira'] },
	{ title: 'Data Analytics', items: ['Power BI', 'Excel'] },
]

export const SERVICES = [
	{
		icon: Code2,
		title: 'Full-Stack Development',
		desc: 'End-to-end web applications built with React, modern frameworks, and reliable backend systems.',
		tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
	},
	{
		icon: Server,
		title: 'API & Backend Engineering',
		desc: 'RESTful and GraphQL APIs, microservices, and cloud-ready backends designed to scale well.',
		tags: ['REST', 'GraphQL', 'Docker', 'AWS'],
	},
	{
		icon: Database,
		title: 'Database & DevOps',
		desc: 'Schema design, deployment pipelines, and infrastructure practices that support reliable delivery.',
		tags: ['PostgreSQL', 'Redis', 'GitHub Actions', 'Terraform'],
	},
	{
		icon: BarChart3,
		title: 'Data Analytics',
		desc: 'Turn raw data into clear insights through cleaning, analysis, visualization, and reporting that support smarter decisions.',
		tags: ['Python', 'SQL', 'Power BI', 'Excel'],
	},
]

export const PROJECTS = [
	{
		image: heroImage,
		category: 'Full-Stack Web App',
		year: '2024',
		title: 'PayFlow Dashboard',
		desc: 'Real-time financial analytics dashboard for a fintech startup with live charts, reporting, and API-driven insights.',
		tech: ['React', 'Node.js', 'PostgreSQL', 'Chart.js'],
	},
	{
		image: heroImage,
		category: 'Mobile App',
		year: '2024',
		title: 'Mango E-Commerce',
		desc: 'Cross-platform marketplace app with inventory, payments, and delivery tracking for a fast-moving retail workflow.',
		tech: ['React Native', 'Expo', 'Stripe', 'Firebase'],
	},
]

export const CONTACT_INFO = [
	{ icon: Mail, label: 'Email', value: 'denzelsimataa97@gmail.com' },
	{ icon: Phone, label: 'Phone', value: '+264 81 389 5256' },
	{ icon: MapPin, label: 'Location', value: 'Windhoek, Namibia' },
]

export const SOCIAL_LINKS = [
	{ mark: 'GH', label: 'GitHub' },
	{ mark: 'in', label: 'LinkedIn' },
	{ mark: 'X', label: 'X' },
	{ mark: '↗', label: 'Website' },
]