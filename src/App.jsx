import React, { useState } from 'react'
import { Menu, ChevronRight, ChevronLeft, Star } from 'lucide-react'

export default function App() {
  const [openFaq, setOpenFaq] = useState(0)

  const skills = [
    { name: 'HTML', percentage: 90, icon: 'https://api.builder.io/api/v1/image/assets/TEMP/bf51b0524e86c054a08cc5a21a5c1f472e90b426?width=37' },
    { name: 'CSS', percentage: 90, icon: 'https://api.builder.io/api/v1/image/assets/TEMP/d2d5cee08ff769dbc97abb1c7d5a87f906c4b675?width=32' },
    { name: 'Javascript', percentage: 90, icon: 'https://api.builder.io/api/v1/image/assets/TEMP/e3c0a82c6a0043729ecbb937635cd4ce4991f4a8?width=47' },
    { name: 'React JS', percentage: 90, icon: 'https://api.builder.io/api/v1/image/assets/TEMP/11b0138593b9e743496838dc13a49586ceab940e?width=41' },
    { name: 'Mongo DB', percentage: 90, icon: 'https://api.builder.io/api/v1/image/assets/TEMP/33f6bfa5856806c8ba35661e2b7c1e0f814ef067?width=43' },
    { name: 'Docker', percentage: 90, icon: 'https://api.builder.io/api/v1/image/assets/TEMP/c2accfa88ef5f9250bf990791bf23adcb379fd88?width=55' },
    { name: 'Express JS', percentage: 90, icon: 'https://api.builder.io/api/v1/image/assets/TEMP/a9724ce974b4fbaf395b34fa9507b745755078d7?width=44' },
    { name: 'PostgreSQL', percentage: 90, icon: 'https://api.builder.io/api/v1/image/assets/TEMP/222933485a2f01b0abde93b1d6fcede39e7119ee?width=39' }
  ]

  const portfolioItems = [
    { title: 'Portofolio 1', image: 'https://api.builder.io/api/v1/image/assets/TEMP/de0dbec2a40220cff368fc623fa7b7ce9223f437?width=722' },
    { title: 'Portofolio 2', image: 'https://api.builder.io/api/v1/image/assets/TEMP/ece0fee8fb7cb3256420e682b722fd103956fb9d?width=722' },
    { title: 'Portofolio 3', image: 'https://api.builder.io/api/v1/image/assets/TEMP/d088fd233cc7bd07656a167ab2922bd94e503ea1?width=722' }
  ]

  const workExperience = [
    { company: 'Adobe', logo: 'adobe', date: '2025 - Present', image: 'https://api.builder.io/api/v1/image/assets/TEMP/52f89c0835eb821f0d15f344ca55d84bbaa22828?width=650' },
    { company: 'Dribbble', logo: 'dribbble', date: '2025 - Present', image: 'https://api.builder.io/api/v1/image/assets/TEMP/21642a2af1f98b6b6d1fc3051788529c13a916cb?width=650' },
    { company: 'Dropbox', logo: 'dropbox', date: '2025 - Present', image: 'https://api.builder.io/api/v1/image/assets/TEMP/02b98dc260aea69018454c47d7d51c22ab45ffa0?width=650' },
    { company: 'PayPal', logo: 'paypal', date: '2025 - Present', image: 'https://api.builder.io/api/v1/image/assets/TEMP/988029e0479388637eb32cef2bfd701d947ebceb?width=650' }
  ]

  const faqs = [
    {
      question: 'What technologies do you work with?',
      answer: 'I mainly work with HTML, CSS, JavaScript, and frameworks like React, Next.js, and Vue. I also have experience using Tailwind CSS, TypeScript, and working with APIs.'
    },
    {
      question: 'Do you work on freelance or remote projects?',
      answer: 'Yes, I am available for both freelance and remote projects.'
    },
    {
      question: 'Can you convert Figma or Sketch designs into code?',
      answer: 'Absolutely! I specialize in converting designs into pixel-perfect, responsive code.'
    },
    {
      question: 'Do you collaborate with backend developers or teams?',
      answer: 'Yes, I work seamlessly with backend developers and cross-functional teams.'
    },
    {
      question: 'Are you available for full-time roles?',
      answer: 'I am open to discussing full-time opportunities that align with my skills and interests.'
    }
  ]

  const technologies = [
    { name: 'CSS', icon: 'https://api.builder.io/api/v1/image/assets/TEMP/bdaf81d9a6ec58402546466c8be62bad1e18bc9c?width=61' },
    { name: 'JavaScript', icon: 'https://api.builder.io/api/v1/image/assets/TEMP/fde35c4a15924b85595186d3602ecef40ef536f9?width=90' },
    { name: 'TypeScript', icon: 'https://api.builder.io/api/v1/image/assets/TEMP/fd15c7d5802977a4e29d9371c48d801a30b5b54a?width=74' },
    { name: 'HTML', icon: 'https://api.builder.io/api/v1/image/assets/TEMP/ca63a463f31d4a74a90e05d78febee63f27fdcb3?width=72' },
    { name: 'React', icon: 'https://api.builder.io/api/v1/image/assets/TEMP/e9aa659288da2ccf5174ffcc7325497a550c66d9?width=78' }
  ]

  return (
    <div className="min-h-screen bg-white font-body">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/764693a07e0a158ba61faa3f278d594c625e9982?width=1827" 
            alt=""
            className="w-full h-full object-cover opacity-50"
          />
        </div>

        {/* Header */}
        <header className="relative z-10 flex items-center justify-between p-4 md:p-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/d75d8ea83d9c76322e4d3e6a7356f855ecedfa94?width=84" 
                alt="Edwin"
                className="w-11 h-11 object-cover"
              />
            </div>
            <span className="text-white text-xl font-bold">Edwin</span>
          </div>
          <button className="text-white p-2" aria-label="Menu">
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 pt-8 pb-20">
          <div className="max-w-md mx-auto md:max-w-2xl">
            <div className="mb-6">
              <div className="inline-block bg-yellow-500 px-2 py-1 mb-3">
                <span className="text-xs font-bold">&nbsp;</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 leading-tight">
                <span className="text-gray-900">Crafting</span> Interfaces, One Line at a Time
              </h1>
              <p className="text-white text-base md:text-lg font-semibold mb-6">
                Build fast, accessible, and responsive web experiences that users love.
              </p>
            </div>
            <button className="w-full bg-white text-gray-900 font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition-colors">
              Say Hello
            </button>
          </div>

          {/* Developer Image */}
          <div className="mt-12 flex justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/3d5373c4fc8c3f67b30fd495ddde92e40be2594f?width=828" 
                alt="Developer"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-auto" viewBox="0 0 393 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M196.407 0C394.902 5.10077e-05 555.813 38.2797 555.813 85.5C555.813 132.72 394.902 171 196.407 171C-2.08768 171 -163 132.72 -163 85.5C-163 38.2796 -2.08759 0 196.407 0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-10 md:py-16 px-4">
        <div className="container mx-auto max-w-md md:max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-gray-300 mb-2">
              <span className="text-sm font-bold text-gray-900">About</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-900">
              The Developer Behind the Pixel
            </h2>
          </div>

          {/* Developer Card */}
          <div className="mb-6">
            <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-blue-500 p-6 md:p-8 relative overflow-hidden">
              {/* Pattern Background */}
              <div className="absolute inset-0 opacity-10">
                <img 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/d3ba3eb2c91456d760e2047779c18bcabc60949d?width=1010" 
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative z-10">
                {/* Profile Info */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center overflow-hidden">
                    <img 
                      src="https://api.builder.io/api/v1/image/assets/TEMP/fbd91d11e65ae67751533a04ee940920fa3bf469?width=101" 
                      alt="Edwin Anderson"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Edwin Anderson</h3>
                    <p className="text-white text-sm font-semibold">edwinanderson@email.com</p>
                  </div>
                </div>

                {/* Social Icons */}
                <div className="flex gap-3 mb-6">
                  {['facebook', 'instagram', 'linkedin', 'tiktok'].map((social) => (
                    <div key={social} className="w-10 h-10 rounded-full bg-blue-600 border border-gray-300 flex items-center justify-center">
                      <div className="w-5 h-5 bg-white/20 rounded-full"></div>
                    </div>
                  ))}
                </div>

                {/* Tagline */}
                <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">
                  Pushing boundaries through innovation
                </h3>
                <p className="text-white text-sm">
                  I create frontend solutions that not only look good but also load fast, work everywhere, and scale well.
                </p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="mb-6">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/8a70461987d5b733443d993e9dd39f5976d0b6f5?width=722" 
              alt="Developer"
              className="w-full rounded-3xl"
            />
          </div>

          {/* Portfolio Preview Card */}
          <div className="relative rounded-3xl bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 p-6 mb-6 overflow-hidden min-h-[400px] md:min-h-[457px]">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/50 via-pink-600/50 to-blue-600/50"></div>
            
            <div className="relative z-10 flex items-start justify-between mb-6">
              <div>
                <h3 className="text-white text-xl font-bold mb-2">Check My Portfolio</h3>
                <p className="text-white">Explore selected works and real-world projects</p>
              </div>
              <button className="p-2 rounded-full border border-white/10">
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="relative z-10 mt-auto pt-32">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/5d0882a11a936e537f31ca9bef968b9ef3770fa0?width=648" 
                alt="Portfolio"
                className="w-full max-w-xs mx-auto rounded-lg"
              />
            </div>
          </div>

          {/* Technologies Card */}
          <div className="relative rounded-3xl bg-gradient-to-b from-yellow-400 to-orange-600 p-6 mb-6 overflow-hidden min-h-[349px]">
            {/* Decorative Circles */}
            <div className="absolute left-0 top-16 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-x-1/3"></div>
            
            <div className="relative z-10 flex flex-wrap justify-center gap-4 mb-8">
              {technologies.map((tech, idx) => (
                <div 
                  key={idx}
                  className="w-14 h-14 rounded-full bg-white/60 backdrop-blur-md flex items-center justify-center p-2"
                  style={{
                    marginTop: idx === 0 ? '60px' : idx === 1 || idx === 3 ? '20px' : '0px'
                  }}
                >
                  <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain" />
                </div>
              ))}
            </div>

            <h3 className="text-gray-900 text-2xl md:text-3xl font-bold text-center">
              Built with 10+ Trusted Technologies
            </h3>
          </div>

          {/* Message Button */}
          <button className="w-full bg-primary text-white font-bold py-6 rounded-full flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors">
            <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24.0007 8H8.00065C6.52789 8 5.33398 9.19391 5.33398 10.6667V21.3333C5.33398 22.8061 6.52789 24 8.00065 24H24.0007C25.4734 24 26.6673 22.8061 26.6673 21.3333V10.6667C26.6673 9.19391 25.4734 8 24.0007 8Z" stroke="currentColor" strokeWidth="1.33333"/>
              <path d="M14.8087 16.7373L5.33398 12V21.3333C5.33398 22.0406 5.61494 22.7189 6.11503 23.219C6.61513 23.719 7.29341 24 8.00065 24H24.0007C24.7079 24 25.3862 23.719 25.8863 23.219C26.3864 22.7189 26.6673 22.0406 26.6673 21.3333V12L17.1927 16.7373C16.8225 16.9223 16.4144 17.0186 16.0007 17.0186C15.5869 17.0186 15.1788 16.9223 14.8087 16.7373Z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </section>

      {/* Skillset Section */}
      <section className="py-12 md:py-16 px-4 bg-primary">
        <div className="container mx-auto max-w-md md:max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-gray-300 mb-2">
              <span className="text-sm font-bold text-white">Skillset</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white">
              Skills That Build Great Interfaces
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((skill, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center justify-center mb-4">
                  <svg className="w-28 h-28" viewBox="0 0 114 113">
                    <circle cx="54.2" cy="58" r="54.2" fill="#E4E4E7"/>
                    <circle cx="54.2" cy="58" r="46.6" fill="white"/>
                    <path d="M113.422 57.9791C113.422 49.5128 111.568 41.1492 107.99 33.4761C104.412 25.803 99.1968 19.0066 92.7113 13.5645C86.2257 8.12249 78.6269 4.16684 70.4491 1.97559C62.2712 -0.215655 53.7127 -0.589328 45.375 0.880835L48.0014 15.776C54.1641 14.6894 60.49 14.9656 66.5345 16.5852C72.5789 18.2048 78.1954 21.1286 82.9891 25.151C87.7828 29.1734 91.6374 34.1968 94.282 39.8682C96.9267 45.5396 98.2971 51.7214 98.2971 57.9791H113.422Z" fill="#F3B64C"/>
                    <text x="29" y="67" fill="#0A0D12" fontFamily="Mulish" fontSize="24" fontWeight="bold">{skill.percentage}%</text>
                  </svg>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center p-1">
                    <img src={skill.icon} alt={skill.name} className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-gray-900">{skill.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience/Superiority Section */}
      <section className="py-12 md:py-16 px-4 bg-white">
        <div className="container mx-auto max-w-md md:max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-gray-300 mb-2">
              <span className="text-sm font-bold text-gray-900">Superiority</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-900">
              Built with design, speed, and UX in mind.
            </h2>
          </div>

          {/* Working with me Card */}
          <div className="bg-yellow-400 rounded-3xl p-6 mb-4">
            <h3 className="text-center text-gray-900 text-lg font-bold mb-4">Working with me</h3>
            
            <div className="w-16 h-16 rounded-full bg-primary mx-auto mb-6 overflow-hidden">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/ae0fdd3b8fa9ef8be7f8ad1a0cec7b55e30e7e5e?width=134" 
                alt="Edwin"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              {[
                'React Expert',
                'Precise Website Implementation',
                'TypeScript Proficiency',
                'Clean, Maintainable Code',
                'Responsive Website Development',
                'UI Design Proficiency (Figma)'
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center gap-3">
                    <svg className="w-8 h-8 text-primary flex-shrink-0" viewBox="0 0 32 32" fill="currentColor">
                      <path d="M16.0177 0L18.4008 8.66546L25.4222 3.05573L22.2568 11.467L31.2345 11.0557L23.7297 16L31.2345 20.9443L22.2568 20.533L25.4222 28.9443L18.4008 23.3346L16.0177 32L13.6345 23.3346L6.61312 28.9443L9.77854 20.533L0.800781 20.9443L8.30569 16L0.800781 11.0557L9.77854 11.467L6.61312 3.05573L13.6345 8.66546L16.0177 0Z"/>
                    </svg>
                    <span className="font-bold text-gray-900">{item}</span>
                  </div>
                  {idx < 5 && <div className="h-px bg-white/50 my-4"></div>}
                </div>
              ))}
            </div>
          </div>

          {/* Another Developer Card */}
          <div className="border border-gray-300 rounded-2xl p-4 mb-6">
            <h3 className="text-center text-gray-900 text-lg font-bold mb-4">Another Developer</h3>
            
            <div className="w-16 h-16 rounded-full bg-gray-200 mx-auto mb-6 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-500" viewBox="0 0 48 48" fill="currentColor">
                <path d="M24 4C18.76 4 14.5 8.26 14.5 13.5C14.5 18.64 18.52 22.8 23.76 22.98C23.92 22.96 24.08 22.96 24.2 22.98C24.24 22.98 24.26 22.98 24.3 22.98C24.32 22.98 24.32 22.98 24.34 22.98C29.46 22.8 33.48 18.64 33.5 13.5C33.5 8.26 29.24 4 24 4Z"/>
                <path d="M34.1599 28.2998C28.5799 24.5798 19.4799 24.5798 13.8599 28.2998C11.3199 29.9998 9.91992 32.2998 9.91992 34.7598C9.91992 37.2198 11.3199 39.4998 13.8399 41.1798C16.6399 43.0598 20.3199 43.9998 23.9999 43.9998C27.6799 43.9998 31.3599 43.0598 34.1599 41.1798C36.6799 39.4798 38.0799 37.1998 38.0799 34.7198C38.0599 32.2598 36.6799 29.9798 34.1599 28.2998Z"/>
              </svg>
            </div>

            <div className="space-y-4">
              {[
                'Basic React Knowledge',
                'Inconsistent Design Translation',
                'Little to No TypeScript Knowledge',
                'Unstructured Code',
                'Inconsistent Responsiveness',
                'No Design Skills'
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center gap-3">
                    <svg className="w-8 h-8 text-primary/40 flex-shrink-0" viewBox="0 0 32 32" fill="currentColor">
                      <path d="M16.0177 0L18.4008 8.66546L25.4222 3.05573L22.2568 11.467L31.2345 11.0557L23.7297 16L31.2345 20.9443L22.2568 20.533L25.4222 28.9443L18.4008 23.3346L16.0177 32L13.6345 23.3346L6.61312 28.9443L9.77854 20.533L0.800781 20.9443L8.30569 16L0.800781 11.0557L9.77854 11.467L6.61312 3.05573L13.6345 8.66546L16.0177 0Z"/>
                    </svg>
                    <span className="text-gray-900 opacity-70">{item}</span>
                  </div>
                  {idx < 5 && <div className="h-px bg-gray-300 my-4"></div>}
                </div>
              ))}
            </div>
          </div>

          <button className="w-full bg-primary text-white font-bold py-3 rounded-full hover:bg-blue-600 transition-colors">
            Hire Me
          </button>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-12 md:py-16 px-4 bg-white">
        <div className="container mx-auto max-w-md md:max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-gray-300 mb-2">
              <span className="text-sm font-bold text-gray-900">Portfolio</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-900">
              Built with Passion, Shipped with Precision
            </h2>
          </div>

          <div className="space-y-6 mb-6">
            {portfolioItems.map((item, idx) => (
              <div key={idx} className="relative rounded-2xl overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full aspect-square object-cover rounded-lg"
                />
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md rounded-full px-6 py-2">
                  <span className="text-white font-bold">{item.title}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3">
            <button className="p-2 rounded-full border border-gray-300">
              <ChevronLeft className="w-6 h-6 text-gray-900" />
            </button>
            <button className="p-2 rounded-full border border-gray-300">
              <ChevronRight className="w-6 h-6 text-gray-900" />
            </button>
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section className="py-12 md:py-16 px-4 bg-white relative">
        <div className="container mx-auto max-w-md md:max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-gray-300 mb-2">
              <span className="text-sm font-bold text-gray-900">Work Experience</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-900 px-4">
              A timeline of companies and roles that helped shape my skills.
            </h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-3 top-0 bottom-0 w-px bg-gray-300 md:left-1/2"></div>

            <div className="space-y-6">
              {workExperience.map((job, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  {/* Timeline Dot */}
                  <div className={`w-6 h-6 rounded-full flex-shrink-0 ${idx === 0 ? 'bg-blue-300' : 'bg-gray-300'} border-4 ${idx === 0 ? 'border-primary' : 'border-gray-400'}`}></div>

                  {/* Card */}
                  <div className="flex-1">
                    <img 
                      src={job.image} 
                      alt={job.company}
                      className="w-full h-44 object-cover rounded-t-3xl"
                    />
                    <div className="bg-white rounded-b-3xl p-4 shadow-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
                          <path fillRule="evenodd" clipRule="evenodd" d="M7 4.018C6.46 4.041 6.072 4.092 5.729 4.208C5.14238 4.40442 4.60932 4.73422 4.17171 5.17148C3.73411 5.60874 3.40388 6.14154 3.207 6.728C3 7.349 3 8.115 3 9.649C3 9.744 3 9.792 3.013 9.83C3.02528 9.86679 3.04594 9.90021 3.07337 9.92763C3.10079 9.95506 3.13421 9.97572 3.171 9.988C3.209 10.001 3.257 10.001 3.353 10.001H20.647C20.743 10.001 20.791 10.001 20.829 9.988C20.8658 9.97572 20.8992 9.95506 20.9266 9.92763C20.9541 9.90021 20.9747 9.86679 20.987 9.83C21 9.791 21 9.743 21 9.647C21 8.114 21 7.347 20.793 6.729C20.5964 6.14217 20.2663 5.60897 19.8287 5.17135C19.391 4.73372 18.8578 4.40362 18.271 4.207C17.928 4.092 17.539 4.041 17 4.018V6.5C17 6.89782 16.842 7.27936 16.5607 7.56066C16.2794 7.84196 15.8978 8 15.5 8C15.1022 8 14.7206 7.84196 14.4393 7.56066C14.158 7.27936 14 6.89782 14 6.5V4H10V6.5C10 6.89782 9.84196 7.27936 9.56066 7.56066C9.27936 7.84196 8.89782 8 8.5 8C8.10218 8 7.72064 7.84196 7.43934 7.56066C7.15804 7.27936 7 6.89782 7 6.5V4.018Z"/>
                          <path d="M3 11.5C3 11.264 3 11.146 3.073 11.073C3.146 11 3.264 11 3.5 11H20.5C20.736 11 20.854 11 20.927 11.073C21 11.146 21 11.264 21 11.5V12C21 15.771 21 17.657 19.828 18.828C18.656 19.999 16.771 20 13 20H11C7.229 20 5.343 20 4.172 18.828C3.001 17.656 3 15.771 3 12V11.5Z" fillOpacity="0.25"/>
                        </svg>
                        <span className="text-sm font-bold text-gray-900">{job.date}</span>
                      </div>
                      <div className="h-9 mb-3"></div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">Fronted Developer</h3>
                      <p className="text-sm text-gray-900 font-medium">
                        Builds responsive and high-performance web applications with clean, maintainable code. Expert in translating UI/UX designs into pixel-perfect interfaces using modern frameworks. Focused on optimizing performance, accessibility, and seamless user experiences
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-12 md:py-16 px-4 bg-white">
        <div className="container mx-auto max-w-md md:max-w-4xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-gray-300 mb-2">
              <span className="text-sm font-bold text-gray-900">Testimony</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-900">
              Built with Trust & Collaboration
            </h2>
          </div>

          <div className="relative pt-10 mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 pt-16">
              {/* Avatar */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/e87d40be84a37d8bffb7d2ab8c1f15da32070080?width=160" 
                  alt="Sarah Lim"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-center gap-1">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-900 font-semibold text-center">
                  "Edwin delivered beyond expectations. The interface he built was clean, fast, and user-friendly. Truly a frontend craftsman."
                </p>

                <div className="text-center">
                  <p className="text-sm font-bold text-gray-900">— Sarah Lim</p>
                  <p className="text-sm font-medium text-gray-900">Product Manager at Loopware</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <button className="p-2 rounded-full border border-gray-300">
              <ChevronLeft className="w-6 h-6 text-gray-900" />
            </button>
            <button className="p-2 rounded-full border border-gray-300">
              <ChevronRight className="w-6 h-6 text-gray-900" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16 px-4 bg-gray-900 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-blue-900/30 to-cyan-900/30"></div>

        <div className="container mx-auto max-w-md md:max-w-4xl relative z-10">
          <div className="bg-white/30 backdrop-blur-sm rounded-3xl p-3">
            <div className="bg-white rounded-3xl p-6">
              <div className="text-center mb-8">
                <div className="inline-flex items-center px-3 py-1 rounded-full border border-gray-300 mb-3">
                  <span className="text-sm font-bold text-gray-900">FAQ</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-900">
                  Need More Info? Start Here
                </h2>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border border-gray-300 rounded-3xl p-3">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-bold text-gray-900">{faq.question}</span>
                      <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center flex-shrink-0">
                        {openFaq === idx ? (
                          <svg className="w-4 h-4" viewBox="0 0 15 15" fill="none" stroke="currentColor">
                            <path d="M3.0625 7.35H11.6375" strokeWidth="1.225" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" viewBox="0 0 15 15" fill="none" stroke="currentColor">
                            <path d="M7.35 3.0625V11.6375M3.0625 7.35H11.6375" strokeWidth="1.225" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                    </button>
                    {openFaq === idx && (
                      <>
                        <div className="h-px bg-gray-300 my-3"></div>
                        <p className="text-gray-700 text-sm font-medium">{faq.answer}</p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-16 px-4 bg-gray-900 text-white">
        <div className="container mx-auto max-w-md md:max-w-4xl">
          {/* Profile */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center overflow-hidden">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/d9f9140c6e8a94963431024ef17ce44ec863ecea?width=126" 
                alt="Edwin Anderson"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-bold">Edwin Anderson</h3>
              <p className="text-sm font-semibold">edwinanderson@email.com</p>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Great results begin with clear ideas.
          </h2>

          {/* Social Icons */}
          <div className="flex gap-3 mb-6">
            {['facebook', 'instagram', 'linkedin', 'tiktok'].map((social) => (
              <div key={social} className="w-10 h-10 rounded-full bg-primary border border-primary flex items-center justify-center">
                <div className="w-5 h-5 bg-white/20 rounded-full"></div>
              </div>
            ))}
          </div>

          <div className="h-px bg-gray-800 my-6"></div>

          {/* Contact Form */}
          <div className="space-y-4">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-gray-800 mb-3">
              <span className="text-sm font-bold">Contact</span>
            </div>
            <h3 className="text-3xl font-display font-bold mb-6">Start Your Next Project</h3>

            <div>
              <label className="text-sm font-bold mb-1 block">
                Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="What should I call you?..."
                className="w-full bg-transparent border-b border-gray-800 py-4 px-3 text-gray-400 placeholder-gray-600 focus:outline-none focus:border-gray-600"
              />
            </div>

            <div>
              <label className="text-sm font-bold mb-1 block">
                Email<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Where can I reach you? ..."
                className="w-full bg-transparent border-b border-gray-800 py-4 px-3 text-gray-400 placeholder-gray-600 focus:outline-none focus:border-gray-600"
              />
            </div>

            <div>
              <label className="text-sm font-bold mb-1 block">
                Message<span className="text-red-500">*</span>
              </label>
              <textarea
                placeholder="Tell me about your project or just say hi :) ..."
                rows="3"
                className="w-full bg-transparent border-b border-gray-800 py-4 px-3 text-gray-400 placeholder-gray-600 focus:outline-none focus:border-gray-600 resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-primary text-white font-bold py-3 rounded-full hover:bg-blue-600 transition-colors">
              Send Message
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto max-w-md md:max-w-4xl">
          <p className="text-center text-gray-600 text-sm">
            © 2025 Edwin Anderson. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
