import { Link, useLocation } from 'react-router'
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
} from 'lucide-react'

import { FaGithubSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

export default function MenuNav () {
    const menuItems = [
  { name: 'Dashboard',    icon: LayoutDashboard, path: '/' },
  { name: 'Projetos',     icon: FolderKanban,    path: '/projeto' },
  { name: 'Sobre mim',    icon: User,            path: '/sobre' },
  { name: 'Skills',       icon: Brain,           path: '/tecnologias' },
  { name: 'Experiência',  icon: Briefcase,       path: '/experiencia' },
  { name: 'Certificados', icon: Award,           path: '/certificados' },
  { name: 'Contato',      icon: Mail,            path: '/contato' },
]
    const { pathname } = useLocation()

    return (
    <aside className="fixed top-0 left-0 h-screen w-[270px] scrollbar-none overflow-y-scroll border-r border-white/10 bg-[#050816]/90 backdrop-blur-xl">
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            {/* LOGO */}
            <div className="mb-12 flex items-center gap-3">
              <div className="text-4xl font-bold text-blue-500">{'</>'}</div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Explorar
              </h1>
            </div>

            {/* MENU */}
            <nav className="space-y-3">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.path

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group flex w-full items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_30px_rgba(59,130,246,0.35)]'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <Icon size={22} />
                    <span className="text-[16px] font-medium">{item.name}</span>
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* PERFIL */}
          <div className="rounded-3xl mt-4 border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="flex flex-col items-center text-center">
              <img
                src="https://i.pinimg.com/736x/3d/08/59/3d08598f0d8d8f8c5f28d3f5df4f4f6f.jpg"
                className="mb-4 h-24 w-24 rounded-2xl object-cover"
                alt="avatar"
              />
              <h2 className="text-xl font-bold">Dev FullStack</h2>
              <p className="mt-2 text-sm text-gray-400">
                Apaixonado por código e criar soluções reai.
              </p>
              <div className="mt-5 flex gap-4">
                <button className="rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10" />
                <button className="rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10" />
                <button className="rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
                  <Mail size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </aside>
    )
}