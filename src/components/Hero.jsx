import { ArrowRight, BookOpen, Award, Users, CheckCircle } from 'lucide-react';

export default function Hero({ language, translations }) {
  const t = translations[language].hero;

  const stats = [
    { icon: <BookOpen className="w-5 h-5 text-itpark-dark" />, num: "15+", label: t.statCourses },
    { icon: <Users className="w-5 h-5 text-itpark-dark" />, num: "7", label: t.statMentors },
    { icon: <CheckCircle className="w-5 h-5 text-itpark-dark" />, num: "100%", label: t.statQuality },
    { icon: <Award className="w-5 h-5 text-itpark-dark" />, num: "2", label: t.statCertificates }
  ];

  return (
    <section className="relative overflow-hidden pt-4 pb-12 sm:pt-12 sm:pb-20 lg:pt-20 lg:pb-32 bg-white">
      
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[31.25rem] h-[31.25rem] bg-itpark/5 rounded-full blur-[7.5rem] pointer-events-none z-0" />
      <div className="absolute top-10 right-10 w-[18.75rem] h-[18.75rem] bg-itpark/5 rounded-full blur-[5rem] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-5 sm:gap-y-8 lg:gap-x-8 lg:gap-y-8 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 space-y-3 sm:space-y-6 text-left sm:text-center lg:text-left">
            
            {/* Tagline */}
            <div className="inline-flex items-center space-x-2 bg-itpark/10 border border-itpark/20 rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-itpark-dark sm:mx-auto lg:mx-0">
              <span className="w-2 h-2 bg-itpark rounded-full animate-pulse"></span>
              <span>{t.tagline}</span>
            </div>

            {/* Title */}
            <h1 className="text-[1.75rem] leading-[1.15] sm:text-5xl lg:text-6xl font-extrabold tracking-tight sm:leading-tight">
              <span className="block text-slate-900">{t.titleStart}</span>
              <span className="block text-itpark-dark mt-0.5 sm:mt-1">{t.titleEnd}</span>
            </h1>

            {/* Subtext */}
            <p className="text-xs sm:text-lg text-slate-655 text-slate-600 max-w-2xl sm:mx-auto lg:mx-0 leading-relaxed">
              {t.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-4 pt-1 sm:pt-4">
              <a
                href="#contact"
                className="w-full sm:w-auto text-center bg-itpark hover:bg-itpark-dark text-white font-bold px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base rounded-xl shadow-lg shadow-itpark/10 hover:shadow-itpark/30 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>{t.btnPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#courses"
                className="w-full sm:w-auto text-center bg-slate-100 border border-slate-200 hover:border-slate-300 hover:bg-slate-200/50 text-slate-700 font-semibold px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base rounded-xl transition-all duration-200"
              >
                {t.btnSecondary}
              </a>
            </div>

          </div>

          {/* Graphical/Image Section */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 relative flex justify-center w-full">
            <div className="relative w-full max-w-lg h-[12rem] sm:h-[20rem] lg:h-[25rem] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/80 shadow-xl flex items-center justify-center bg-slate-100 group">
              
              {/* Background Building Image */}
              <img 
                src="/itpark-building.webp" 
                alt="IT Park Xorazm Building" 
                className="absolute inset-0 w-full h-full object-cover opacity-95 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-black/10" />
              
              {/* Kichik dumaloq active card (Small rounded active indicator in the corner) */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 flex items-center space-x-2 shadow-lg z-10 select-none animate-pulse">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[0.625rem] uppercase tracking-wider text-slate-700 font-bold">Active</span>
              </div>

            </div>
          </div>

          {/* Quote block inspired by original website */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 pt-4 sm:pt-6 lg:pt-8 border-t border-slate-100 max-w-xl sm:mx-auto lg:mx-0 text-left">
            <p className="text-xs italic text-slate-500 mb-1">
              "Har bir darajadagi rahbarlar raqamlashtirish masalasini kundalik vazifasi sifatida belgilab olib, uni tubdan, asoslaridan boshlab chuqur o'rganishi zarur"
            </p>
            <p className="text-xs font-bold text-slate-700">— Shavkat Mirziyoyev</p>
          </div>

        </div>

        {/* Stats Section */}
        <div className="mt-10 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-[#F0F2F5]/80 hover:bg-white border border-slate-200/50 hover:border-itpark/30 rounded-3xl p-6 text-center flex flex-col items-center shadow-xs transition-all duration-350 ease-out hover:shadow-xl hover:shadow-itpark/5 hover:-translate-y-1.5"
            >
              {/* Subtle hover background accent glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-itpark/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-350 pointer-events-none"></div>

              {/* Icon Container with custom badge style */}
              <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center mb-4 shadow-sm transition-all duration-350 ease-out group-hover:scale-110 group-hover:rotate-3 group-hover:border-itpark/20 group-hover:shadow-md">
                {item.icon}
              </div>

              {/* Big bold number */}
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight transition-transform duration-300 group-hover:scale-[1.02]">
                {item.num}
              </div>

              {/* Modern uppercase typography label */}
              <div className="text-[0.6875rem] sm:text-xs text-slate-500 mt-2 uppercase tracking-widest font-bold leading-relaxed max-w-[10rem] group-hover:text-slate-800 transition-colors duration-350">
                {item.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
