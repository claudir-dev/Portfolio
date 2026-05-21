import { useNavigate } from "react-router"
export default function ExperiencePage() {
  const navigate = useNavigate()
  const projetos = () => {
    navigate("/projeto")
  }
  const projects = [
    {
      title: 'ChatHub AI',
      desc: 'Plataforma de chat em tempo real com IA integrada.',
      stack: 'FullStack'
    },
    {
      title: 'Sistema Auth',
      desc: 'Sistema completo de autenticação JWT e permissões.',
      stack: 'FullStack'
    },
    {
      title: 'API Dashboard',
      desc: 'Dashboard moderno para consumo de APIs públicas.',
      stack: 'Frontend'
    },
    {
      title: 'DevStore',
      desc: 'E-commerce moderno com carrinho e pagamentos.',
      stack: 'FullStack'
    }
  ]

  const technologies = [
    'React',
    'Next.js',
    'Node.js',
    'Express',
    'TypeScript',
    'Tailwind CSS',
    'MongoDB',
    'Socket.io'
  ]

  const goals = [
    { title: 'Aprofundar em DevOps', value: '60%' },
    { title: 'Aprender Microsserviços', value: '40%' },
    { title: 'Dominar Cloud (AWS)', value: '30%' },
    { title: 'Contribuir em Open Source', value: '70%' },
    { title: 'Lançar um produto SaaS', value: '20%' }
  ]

  return (
    <div className="min-h-screen bg-[#050816] text-white flex overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_40%)] pointer-events-none" />

      <aside className="w-[260px] border-r border-white/10 bg-black/20 backdrop-blur-xl p-6 flex flex-col justify-between relative z-10">
        <div>
          <h1 className="text-3xl font-bold mb-12 bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            {'<DevPortfólio />'}
          </h1>

          <nav className="space-y-3">
            {['Dashboard', 'Projetos', 'Skills', 'Experiência', 'Certificados', 'Sobre mim', 'Contato'].map((item) => (
              <div
                key={item}
                className={`px-4 py-3 rounded-2xl transition-all cursor-pointer border border-transparent hover:border-violet-500/30 hover:bg-violet-500/10 ${
                  item === 'Experiência'
                    ? 'bg-gradient-to-r from-blue-600/30 to-violet-600/30 border-violet-500/30'
                    : 'bg-white/5'
                }`}
              >
                {item}
              </div>
            ))}
          </nav>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 mb-4" />

          <h2 className="text-2xl font-semibold">João Victor</h2>
          <p className="text-zinc-400 mt-1">Desenvolvedor FullStack</p>

          <p className="text-sm text-zinc-500 mt-4 leading-relaxed">
            Transformando ideias em soluções digitais modernas.
          </p>

          <div className="flex gap-3 mt-5">
            {['GitHub', 'LinkedIn', 'Instagram'].map((social) => (
              <div
                key={social}
                className="px-3 py-2 rounded-xl bg-black/30 border border-white/10 text-xs"
              >
                {social}
              </div>
            ))}
          </div>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto relative z-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-zinc-500 uppercase tracking-[0.3em] text-sm mb-3">
              Experiência
            </p>

            <h1 className="text-6xl font-bold leading-tight">
              Experiência &{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                Jornada
              </span>
            </h1>

            <p className="text-zinc-400 mt-6 max-w-3xl text-lg leading-relaxed">
              Minha trajetória como desenvolvedor, evoluindo constantemente
              e construindo soluções modernas e impactantes.
            </p>
          </div>

          <div className="w-[320px] h-[200px] rounded-[32px] bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-white/10 backdrop-blur-xl flex items-center justify-center shadow-[0_0_120px_rgba(99,102,241,0.25)]">
            <div className="w-32 h-32 rounded-3xl border border-cyan-400/30 bg-black/20 backdrop-blur-xl rotate-12" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          {[
            {
              year: '2024',
              title: 'Primeiros Passos',
              desc: 'Início na programação com foco em Frontend e lógica.'
            },
            {
              year: '2025',
              title: 'Evolução FullStack',
              desc: 'Backend, APIs, banco de dados e projetos reais.'
            },
            {
              year: '2026',
              title: 'Sistemas Inteligentes',
              desc: 'Integração com IA e aplicações modernas.'
            }
          ].map((item) => (
            <div
              key={item.year}
              className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-violet-500/40 transition-all"
            >
              <span className="text-sm text-cyan-400">{item.year}</span>
              <h3 className="text-2xl font-semibold mt-2">{item.title}</h3>
              <p className="text-zinc-400 mt-4 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_340px] gap-8">
          <div className="space-y-8">
            <section className="rounded-[32px] border border-violet-500/20 bg-gradient-to-br from-[#0b1120] to-[#09090f] p-8 backdrop-blur-xl shadow-[0_0_80px_rgba(139,92,246,0.12)]">
              <div className="flex items-start justify-between gap-10">
                <div>
                  <div className="inline-flex px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-5">
                    Em andamento
                  </div>

                  <h2 className="text-4xl font-bold">
                    Desenvolvedor FullStack
                  </h2>

                  <p className="text-violet-400 text-lg mt-3">
                    Projetos pessoais & estudos avançados
                  </p>

                  <p className="text-zinc-400 leading-relaxed mt-8 max-w-3xl">
                    Desenvolvendo aplicações completas do zero, explorando
                    tecnologias modernas e criando soluções que resolvem
                    problemas reais.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 min-w-[320px]">
                  {technologies.map((tech) => (
                    <div
                      key={tech}
                      className="rounded-2xl bg-white/5 border border-white/10 px-4 py-4 text-center hover:border-cyan-400/40 transition-all"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-10">
                {[
                  'Desenvolvimento de APIs RESTful',
                  'Dashboards e interfaces modernas',
                  'Sistemas com autenticação JWT',
                  'Aplicações responsivas e intuitivas',
                  'Integração com Inteligência Artificial',
                  'Sistemas em tempo real com WebSocket'
                ].map((activity) => (
                  <div
                    key={activity}
                    className="rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-zinc-300"
                  >
                    {activity}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold">
                  Projetos que constroem minha experiência
                </h2>

                <button onClick={projetos} className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:scale-105 transition-all">
                  Ver todos os projetos
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {projects.map((project) => (
                  <div
                    key={project.title}
                    className="rounded-[28px] border border-white/10 bg-black/20 p-6 hover:border-violet-500/30 hover:-translate-y-1 transition-all"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 border border-white/10 mb-5" />

                    <h3 className="text-2xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="text-zinc-400 mt-4 leading-relaxed">
                      {project.desc}
                    </p>

                    <div className="inline-flex mt-6 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm">
                      {project.stack}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8">
              <h2 className="text-3xl font-bold mb-8">
                Conquistas & Marcos
              </h2>

              <div className="grid grid-cols-3 gap-6">
                {[
                  '+12 Projetos Concluídos',
                  'Aprendizado Contínuo',
                  'Soluções Inovadoras',
                  'Código Limpo e Escalável',
                  'Impacto Real',
                  'Sempre Evoluindo'
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-white/10 bg-black/20 px-6 py-8 text-center hover:border-cyan-400/30 transition-all"
                  >
                    <p className="text-lg text-zinc-300">{item}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="rounded-[32px] border border-white/10 bg-black/30 backdrop-blur-xl overflow-hidden">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="p-6 font-mono text-sm text-emerald-400 leading-8">
                <p>$ cat jornada.txt</p>
                <br />
                <p>&gt; Aprendizado contínuo ✓</p>
                <p>&gt; Backend & APIs ✓</p>
                <p>&gt; Banco de dados ✓</p>
                <p>&gt; Sistemas em tempo real ✓</p>
                <p>&gt; Integrações com IA ✓</p>
                <p>&gt; Interfaces modernas ✓</p>
                <br />
                <p>&gt; Evolução: 100% 🚀</p>
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8">
              <h2 className="text-3xl font-bold mb-8">
                Minhas Estatísticas
              </h2>

              <div className="grid grid-cols-2 gap-5">
                {[
                  { title: 'Projetos Criados', value: '12+' },
                  { title: 'Commits', value: '300+' },
                  { title: 'Tecnologias', value: '18' },
                  { title: 'Horas de Código', value: '2.8k+' }
                ].map((stat) => (
                  <div
                    key={stat.title}
                    className="rounded-3xl border border-white/10 bg-black/20 p-6"
                  >
                    <h3 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                      {stat.value}
                    </h3>

                    <p className="text-zinc-400 mt-3">{stat.title}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8">
              <h2 className="text-3xl font-bold mb-8">
                Próximos Objetivos
              </h2>

              <div className="space-y-6">
                {goals.map((goal) => (
                  <div key={goal.title}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-zinc-300">{goal.title}</span>
                      <span className="text-violet-400">{goal.value}</span>
                    </div>

                    <div className="h-3 rounded-full bg-black/30 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                        style={{ width: goal.value }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
