// Contact.tsx - İletişim formu

'use client'

import { useState } from 'react'

// Form verisinin tipi
interface FormData {
  name: string
  email: string
  message: string
}

export default function Contact() {
  // Form state'i
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  })

  // Gönderim durumu
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  // Input değiştiğinde
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev, // Önceki değerleri koru
      [name]: value, // Sadece bu alanı güncelle
    }))
  }

  // Form gönderildiğinde
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault() // Sayfayı yenilemeyi engelle
    
    setStatus('loading')

    // Simüle edilmiş API çağrısı (gerçekte backend'e göndereceksin)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)) // 2 saniye bekle
      
      console.log('Form gönderildi:', formData)
      setStatus('success')
      
      // Formu temizle
      setFormData({ name: '', email: '', message: '' })
      
      // 3 saniye sonra durumu sıfırla
      setTimeout(() => setStatus('idle'), 3000)
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        
        {/* Başlık */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            İletişime Geçin
          </h2>
          <p className="text-xl text-gray-400">
            Bir projeniz mi var? Birlikte çalışalım!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Sol taraf - İletişim bilgileri */}
          <div>
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 h-full">
              <h3 className="text-3xl font-bold text-white mb-6">
                Benimle İletişime Geçin
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Yeni projeler, iş birlikleri veya sadece merhaba demek için bana ulaşabilirsiniz. 
                En kısa sürede size dönüş yapacağım!
              </p>

              {/* İletişim kartları */}
              <div className="space-y-6">
                <ContactCard
                  icon="📧"
                  title="Email"
                  value="ahmetkursadyildiz@gmail.com"
                  link="mailto:ahmetkursadyildiz@gmail.com"
                />
                <ContactCard
                  icon="📱"
                  title="Telefon"
                  value="+90 541 347 43 80 "
                  link="tel:+905413474380"
                />
                <ContactCard
                  icon="📍"
                  title="Konum"
                  value="İstanbul, Türkiye"
                />
              </div>

              {/* Sosyal medya */}
              <div className="mt-8 pt-8 border-t border-slate-700/50">
                <p className="text-gray-400 mb-4">Sosyal Medya</p>
                <div className="flex gap-4">
                  <SocialIcon href="#" icon="github" />
                  <SocialIcon href="#" icon="linkedin" />
                  <SocialIcon href="#" icon="twitter" />
                  <SocialIcon href="#" icon="instagram" />
                </div>
              </div>
            </div>
          </div>

          {/* Sağ taraf - Form */}
          <div>
            <form onSubmit={handleSubmit} className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
              
              {/* İsim */}
              <div className="mb-6">
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  İsim
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Adınız Soyadınız"
                />
              </div>

              {/* Email */}
              <div className="mb-6">
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="email@example.com"
                />
              </div>

              {/* Mesaj */}
              <div className="mb-6">
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Mesaj
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  placeholder="Mesajınızı buraya yazın..."
                />
              </div>

              {/* Gönder butonu */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Gönderiliyor...' : 'Mesaj Gönder'}
              </button>

              {/* Durum mesajları */}
              {status === 'success' && (
                <div className="mt-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-center">
                  ✅ Mesajınız başarıyla gönderildi!
                </div>
              )}
              {status === 'error' && (
                <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-center">
                  ❌ Bir hata oluştu. Lütfen tekrar deneyin.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

// İletişim kartı component'i
function ContactCard({ icon, title, value, link }: { icon: string; title: string; value: string; link?: string }) {
  const content = (
    <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-xl hover:bg-slate-900/50 transition-colors">
      <div className="text-3xl">{icon}</div>
      <div>
        <div className="text-gray-400 text-sm mb-1">{title}</div>
        <div className="text-white font-medium">{value}</div>
      </div>
    </div>
  )

  if (link) {
    return <a href={link} className="block">{content}</a>
  }
  return content
}

// Sosyal medya ikonu
function SocialIcon({ href, icon }: { href: string; icon: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 bg-slate-900/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple-600 transition-all"
    >
      {icon === 'github' && '🐙'}
      {icon === 'linkedin' && '💼'}
      {icon === 'twitter' && '🐦'}
      {icon === 'instagram' && '📷'}
    </a>
  )
}