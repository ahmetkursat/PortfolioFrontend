// Projects.tsx - Projeler bölümü

'use client'

// Tek bir projenin tipini tanımlıyoruz
interface Project {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  demoLink: string
  githubLink: string
}

export default function Projects() {
  // Örnek projeler - Gerçek projelerle değiştireceksin
  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Ticaret Platformu',
      description: 'Next.js ve Stripe ile tam özellikli e-ticaret sitesi. Ödeme sistemi, admin paneli ve kullanıcı yönetimi içerir.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      tags: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind'],
      demoLink: '#',
      githubLink: '#',
    },
    {
      id: 2,
      title: 'AI Chatbot Uygulaması',
      description: 'OpenAI API kullanarak yapay zeka destekli sohbet botu. Real-time mesajlaşma ve conversation history.',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop',
      tags: ['React', 'OpenAI', 'Node.js', 'WebSocket'],
      demoLink: '#',
      githubLink: '#',
    },
    {
      id: 3,
      title: 'Task Management App',
      description: 'Drag & drop özellikli görev yönetimi uygulaması. Takım çalışması ve proje takibi için ideal.',
      image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=800&h=600&fit=crop',
      tags: ['React', 'DnD Kit', 'Firebase', 'Material-UI'],
      demoLink: '#',
      githubLink: '#',
    },
    {
      id: 4,
      title: 'Weather Dashboard',
      description: 'Hava durumu API ile gerçek zamanlı hava durumu gösterimi. 5 günlük tahmin ve grafik gösterimleri.',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop',
      tags: ['Vue.js', 'Chart.js', 'API', 'CSS'],
      demoLink: '#',
      githubLink: '#',
    },
  ]

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        
        {/* Başlık */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Projelerim
          </h2>
          <p className="text-xl text-gray-400">
            Son dönemde üzerinde çalıştığım bazı projeler
          </p>
        </div>

        {/* Proje Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Tek proje kartı component'i
function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20">
      
      {/* Proje Görseli */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay - Hover'da görünür */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
        
        {/* Hover'da görünen butonlar */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-colors transform hover:scale-110"
          >
            Demo
          </a>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-slate-800 text-white rounded-full font-semibold hover:bg-slate-700 transition-colors transform hover:scale-110"
          >
            GitHub
          </a>
        </div>
      </div>

      {/* İçerik */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-gray-400 mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Teknoloji Etiketleri */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Köşe dekorasyonu */}
      <div className="absolute top-4 right-4 w-20 h-20 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all"></div>
    </div>
  )
}