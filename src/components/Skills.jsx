const skills = ['JavaScript (ES6+)', 'React', 'Node.js', 'Express', 'MongoDB', 'HTML', 'CSS', 'Tailwind']

export default function Skills() {
  return (
    <section id="skills">
      <h2 className="text-2xl font-semibold mb-3">Skills</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {skills.map(skill => (
          <li key={skill} className="rounded-md border p-2 text-sm">{skill}</li>
        ))}
      </ul>
    </section>
  )
}