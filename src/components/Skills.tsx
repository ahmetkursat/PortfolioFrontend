// Skills.tsx - Yetenekler bölümü

'use client'

import { useState, useEffect, useRef } from 'react'

// Skill tipini tanımla
interface Skill {
  name: string
  level: number // 0-100 arası
  category: string
}

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Bölüm görünüme geldiğinde animasyonu başlat
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 } // %30'u görününce tetikle
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Yetenekler listesi
  const skills: Skill[] = [
    { name: 'React / Next.js', level: 95, category: 'Frontend' },
    { name: 'TypeScript', level: 90, category: 'Frontend' },
    { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
    { name: 'Node.js', level: 85, category: 'Backend' },
    { name: 'Python', level: 80, category: 'Backend' },
    { name: 'PostgreSQL', level: 85, category: 'Backend' },
    { name: 'Git & GitHub', level: 90, category: 'Tools' },
    { name: 'Figma', level: 85, category: 'Design' },
  ]

  // Kategorilere göre grupla
  const categories = ['Frontend', 'Backend', 'Tools', 'Design']

  return (
    <section id="skills" ref={sectionRef} className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        
        {/* Başlık */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Yeteneklerim
          </h2>
          <p className="text-xl text-gray-400">
            Teknolojiler ve araçlar konusundaki yetkinlik seviyelerim
          </p>
        </div>

        {/* Grid - Her kategori için */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => {
            const categorySkills = skills.filter(s => s.category === category)
            
            return (
              <div key={category} className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
                <h3 className="text-2xl font-bold text-purple-400 mb-6 flex items-center gap-2">
                  {getCategoryIcon(category)}
                  {category}
                </h3>

                <div className="space-y-6">
                  {categorySkills.map((skill) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      isVisible={isVisible}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Ek bilgiler */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard number="50+" label="Tamamlanan Proje" />
          <StatCard number="5+" label="Yıllık Deneyim" />
          <StatCard number="20+" label="Mutlu Müşteri" />
          <StatCard number="100%" label="Memnuniyet" />
        </div>
      </div>
    </section>
  )
}

// Skill bar component'i
function SkillBar({ skill, isVisible }: { skill: Skill; isVisible: boolean }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-white font-medium">{skill.name}</span>
        <span className="text-purple-400 font-semibold">{skill.level}%</span>
      </div>
      
      {/* Progress bar */}
      <div className="h-3 bg-slate-700/50 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${skill.level}%` : '0%',
            transitionDelay: '200ms'
          }}
        />
      </div>
    </div>
  )
}

// İstatistik kartı
function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 text-center border border-slate-700/50 hover:border-purple-500/50 transition-all hover:scale-105">
      <div className="text-4xl font-bold text-purple-400 mb-2">{number}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </div>
  )
}

// Kategori ikonları
function getCategoryIcon(category: string) {
  const icons: { [key: string]: string } = {
    Frontend: '⚛️',
    Backend: '🔧',
    Tools: '🛠️',
    Design: '🎨',
  }
  return icons[category] || '📦'
}