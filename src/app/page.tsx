// page.tsx - Ana sayfa

import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Projects from '../components/Project'
import Skills from '../components/Skills'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      {/* Navbar tüm sayfada sabit kalacak */}
      <Navbar />
      
      <main className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div id="home">
          <Hero 
            name="Ahmet Kürşad YILDIZ"
            title="Full Stack Developer & UI/UX Designer"
            description="Modern web teknolojileri ile kullanıcı dostu, performanslı ve güzel arayüzler tasarlıyorum. React, Next.js ve TypeScript uzmanıyım."
          />
        </div>

        {/* Projeler bölümü */}
        <Projects />

        {/* Yetenekler bölümü */}
        <Skills />

        {/* İletişim bölümü */}
        <Contact />

        {/* Footer */}
        <footer className="border-t border-slate-800 py-8">
          <div className="container mx-auto px-4 text-center text-gray-400">
            <p>© 2024 Ahmet Kürşad YILDIZ. Tüm hakları saklıdır.</p>
          </div>
        </footer>
      </main>
    </>
  )
}