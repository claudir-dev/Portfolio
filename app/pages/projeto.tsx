export default function PortfolioProjectPage() {
  const funcionalidades = [
    'Autenticação com JWT',
    'Criação de salas de chat',
    'Mensagens em tempo real (Socket.io)',
    'Integração com OpenAI (IA)',
    'Upload de imagens',
    'Dashboard administrativo',
    'Design responsivo (Mobile/Tablet)',
  ]

  const melhorias = [
    'Sistema de notificações push',
    'Chats em grupo',
    'IA contextual personalizada',
    'Dashboard de analytics',
  ]

  const stack = [
    'Next.js',
    'Node.js',
    'TypeScript',
    'Socket.io',
    'MongoDB',
    'Tailwind CSS',
    'OpenAI',
    'JWT',
    'Vercel',
    'Cloudinary',
  ]

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden flex font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#312e81_0%,transparent_40%)] opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#2563eb_0%,transparent_35%)] opacity-20" />

      <main className="flex-1 p-8 relative z-10 overflow-y-auto">
        <header className="flex items-center justify-between mb-8">
          <div>
            <p className="text-blue-400 mb-2">← Voltar para projetos</p>
            <h1 className="text-6xl font-black tracking-tight">ChatHub AI</h1>
            <p className="text-white/60 mt-4 max-w-2xl text-lg leading-relaxed">
              Plataforma de chat em tempo real com salas, mensagens ilimitadas
              e integração com IA para conversas inteligentes.
            </p>

            <div className="flex gap-3 mt-6 flex-wrap">
              {['Next.js', 'Node.js', 'Socket.io', 'MongoDB', 'Tailwind CSS'].map((tech) => (
                <div
                  key={tech}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                >
                  {tech}
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <button className="h-14 px-8 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 font-semibold shadow-[0_0_40px_rgba(99,102,241,0.45)] hover:scale-105 transition-all duration-300">
                Live Demo
              </button>

              <button className="h-14 px-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300">
                GitHub
              </button>

              <button className="h-14 px-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300">
                Documentação
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-violet-600 blur-[120px] opacity-40" />

            <div className="w-[520px] h-[320px] rounded-[40px] border border-violet-500/30 bg-gradient-to-br from-[#0f172a] to-[#111827] shadow-[0_0_80px_rgba(139,92,246,0.35)] rotate-[-6deg] relative overflow-hidden">
              <div className="absolute inset-6 rounded-3xl bg-[#050816] border border-white/10 p-5">
                <div className="h-10 flex items-center gap-2 border-b border-white/10 pb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>

                <div className="grid grid-cols-[80px_1fr] gap-4 mt-5 h-[200px]">
                  <div className="rounded-2xl bg-white/5 border border-white/10" />
                  <div className="space-y-4">
                    <div className="h-14 rounded-2xl bg-violet-500/20 border border-violet-500/20" />
                    <div className="h-14 rounded-2xl bg-blue-500/20 border border-blue-500/20" />
                    <div className="h-14 rounded-2xl bg-violet-500/20 border border-violet-500/20 ml-20" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-[1fr_350px] gap-6">
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-5">
              {[
                'Tempo de desenvolvimento',
                'APIs Integradas',
                'Usuários simultâneos',
                'Mensagens enviadas',
              ].map((item, index) => (
                <div
                  key={item}
                  className="h-36 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 relative overflow-hidden"
                >
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-violet-500/10 to-transparent" />
                  <p className="text-white/60 text-sm">{item}</p>
                  <h3 className="text-4xl font-black mt-3">
                    {['3 semanas', '5', '100+', '10K+'][index]}
                  </h3>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-[350px_1fr] gap-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                <h2 className="text-2xl font-bold mb-6">Funcionalidades</h2>

                <div className="space-y-4">
                  {funcionalidades.map((item) => (
                    <div
                      key={item}
                      className="h-14 rounded-2xl border border-white/10 bg-[#0b1120] flex items-center justify-between px-5"
                    >
                      <span>{item}</span>
                      <div className="w-5 h-5 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(74,222,128,0.8)]" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-2xl font-bold">Arquitetura do Projeto</h2>
                  <button className="px-5 h-12 rounded-2xl border border-white/10 bg-white/5">
                    Ver diagrama completo
                  </button>
                </div>

                <div className="flex items-center justify-center gap-10 mt-16">
                  {['Frontend', 'API REST', 'Socket.IO'].map((item, index) => (
                    <div key={item} className="flex items-center gap-10">
                      <div className="w-52 h-40 rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-violet-500/10 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 mb-4" />
                        <h3 className="text-2xl font-bold">{item}</h3>
                      </div>

                      {index !== 2 && (
                        <div className="w-20 h-[2px] bg-gradient-to-r from-blue-500 to-violet-500" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-center mt-16">
                  <div className="w-56 h-36 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500 mb-4" />
                    <h3 className="text-2xl font-bold">MongoDB</h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_350px] gap-6">
              <div className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                  <h2 className="text-2xl font-bold mb-10">
                    Processo de Desenvolvimento
                  </h2>

                  <div className="flex items-center justify-between relative">
                    <div className="absolute left-0 right-0 top-6 h-[2px] bg-gradient-to-r from-blue-500 to-violet-500" />

                    {[
                      'Planejamento',
                      'UI/UX Design',
                      'Desenvolvimento',
                      'Integrações',
                      'Testes',
                      'Deploy',
                    ].map((item) => (
                      <div key={item} className="relative z-10 text-center">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 mx-auto shadow-[0_0_30px_rgba(99,102,241,0.45)]" />
                        <p className="mt-4 text-sm text-white/70">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                  <h2 className="text-2xl font-bold mb-6">Sobre o Projeto</h2>

                  <p className="text-white/70 leading-relaxed text-lg">
                    O ChatHub AI nasceu da ideia de criar uma plataforma moderna
                    de comunicação em tempo real utilizando IA para melhorar a
                    experiência dos usuários.
                  </p>

                  <p className="text-white/50 leading-relaxed mt-5">
                    O projeto foi desenvolvido com foco em performance,
                    escalabilidade e experiência visual premium.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                <h2 className="text-2xl font-bold mb-6">Stack Principal</h2>

                <div className="grid grid-cols-2 gap-4">
                  {stack.map((item) => (
                    <div
                      key={item}
                      className="h-24 rounded-2xl border border-white/10 bg-[#0b1120] flex items-center justify-center font-semibold text-white/80 hover:border-violet-500/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 space-y-6">
              {[
                ['Tipo de projeto', 'FullStack'],
                ['Data', 'Maio 2024'],
                ['Tempo de desenvolvimento', '3 semanas'],
                ['Código', 'Privado'],
                ['Deploy', 'Vercel'],
                ['Status', 'Ativo'],
              ].map(([title, value]) => (
                <div
                  key={title}
                  className="flex items-center justify-between border-b border-white/5 pb-4"
                >
                  <span className="text-white/60">{title}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#050816] backdrop-blur-xl overflow-hidden">
              <div className="h-14 border-b border-white/10 flex items-center px-5 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="p-6 font-mono text-sm leading-8 text-emerald-400 min-h-[340px]">
                <p>joao@devportfolio:~/chatHub$ npm run dev</p>
                <p>&gt; chathub@1.0.0 dev</p>
                <p>✓ Server running on http://localhost:3000</p>
                <p>✓ Database connected</p>
                <p>✓ Socket.io initialized</p>
                <p>✓ OpenAI API initialized</p>
                <p>✓ Ready in 1.42s</p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-2xl font-bold">Galeria do Projeto</h2>
                <button className="px-5 h-12 rounded-2xl border border-white/10 bg-white/5">
                  Ver todas
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="aspect-[1/1.3] rounded-2xl border border-violet-500/20 bg-gradient-to-br from-[#0f172a] to-[#111827] shadow-[0_0_40px_rgba(139,92,246,0.15)]"
                  />
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
              <h2 className="text-2xl font-bold mb-6">Próximas Melhorias</h2>

              <div className="space-y-4">
                {melhorias.map((item) => (
                  <div
                    key={item}
                    className="h-16 rounded-2xl border border-white/10 bg-[#0b1120] flex items-center justify-between px-5"
                  >
                    <span>{item}</span>
                    <span className="text-yellow-400 text-sm">
                      Planejado
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 h-24 rounded-3xl border border-white/10 bg-gradient-to-r from-blue-500/10 to-violet-500/10 backdrop-blur-xl flex items-center px-8 text-2xl text-white/70 italic">
          “Código é como humor. Quando você precisa explicar, é ruim.”
        </div>
      </main>
    </div>
  )
}
