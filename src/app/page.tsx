export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white font-sans">

      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/90 backdrop-blur border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <span className="font-bold text-lg tracking-tight">BA</span>
        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#skills" className="hover:text-white transition">Skills</a>
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
        <p className="text-orange-400 text-sm tracking-widest uppercase mb-4 font-mono">Full-Stack Developer · Kitchener, ON</p>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
          Bolaji<br /><span className="text-orange-400">Akinbobola</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10">
          7 years building production web apps — React, Node.js, TypeScript, C#, .NET MAUI. Open to remote & Canada roles.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <a href="#projects" className="bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded font-semibold transition">
            View Projects
          </a>
          <a href="#contact" className="border border-white/20 hover:border-white/50 text-white px-6 py-3 rounded font-semibold transition">
            Contact Me
          </a>
        </div>
        <div className="flex gap-10 mt-16 text-center">
          <div><span className="text-4xl font-black text-orange-400">7</span><p className="text-gray-500 text-xs mt-1 uppercase tracking-widest">Years Exp</p></div>
          <div><span className="text-4xl font-black text-orange-400">12+</span><p className="text-gray-500 text-xs mt-1 uppercase tracking-widest">Projects</p></div>
          <div><span className="text-4xl font-black text-orange-400">5+</span><p className="text-gray-500 text-xs mt-1 uppercase tracking-widest">Tech Stacks</p></div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-24">
        <p className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">01 — About</p>
        <h2 className="text-4xl font-black tracking-tight mb-6">Who I Am</h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-4">
          I'm a full-stack developer with 7 years of experience building web applications from the ground up. I work across the entire stack — REST APIs, real-time systems, accessible frontends, and cloud deployments.
        </p>
        <p className="text-gray-400 text-lg leading-relaxed">
          Recently completed a Computer Programming & Analysis diploma at Conestoga College. Currently based in Kitchener, ON — open to full-stack, software developer, and .NET roles across Canada and remote worldwide.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="bg-white/5 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">02 — Skills</p>
          <h2 className="text-4xl font-black tracking-tight mb-10">Tech Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"] },
              { label: "Backend", items: ["Node.js", "Express", "FastAPI", "Python", "C#", ".NET MAUI"] },
              { label: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
              { label: "DevOps", items: ["Docker", "GitHub Actions", "AWS", "Vercel", "Railway"] },
            ].map((col) => (
              <div key={col.label}>
                <p className="text-xs uppercase tracking-widest text-orange-400 font-mono mb-3">{col.label}</p>
                {col.items.map((item) => (
                  <span key={item} className="inline-block bg-white/10 text-gray-300 text-xs px-2 py-1 rounded mr-1 mb-1 font-mono">{item}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-4xl mx-auto px-6 py-24">
        <p className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">03 — Projects</p>
        <h2 className="text-4xl font-black tracking-tight mb-10">Featured Work</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              name: "Full-Stack Job Board",
              desc: "End-to-end job platform with employer and candidate flows, JWT auth, and PostgreSQL.",
              stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL"],
              status: "In Progress",
            },
            {
              name: "Real-Time Analytics Dashboard",
              desc: "Live data visualization with WebSocket feeds, FastAPI backend, and Redis streams.",
              stack: ["React", "FastAPI", "WebSockets", "Redis"],
              status: "In Progress",
            },
            {
              name: "Hotel Booking API",
              desc: "Clean architecture REST API with JWT auth, Winston logging, and Bruno-testable endpoints.",
              stack: ["Node.js", "TypeScript", "JWT", "PostgreSQL"],
              status: "Completed",
            },
            {
              name: "Portfolio Site",
              desc: "This site — built with Next.js, TypeScript, and Tailwind CSS. Deployed on Vercel.",
              stack: ["Next.js", "TypeScript", "Tailwind"],
              status: "Live",
            },
          ].map((project) => (
            <div key={project.name} className="border border-white/10 rounded-lg p-6 hover:border-orange-400/50 transition">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg">{project.name}</h3>
                <span className={`text-xs font-mono px-2 py-0.5 rounded ${project.status === "Live" ? "bg-green-500/20 text-green-400" : project.status === "Completed" ? "bg-blue-500/20 text-blue-400" : "bg-orange-500/20 text-orange-400"}`}>
                  {project.status}
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{project.desc}</p>
              <div className="flex flex-wrap gap-1">
                {project.stack.map((s) => (
                  <span key={s} className="text-xs font-mono bg-white/5 text-gray-400 px-2 py-0.5 rounded">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-white/5 py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">04 — Contact</p>
          <h2 className="text-4xl font-black tracking-tight mb-4">Let's Work Together</h2>
          <p className="text-gray-400 mb-8">Open to full-stack, software developer, and .NET roles in Canada and remote worldwide.</p>
          <a href="mailto:bolaji100k@email.com" className="bg-orange-500 hover:bg-orange-400 text-white px-8 py-4 rounded font-semibold text-lg transition">
            bolaji100k@gmail.com
          </a>
          <div className="flex justify-center gap-6 mt-8 text-sm text-gray-400">
            <a href="https://www.linkedin.com/in/bolaji234/" className="hover:text-white transition">LinkedIn</a>
            <a href="https://github.com/M00DYasf" className="hover:text-white transition">GitHub</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-600 text-xs font-mono border-t border-white/5">
        © 2026 Bolaji Akinbobola · Built with Next.js & Tailwind CSS
      </footer>

    </main>
  );
}