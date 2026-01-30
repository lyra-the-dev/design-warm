'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-[#FDFCFB] text-[#222222]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFCFB]/90 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-[#FF385C]">Focus</span>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-[#717171] hover:text-[#222222] transition-colors">Features</a>
            <a href="#" className="text-sm text-[#717171] hover:text-[#222222] transition-colors">Stories</a>
            <button className="text-sm bg-[#FF385C] text-white px-5 py-2.5 rounded-lg hover:bg-[#E31C5F] transition-colors font-medium">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Find your focus,<br />
                <span className="text-[#FF385C]">anywhere you are</span>
              </h1>
              <p className="text-lg text-[#717171] mb-8 leading-relaxed">
                Whether you're at home, in a café, or on the go — Focus creates the perfect space for your best ideas to flow.
              </p>
              <div className="flex items-center gap-4">
                <button className="bg-[#FF385C] text-white px-6 py-3.5 rounded-xl text-base font-semibold hover:bg-[#E31C5F] transition-colors shadow-lg shadow-[#FF385C]/25">
                  Start Your Journey
                </button>
                <button className="text-[#222222] font-medium hover:underline">
                  See how it works
                </button>
              </div>
            </div>
            <div className="flex-1">
              <div className="relative">
                <div className="w-full aspect-square bg-gradient-to-br from-[#FFE5E5] to-[#FFF5E5] rounded-3xl flex items-center justify-center">
                  <div className="w-4/5 h-4/5 bg-white rounded-2xl shadow-xl p-6">
                    <div className="flex gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-[#FF385C]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#FFB400]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#00A699]"></div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-5 bg-[#F7F7F7] rounded-lg w-2/3"></div>
                      <div className="h-4 bg-[#F7F7F7] rounded-lg w-full"></div>
                      <div className="h-4 bg-[#F7F7F7] rounded-lg w-5/6"></div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-[#FFB400] rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl">✨</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-6 py-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[0,1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF385C] to-[#FFB400] border-2 border-white"></div>
                ))}
              </div>
              <span className="text-sm text-[#717171]"><strong className="text-[#222222]">10,000+</strong> happy users</span>
            </div>
            <div className="flex items-center gap-1">
              {[0,1,2,3,4].map(i => (
                <span key={i} className="text-[#FFB400]">★</span>
              ))}
              <span className="text-sm text-[#717171] ml-1"><strong className="text-[#222222]">4.9</strong> average rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            Why people love Focus
          </h2>
          <p className="text-[#717171] text-center mb-12 max-w-xl mx-auto">
            Join a community of creators, thinkers, and doers who've found their flow.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🏠', title: 'Feels like home', desc: 'A warm, inviting space that makes work feel less like work.', color: 'from-[#FFE5E5] to-[#FFF0F0]' },
              { icon: '🌍', title: 'Works everywhere', desc: 'Seamlessly syncs across all your devices, wherever you go.', color: 'from-[#E5F5FF] to-[#F0FAFF]' },
              { icon: '🤝', title: 'Built together', desc: 'Shaped by feedback from thousands of users just like you.', color: 'from-[#E5FFE5] to-[#F0FFF0]' },
            ].map((feature, i) => (
              <div key={i} className={`bg-gradient-to-br ${feature.color} rounded-2xl p-6`}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-[#717171] text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-6 py-20 bg-[#F7F7F7]">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF385C] to-[#FFB400] mx-auto mb-6"></div>
          <blockquote className="text-2xl font-medium mb-6 leading-relaxed">
            "Focus helped me rediscover the joy of deep work. It's like having a cozy workspace that travels with me."
          </blockquote>
          <cite className="text-[#717171] not-italic">Sarah M., Product Designer</cite>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to find your focus?
          </h2>
          <p className="text-[#717171] mb-8 text-lg">
            Start your free trial today. No credit card required.
          </p>
          <button className="bg-[#FF385C] text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-[#E31C5F] transition-colors shadow-lg shadow-[#FF385C]/25">
            Get Started Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[#EBEBEB]">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-[#717171]">
          <span>© 2026 Focus · Made with ❤️</span>
          <span>Design Mock: Warm/Airbnb Aesthetic</span>
        </div>
      </footer>
    </main>
  );
}
