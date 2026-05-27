import type { ReactNode } from "react"
import MenuNav from "~/components/menuNev";
import {
  LayoutDashboard,
  FolderKanban,
  Brain,
  Briefcase,
  BadgeCheck,
  User,
  Mail,
  Search,
  ExternalLink,
  ChevronDown,
  ArrowRight,
} from "lucide-react"
import { FaSquareGithub, } from "react-icons/fa6";
import { FaLinkedin,FaInstagramSquare  } from "react-icons/fa";

type StatusType =
  | "Em Destaque"
  | "Em Produção"
  | "Concluído"
  | "Em Desenvolvimento"
  | "Planejado"

type Projeto = {
  titulo: string
  descricao: string
  tags: string[]
  status: StatusType
  destaque?: boolean
}

const projetos: Projeto[] = [
  {
    titulo: "ChatHub AI",
    descricao:
      "Plataforma de chat em tempo real com inteligência artificial integrada e múltiplos modelos de IA.",
    tags: ["Next.js", "Node.js", "Socket.io", "OpenAI"],
    status: "Em Destaque",
    destaque: true,
  },
  {
    titulo: "Analytics Dashboard",
    descricao:
      "Dashboard analítico completo com visualizações interativas e relatórios em tempo real.",
    tags: ["React", "TypeScript", "Chart.js", "PostgreSQL"],
    status: "Em Produção",
  },
  {
    titulo: "E-Commerce Platform",
    descricao:
      "Plataforma completa de e-commerce com pagamentos, carrinho e gerenciamento.",
    tags: ["Next.js", "Stripe", "Prisma", "Tailwind CSS"],
    status: "Concluído",
  },
  {
    titulo: "Task Manager Pro",
    descricao:
      "Aplicação de gerenciamento de tarefas com drag & drop, prioridades e colaboração.",
    tags: ["Vue.js", "Express", "MongoDB", "Socket.io"],
    status: "Concluído",
  },
  {
    titulo: "Code Editor Online",
    descricao:
      "Editor de código online com suporte a múltiplas linguagens e colaboração em tempo real.",
    tags: ["React", "Monaco Editor", "WebSocket", "Docker"],
    status: "Em Desenvolvimento",
  },
  {
    titulo: "Fintech Mobile App",
    descricao:
      "Aplicativo mobile de finanças pessoais com investimentos e controle de gastos.",
    tags: ["React Native", "TypeScript", "Firebase", "Recharts"],
    status: "Planejado",
  },
]

export default function ProjetosPage() {
  return (
    <div className="h-screen scrollbar-none bg-[#030712] text-white flex overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#312e81_0%,transparent_40%)] opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#2563eb_0%,transparent_35%)] opacity-20" />
      
        <div>
            <MenuNav></MenuNav>
        </div>
      <main className="flex-1 ml-[270px] p-10 relative z-10 overflow-y-auto">
        {/* TOP */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-6xl font-black bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
              Meus Projetos
            </h1>

            <p className="text-white/60 text-xl mt-4">
              Uma coleção dos meus melhores trabalhos e projetos pessoais
            </p>
          </div>

          <div className="flex gap-5">
            <div className="w-[380px] h-16 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-6 flex items-center justify-between">
              <input
                type="text"
                placeholder="Buscar projetos..."
                className="bg-transparent outline-none w-full text-lg placeholder:text-white/30"
              />

              <Search className="text-white/40" />
            </div>

            <button className="h-16 px-8 rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-500/10 to-blue-500/10 backdrop-blur-xl flex items-center gap-4 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] transition-all duration-300">
              Todos
              <ChevronDown size={20} />
            </button>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-3 gap-8 mt-14">
          {projetos.map((projeto, index) => (
            <div
              key={index}
              className={`rounded-[32px] border backdrop-blur-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_60px_rgba(139,92,246,0.25)] group ${
                projeto.destaque
                  ? "border-violet-500/40 bg-gradient-to-br from-violet-500/10 to-blue-500/10 shadow-[0_0_50px_rgba(139,92,246,0.2)]"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <div className="relative h-[240px] p-5">
                <div className="absolute top-5 right-5 z-20">
                  <StatusBadge status={projeto.status} />
                </div>

                <div className="w-full h-full rounded-3xl bg-gradient-to-br from-[#0f172a] to-[#111827] border border-white/10 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#7c3aed_0%,transparent_55%)] opacity-40" />

                  <div className="absolute inset-5 rounded-2xl border border-white/10 bg-[#050816]">
                    <div className="h-12 border-b border-white/10 flex items-center gap-2 px-5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>

                    <div className="p-5 space-y-4">
                      <div className="h-10 rounded-xl bg-violet-500/20 border border-violet-500/20" />

                      <div className="grid grid-cols-2 gap-4">
                        <div className="h-24 rounded-2xl bg-blue-500/10 border border-blue-500/20" />
                        <div className="h-24 rounded-2xl bg-violet-500/10 border border-violet-500/20" />
                      </div>

                      <div className="h-20 rounded-2xl bg-white/5 border border-white/10" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-7 pb-7">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-3xl font-bold">
                      {projeto.titulo}
                    </h2>

                    <p className="text-white/60 leading-relaxed mt-5 text-lg">
                      {projeto.descricao}
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                    <ExternalLink size={22} />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mt-7">
                  {projeto.tags.map((tag) => (
                    <div
                      key={tag}
                      className="px-4 py-2 rounded-xl bg-[#0b1120] border border-white/10 text-sm text-white/80"
                    >
                      {tag}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-10">
                  <button className="text-blue-400 flex items-center gap-2 text-lg hover:gap-4 transition-all duration-300">
                    Ver Detalhes
                    <ArrowRight size={18} />
                  </button>

                  <button className="flex items-center gap-2 text-lg text-violet-400">
                    Live Demo
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-5 mt-14">
          {[1, 2, 3].map((item) => (
            <button
              key={item}
              className={`w-16 h-16 rounded-2xl border transition-all duration-300 ${
                item === 1
                  ? "border-violet-500 bg-violet-500/10 shadow-[0_0_30px_rgba(139,92,246,0.3)]"
                  : "border-white/10 bg-white/5 hover:border-violet-500/40"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}

function SidebarItem({
  icon,
  label,
  active = false,
}: {
  icon: ReactNode
  label: string
  active?: boolean
}) {
  return (
    <div
      className={`h-16 rounded-2xl flex items-center gap-4 px-5 text-lg transition-all duration-300 cursor-pointer ${
        active
          ? "bg-gradient-to-r from-blue-600/20 to-violet-600/20 border border-violet-500/30 shadow-[0_0_30px_rgba(139,92,246,0.25)]"
          : "hover:bg-white/5 border border-transparent"
      }`}
    >
      {icon}
      {label}
    </div>
  )
}

function SocialButton({ icon }: { icon: ReactNode }) {
  return (
    <button className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-violet-500/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] transition-all duration-300">
      {icon}
    </button>
  )
}

function StatusBadge({ status }: { status: StatusType }) {
  const colors: Record<StatusType, string> = {
    "Em Destaque":
      "bg-violet-500/20 text-violet-300 border-violet-500/30",

    "Em Produção":
      "bg-blue-500/20 text-blue-300 border-blue-500/30",

    Concluído:
      "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",

    "Em Desenvolvimento":
      "bg-orange-500/20 text-orange-300 border-orange-500/30",

    Planejado:
      "bg-purple-500/20 text-purple-300 border-purple-500/30",
  }

  return (
    <div
      className={`px-4 py-2 rounded-xl border text-sm backdrop-blur-xl ${colors[status]}`}
    >
      {status}
    </div>
  )
}