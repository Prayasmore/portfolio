const projects = [
  {
    title: 'Project One',
    description: 'Short description. Tech: React, Node, MongoDB',
    repo: '#',
    live: '#'
  },
  {
    title: 'Project Two',
    description: 'Short description. Tech: React, Tailwind',
    repo: '#',
    live: '#'
  }
]

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="text-2xl font-semibold mb-3">Projects</h2>
      <div className="space-y-4">
        {projects.map(p => (
          <article key={p.title} className="p-4 rounded-lg border">
            <h3 className="font-medium">{p.title}</h3>
            <p className="text-sm leading-relaxed mt-1">{p.description}</p>
            <div className="mt-3 text-sm space-x-3">
              <a href={p.repo} target="_blank" rel="noreferrer">Repo</a>
              <a href={p.live} target="_blank" rel="noreferrer">Live</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
