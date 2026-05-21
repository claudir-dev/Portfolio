import {
  Bell,
  Code2,
  Database,
  FolderKanban,
  Home,
  LayoutDashboard,
  Mail,
  Moon,
  Search,
  Settings,
  Sparkles,
  User,
  Wrench,
} from 'lucide-react'

import { FaGithubSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

export default function SkillsPage() {
  const menu = [
    'Dashboard',
    'Projetos',
    'Sobre mim',
    'Skills',
    'Experiência',
    'Certificados',
    'Contato',
  ]

  const topCards = [
    {
      title: 'Frontend',
      icon: '⚛️',
      level: '90%',
      desc: 'Criação de interfaces modernas e responsivas.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Backend',
      icon: '🟢',
      level: '85%',
      desc: 'APIs, integrações e regras de negócio.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Database',
      icon: '🍃',
      level: '75%',
      desc: 'Consultas, modelagem e performance.',
      color: 'from-lime-500 to-green-400',
    },
    {
      title: 'Ferramentas',
      icon: '🛠️',
      level: '88%',
      desc: 'Git, Docker, produtividade e suporte.',
      color: 'from-violet-500 to-purple-500',
    },
    {
      title: 'DevOps',
      icon: '☁️',
      level: '65%',
      desc: 'Deploy, ambientes e infraestrutura.',
      color: 'from-sky-500 to-indigo-500',
    },
  ]

  const technologies = [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind',
    'JavaScript',
    'Node.js',
    'Express',
    'Socket.io',
    'MongoDB',
    'PostgreSQL',
    'Git',
    'Docker',
  ]

  return (
    <div className="min-h-screen overflow-hidden bg-[#020617] text-white flex">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,#312e81,transparent_30%)] opacity-50" />
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:45px_45px]" />

      <aside className="relative z-20 w-[260px] border-r border-white/10 bg-[#050816]/80 backdrop-blur-2xl p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-[32px] font-black bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent mb-14">
            {'<DevPortfólio />'}
          </h1>

          <nav className="space-y-3">
            {menu.map((item) => (
              <button
                key={item}
                className={`w-full h-[58px] rounded-2xl flex items-center gap-4 px-5 border transition-all duration-300 ${
                  item === 'Skills'
                    ? 'bg-gradient-to-r from-indigo-600/60 to-violet-600/50 border-violet-400/30 shadow-[0_0_40px_rgba(124,58,237,0.25)]'
                    : 'bg-white/[0.03] border-white/5 hover:border-cyan-400/20 hover:bg-cyan-500/5'
                }`}
              >
                <div className="text-zinc-300">
                  {item === 'Dashboard' && <LayoutDashboard size={18} />}
                  {item === 'Projetos' && <FolderKanban size={18} />}
                  {item === 'Sobre mim' && <User size={18} />}
                  {item === 'Skills' && <Sparkles size={18} />}
                  {item === 'Experiência' && <Code2 size={18} />}
                  {item === 'Certificados' && <Database size={18} />}
                  {item === 'Contato' && <Mail size={18} />}
                </div>
                <span className="text-[15px] font-medium">{item}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="rounded-[30px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
          <div className="w-[92px] h-[92px] rounded-[24px] bg-gradient-to-br from-cyan-500 to-violet-600 mb-5" />

          <h2 className="text-[22px] font-bold">Claudir Pereira</h2>
          <p className="text-zinc-400 text-sm mt-1">Desenvolvedor FullStack</p>

          <p className="text-zinc-500 text-sm leading-relaxed mt-5">
            Apaixonado por código e criar soluções reais.
          </p>

          <div className="flex gap-3 mt-6">
            {[FaGithubSquare, FaLinkedin, Mail].map((Icon, index) => (
              <button
                key={index}
                className="w-11 h-11 rounded-xl bg-[#0f172a] border border-white/10 flex items-center justify-center hover:border-cyan-400/30 transition-all"
              >
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>
      </aside>

      <main className="relative z-10 flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-start mb-10">
          <div>
            <p className="text-zinc-500 text-sm mb-3">Skills</p>

            <h1 className="text-[68px] leading-none font-black tracking-tight">
              Skills &{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                Stack
              </span>
            </h1>

            <p className="text-zinc-400 text-lg mt-5 max-w-[650px] leading-relaxed">
              Tecnologias que utilizo para transformar ideias em soluções digitais.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-[290px] h-[58px] rounded-2xl border border-white/10 bg-white/[0.03] px-5 flex items-center gap-3 backdrop-blur-xl">
              <Search size={18} className="text-zinc-500" />
              <input
                placeholder="Buscar algo..."
                className="bg-transparent outline-none flex-1 text-sm"
              />
            </div>

            {[Moon, Bell].map((Icon, index) => (
              <button
                key={index}
                className="w-14 h-14 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-center backdrop-blur-xl"
              >
                <Icon size={18} />
              </button>
            ))}

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600" />
          </div>
        </header>

        <div className="grid grid-cols-[1fr_360px] gap-7">
          <div>
            <section className="grid grid-cols-5 gap-5 mb-7">
              {topCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5 hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="text-4xl">{card.icon}</div>
                    <div className="text-cyan-300 text-sm font-medium">{card.level}</div>
                  </div>

                  <h3 className="text-[24px] font-bold mb-4">{card.title}</h3>

                  <div className="w-full h-[10px] rounded-full bg-white/10 overflow-hidden mb-5">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${card.color}`}
                      style={{ width: card.level }}
                    />
                  </div>

                  <p className="text-zinc-400 text-sm leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </section>

            <div className="grid grid-cols-[0.9fr_1.1fr] gap-7 mb-7">
              <div className="rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7">
                <h2 className="text-[30px] font-bold mb-8">Radar de Competências</h2>

                <div className="h-[380px] rounded-[26px] bg-[#050816] border border-white/10 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute w-[260px] h-[260px] border border-cyan-500/20 rotate-45" />
                  <div className="absolute w-[200px] h-[200px] border border-violet-500/20 rotate-45" />
                  <div className="absolute w-[140px] h-[140px] border border-cyan-400/20 rotate-45" />

                  <div className="w-[180px] h-[180px] bg-gradient-to-br from-cyan-500/40 to-violet-500/40 blur-2xl absolute" />

                  <div className="relative z-10 text-center">
                    <div className="text-[80px]">🕸️</div>
                    <p className="text-zinc-400 mt-4">Frontend • Backend • APIs • DevOps</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h2 className="text-[30px] font-bold">Minhas Skills</h2>
                    <p className="text-zinc-500 mt-1">Clique em uma tecnologia</p>
                  </div>

                  <Settings className="text-zinc-500" />
                </div>

                <div className="grid grid-cols-4 gap-4 mb-7">
                  {technologies.map((tech) => (
                    <button
                      key={tech}
                      className="h-[110px] rounded-[22px] border border-white/10 bg-[#050816] hover:border-cyan-400/30 hover:bg-gradient-to-br hover:from-cyan-500/10 hover:to-violet-500/10 transition-all duration-300 flex items-center justify-center font-semibold"
                    >
                      {tech}
                    </button>
                  ))}
                </div>

                <div className="rounded-[28px] border border-white/10 bg-[#050816] p-7">
                  <div className="flex justify-between items-center mb-5">
                    <h3 className="text-[28px] font-bold">React</h3>
                    <span className="text-cyan-400 font-medium">90%</span>
                  </div>

                  <div className="w-full h-[10px] rounded-full bg-white/10 overflow-hidden mb-6">
                    <div className="w-[90%] h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
                  </div>

                  <p className="text-zinc-400 leading-relaxed mb-6">
                    Biblioteca para criação de interfaces modernas e reutilizáveis.
                  </p>

                  <div className="space-y-3">
                    {['ChatHub AI', 'DevGames', 'Dashboard Admin'].map((project) => (
                      <div
                        key={project}
                        className="h-[54px] rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-between px-5"
                      >
                        <span>{project}</span>
                        <Code2 size={16} className="text-cyan-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[1.2fr_0.8fr] gap-7">
              <div className="rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7">
                <h2 className="text-[30px] font-bold mb-10">Timeline de Aprendizado</h2>

                <div className="relative flex justify-between items-start">
                  <div className="absolute top-10 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500" />

                  {[
                    ['2022', 'HTML/CSS'],
                    ['2023', 'JavaScript'],
                    ['2024', 'React'],
                    ['2024', 'Node.js'],
                    ['2025', 'Banco'],
                    ['2025', 'APIs'],
                    ['2026', 'IA'],
                  ].map(([year, title]) => (
                    <div key={title} className="relative z-10 flex flex-col items-center">
                      <div className="w-[82px] h-[82px] rounded-full bg-[#050816] border-[5px] border-cyan-500 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.35)] font-bold">
                        {year}
                      </div>

                      <h3 className="mt-5 font-semibold text-center">{title}</h3>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7">
                <h2 className="text-[30px] font-bold mb-8">Especialidades</h2>

                <div className="space-y-4">
                  {[
                    'Desenvolvimento FullStack',
                    'APIs RESTful',
                    'Autenticação JWT',
                    'Chat em Tempo Real',
                    'UI Moderna',
                    'Integração com IA',
                  ].map((item) => (
                    <div
                      key={item}
                      className="h-[62px] rounded-2xl border border-white/10 bg-[#050816] px-5 flex items-center gap-4"
                    >
                      <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-7">
            <div className="rounded-[30px] border border-white/10 bg-[#050816] overflow-hidden">
              <div className="h-[58px] border-b border-white/10 px-5 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="p-6 font-mono text-[14px] leading-8 text-green-400">
                <p>joaovictor@portfolio:~$ stack --skills</p>
                <br />
                <p>• Frontend:</p>
                <p>&gt; React</p>
                <p>&gt; Next.js</p>
                <p>&gt; Tailwind</p>
                <p>&gt; TypeScript</p>
                <br />
                <p>• Backend:</p>
                <p>&gt; Node.js</p>
                <p>&gt; Express</p>
                <p>&gt; Socket.io</p>
                <br />
                <p>• Database:</p>
                <p>&gt; MongoDB</p>
                <p>&gt; PostgreSQL</p>
                <br />
                <p>joaovictor@portfolio:~$ ready ✓</p>
              </div>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6">
              <h2 className="text-[28px] font-bold mb-6">Estatísticas de Aprendizado</h2>

              <div className="grid grid-cols-2 gap-4">
                {[
                  ['18', 'Tecnologias'],
                  ['12+', 'Projetos'],
                  ['2.8k+', 'Horas'],
                  ['153', 'Commits'],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-[24px] border border-white/10 bg-[#050816] p-5"
                  >
                    <h3 className="text-[36px] font-black">{value}</h3>
                    <p className="text-zinc-500 text-sm mt-2">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6">
              <h2 className="text-[28px] font-bold mb-8">Tecnologias mais utilizadas</h2>

              <div className="space-y-6">
                {[
                  ['JavaScript / TypeScript', '90%'],
                  ['React / Next.js', '88%'],
                  ['Node.js / Express', '85%'],
                  ['Tailwind CSS', '82%'],
                  ['MongoDB / PostgreSQL', '75%'],
                  ['Git / GitHub', '80%'],
                ].map(([title, value]) => (
                  <div key={title}>
                    <div className="flex justify-between mb-3 text-sm">
                      <span>{title}</span>
                      <span>{value}</span>
                    </div>

                    <div className="w-full h-[10px] rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                        style={{ width: value }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
