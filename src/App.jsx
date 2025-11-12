import Intro from './components/Intro'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <div className="max-w-4xl mx-auto p-6">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Prayas More</h1>
          <p className="text-sm mt-1">MERN developer — building delightful web experiences</p>
        </header>

        <main className="space-y-12">
          <Intro />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <footer className="mt-12 text-center text-xs text-gray-500">
          Built with React + Vite + Tailwind • Hosted on GitHub Pages
        </footer>
      </div>
    </div>
  )
}