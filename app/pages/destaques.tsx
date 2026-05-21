import { Link, useLocation } from 'react-router'
import MenuNav from '~/components/menuNev'
import {
  LayoutDashboard,
  FolderKanban,
  User,
  Brain,
  Briefcase,
  Award,
  Mail,
  Search,
  Bell,
  Moon,
  TerminalSquare,
  Menu,
} from 'lucide-react'


export default function DashboardPage() {
  const { pathname } = useLocation()

  return (
    <main className="flex min-h-screen bg-[#030712] text-white overflow-hidden">
      {/* SIDEBAR FIXA */}

      <MenuNav></MenuNav>

      {/* CONTEÚDO */}
      <section className="ml-[270px] flex-1">
        {/* HEADER FIXO */}
        <header className="fixed right-0 top-0 z-40 flex h-[90px] w-[calc(100%-270px)] items-center justify-between border-b border-white/10 bg-[#030712]/80 px-10 backdrop-blur-xl">
          <div>
            <h1 className="text-4xl font-bold">
              Olá, eu sou{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Claudir Pereira!
              </span>{' '}
              👋
            </h1>
            <p className="mt-2 text-gray-400">
              Desenvolvedor FullStack | Transformando ideias em código
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* SEARCH */}
            <div className="flex h-[55px] w-[320px] items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5">
              <Search size={18} className="text-gray-400" />
              <input
                placeholder="Buscar algo..."
                className="w-full bg-transparent outline-none"
              />
            </div>

            <button className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10">
              <Moon />
            </button>

            <button className="relative rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10">
              <Bell />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <img
              src="https://i.pinimg.com/736x/3d/08/59/3d08598f0d8d8f8c5f28d3f5df4f4f6f.jpg"
              className="h-14 w-14 rounded-2xl object-cover"
              alt="avatar"
            />
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="min-h-screen px-10 pb-10 pt-[120px]">
          {/* STATS */}
          <div className="grid grid-cols-4 gap-6">
            {[
              { title: 'Projetos Concluídos', value: '24' },
              { title: 'APIs Integradas',     value: '18' },
              { title: 'Commits',             value: '153' },
              { title: 'Contribuições',       value: '68' },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f172a] to-[#111827] p-7 shadow-[0_0_40px_rgba(59,130,246,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400">{item.title}</p>
                    <h2 className="mt-3 text-5xl font-bold">{item.value}</h2>
                    <span className="mt-4 inline-block text-blue-400">
                      +12% este mês
                    </span>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 p-4">
                    <TerminalSquare />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* GRID */}
          <div className="mt-8 grid grid-cols-[1.5fr_0.9fr] gap-8">
            {/* PROJETOS */}
            <div className="rounded-3xl border border-white/10 bg-[#0B1120]/80 p-7 backdrop-blur-xl">
              <div className="mb-7 flex items-center justify-between">
                <h2 className="text-3xl font-bold">Projetos em Destaque</h2>
                <button className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 hover:bg-white/10">
                  Ver todos
                </button>
              </div>

              <div className="grid grid-cols-3 gap-5">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:-translate-y-2 hover:border-blue-500/40"
                  >
                    <div className="h-[180px] rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20" />
                    <h3 className="mt-5 text-2xl font-bold">ChatHub</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400">
                      Plataforma de chat em tempo real com salas e chamadas.
                    </p>
                    <div className="mt-5 flex gap-2">
                      <span className="rounded-lg bg-blue-500/10 px-3 py-2 text-sm text-blue-400">
                        Next.js
                      </span>
                      <span className="rounded-lg bg-purple-500/10 px-3 py-2 text-sm text-purple-400">
                        Socket.io
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TERMINAL */}
            <div className="rounded-3xl border border-white/10 bg-black p-7">
              <div className="mb-6 flex gap-3">
                <div className="h-4 w-4 rounded-full bg-red-500" />
                <div className="h-4 w-4 rounded-full bg-yellow-500" />
                <div className="h-4 w-4 rounded-full bg-green-500" />
              </div>
              <div className="space-y-4 font-mono text-[17px]">
                <p className="text-green-400">Stacks de Desenvolvimento</p>
                <ul className="space-y-2 text-gray-300">
                  <li>&gt; JavaScript (ES6+)</li>
                  <li>&gt; TypeScript</li>
                  <li>&gt; React / Next.js</li>
                  <li>&gt; Node.js</li>
                  <li>&gt; MongoDB / MySQL / PostgreSQL</li>
                  <li>&gt; Tailwind CSS</li>
                  <li>&gt; Python</li>
                  <li>&gt; Express</li>
                  <li>&gt; Angula</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}