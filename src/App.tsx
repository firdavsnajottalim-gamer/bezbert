import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  BookOpen, 
  Trophy, 
  Users, 
  ArrowRight,
  Hand,
  Dog,
  Palette,
  Hash,
  Clock,
  Briefcase,
  Plane,
  Smile,
  Utensils
} from 'lucide-react';
import { TESTIMONIALS, TOPICS } from './constants';
import { GameInterface } from './components/GameInterface';
import { TestimonialCard } from './components/TestimonialCard';
import { cn } from './lib/utils';

const iconMap: Record<string, any> = {
  Hand, Dog, Palette, Hash, Users, Utensils, Clock, Briefcase, Plane, Smile
};

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-gray-900 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight">Iroda Ustoz</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#hero" className="text-sm font-medium hover:text-amber-600 transition-colors">Bosh Sahifa</a>
            <a href="#games" className="text-sm font-medium hover:text-amber-600 transition-colors">O'yinlar</a>
            <a href="#about" className="text-sm font-medium hover:text-amber-600 transition-colors">Ustoz Haqida</a>
            <a href="#reviews" className="text-sm font-medium hover:text-amber-600 transition-colors">Sharhlar</a>
          </div>
          <button className="px-6 py-3 bg-gray-900 text-white rounded-full text-sm font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-gray-200">
            Bog'lanish
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-40 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full text-amber-700 text-sm font-bold border border-amber-100">
              <Star className="w-4 h-4 fill-amber-500 border-none" />
              <span>O'zbekistondagi Eng Yaxshi Ingliz Tili Ustozlaridan Biri</span>
            </div>
            <h1 className="text-6xl lg:text-8xl font-serif font-bold leading-[1.1] text-gray-900">
              Ingliz Tilini <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-500 italic">
                Shovqinsiz
              </span> O'rganing
            </h1>
            <p className="text-xl text-gray-500 max-w-xl leading-relaxed">
              Iroda Ustoz bilan interaktiv metodlar va qiziqarli o'yinlar orqali til o'rganish endi juda oson. 
              Bizning darslarimiz har bir o'quvchi uchun maxsus dastur asosida tuziladi.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 bg-sage-50 rounded-xl flex items-center justify-center">
                  <Users className="text-sage-600 w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-xl">2,500+</div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">O'quvchilar</div>
                </div>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Trophy className="text-blue-600 w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-xl">10 Yil+</div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">Tajriba</div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-amber-200 rounded-[60px] rotate-6 scale-95 opacity-20 -z-10" />
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-xl z-10 border border-gray-50">
              <div className="flex items-center gap-4 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500 border-none" />
                ))}
              </div>
              <p className="text-sm font-serif italic text-gray-600">"Ustozning darslari juda mukammal!"</p>
            </div>
            <img 
              src="https://picsum.photos/seed/teacher_iroda/800/1000" 
              alt="Iroda Ustoz" 
              className="rounded-[60px] shadow-2xl object-cover aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Featured Topics & Games */}
      <section id="games" className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 tracking-tight">O'rganish va O'yin</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Har bir mavzu uchun maxsus tayyorlangan 20 ta interaktiv o'yin orqali bilimingizni mustahkamlang.</p>
          </div>

          <div className="grid lg:grid-cols-[1fr,2fr] gap-12">
            <div className="space-y-3 max-h-[800px] overflow-y-auto pr-4 custom-scrollbar">
              {TOPICS.map((topic) => {
                const Icon = iconMap[topic.icon];
                return (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic)}
                    className={cn(
                      "w-full p-6 rounded-3xl border transition-all text-left group flex items-center justify-between",
                      selectedTopic.id === topic.id 
                        ? "bg-gray-900 border-gray-900 text-white shadow-xl translate-x-2" 
                        : "bg-white border-gray-100 hover:border-gray-200 text-gray-600"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                        selectedTopic.id === topic.id ? "bg-white/10" : "bg-gray-50"
                      )}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-bold text-lg">{topic.title}</span>
                    </div>
                    <ArrowRight className={cn(
                      "w-5 h-5 transition-transform",
                      selectedTopic.id === topic.id ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    )} />
                  </button>
                );
              })}
            </div>

            <div className="space-y-8">
              <div className="p-8 bg-gray-50 rounded-[40px] border border-gray-100">
                <div className="mb-6 border-b border-gray-200 pb-4">
                  <h3 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-3">
                    <span className="w-2 h-8 bg-amber-500 rounded-full" />
                    {selectedTopic.title} Mavzusidagi O'yinlar
                  </h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {selectedTopic.games.map((game) => (
                    <div key={game.id} className="h-full">
                      <GameInterface game={game} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 bg-[#FDFCF9]">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">O'quvchilarimiz Sharhlari</h2>
          <div className="flex items-center justify-center gap-4">
            <div className="flex -space-x-4">
              {[...Array(4)].map((_, i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`}
                  className="w-12 h-12 rounded-full border-4 border-[#FDFCF9] grayscale"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div className="text-left">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500 border-none" />)}
              </div>
              <p className="text-sm font-bold text-gray-400">4.9/5 O'rtacha baho</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-16 mb-16">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                  <BookOpen className="text-gray-900 w-6 h-6" />
                </div>
                <span className="text-2xl font-serif font-bold">Iroda Ustoz</span>
              </div>
              <p className="text-gray-400 max-w-sm leading-relaxed">
                Ingliz tili o'rganuvchilar uchun eng yaxshi platforma. Mukammal bilim, interaktiv o'yinlar va natija kafolati faqat bizda.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-amber-500">Bo'limlar</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Bosh Sahifa</a></li>
                <li><a href="#" className="hover:text-white transition-colors">O'yinlar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Narxlar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Forum</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-amber-500">Bog'lanish</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li>+998 (90) 123-45-67</li>
                <li>iroda@academy.uz</li>
                <li>Toshkent sh., Yunusobod t-ni</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:row items-center justify-between gap-6 text-sm font-medium text-gray-500">
            <p>© 2024 Iroda English Academy. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
