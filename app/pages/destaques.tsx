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

  const projects = [
  {
    id: 1,
    title: "Chat-Bot",
    description: "Este projeto é um chatbot interativo desenvolvido com Next.js, que simula um assistente inteligente capaz de responder perguntas, interagir com o usuário e direcioná-lo para diferentes áreas do sistema, como portfólio, tecnologias e contato..",
    image: "/public/chat-bot.png",
    tags: [
      { label: "Next.js", bg: "bg-blue-500/10", text: "text-blue-400" },
      { label: "Socket.io", bg: "bg-purple-500/10", text: "text-purple-400" },
    ],
  },
  {
    id: 2,
    title: "API-pagamentos",
    description: "Este projeto é uma aplicação completa de checkout de pagamentos com cartão de crédito, desenvolvida com React.js no frontend e Node.js + Express no backend, utilizando a API do Mercado Pago em ambiente de testes (sandbox).",
    image: "/public/api-pagamentos.png",
    tags: [
      { label: "React", bg: "bg-emerald-500/10", text: "text-emerald-400" },
      { label: "Node.js", bg: "bg-teal-500/10", text: "text-teal-400" },
      { label: "Exprees.js", bg: "bg-teal-500/10", text: "text-teal-400" },
      { label: "@mercadopago/sdk-react", bg: "bg-teal-500/10", text: "text-teal-400" },
    ],
  },
  {
    id: 3,
    title: "Prvisão do tempo",
    description: "Aplicação web de previsão do tempo em tempo real. O projeto permite que o usuário consulte as condições climáticas de qualquer cidade instantaneamente. Desenvolvido com uma interface responsiva em HTML5, CSS3 e JavaScript (ES6+), o sistema consome a API da OpenWeather Map para garantir dados precisos e atualizados.",
    image: "/public/api-tempo.png",
    tags: [
      { label: "HTML5", bg: "bg-orange-500/10", text: "text-orange-400" },
      { label: "CSS3", bg: "bg-rose-500/10", text: "text-rose-400" },
      { label: "JavaScript(ES6+)", bg: "bg-rose-500/10", text: "text-rose-400" },
      { label: "OpenWeather-API", bg: "bg-rose-500/10", text: "text-rose-400" },
    ],
  },
];


  return (
    <main className="flex min-h-screen bg-[#030712] text-white overflow-hidden">
      {/* SIDEBAR FIXA */}
      <MenuNav></MenuNav>

      {/* CONTEÚDO */}
      <div className="flex-1 absolute flex flex-col ml-[270px]">
        {/* HEADER FIXO */}
        <header className="fixed right-0 top-0 z-40 flex h-[150px] w-[calc(100%-270px)] items-center justify-between border-b border-white/10 bg-[#030712]/80 px-10 backdrop-blur-xl">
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
        <div className="px-10 pb-10 pt-[160px]">
          {/* STATS */}
          <div className="grid grid-cols-4 gap-6">
            {[
              { title: 'Projetos Concluídos', value: '10' },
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
                <button className="rounded-xl cursor-pointer border border-white/10 bg-white/5 px-5 py-3 hover:bg-white/10">
                  Ver todos
                </button>
              </div>

              <div className="grid grid-cols-3 gap-5">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-3xl relative overflow-hidden border border-white/10 bg-white/[0.03] p-4 transition-all hover:-translate-y-2 hover:border-blue-500/40"
                  >
                    <div className='overflow-hidden w-full'>
                      <img className={`h-[200px] -ml-3 object-cover scale-111 block w-full rounded-2xl bg-gradient-to-br`} src={project.image} />
                    </div>
                    <h3 className="mt-5 text-2xl text-center font-bold">{project.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400">
                      {project.description}
                    </p>
                    <div className="mt-5 overflow-x-auto animate-marques whitespace-nowrap scrollbar-none flex gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag.label}
                          className={`rounded-lg ${tag.bg} px-3 py-2 text-sm ${tag.text}`}
                        >
                          {tag.label}
                        </span>
                      ))}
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
      </div>
    </main>
  )
}