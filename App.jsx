import React, { useState, useEffect } from 'react';
import { BookOpen, ShieldCheck, Landmark, Laptop, ExternalLink, Clock, Calendar } from 'lucide-react';

const App = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 17) return 'Selamat Tengah Hari';
    if (hour < 20) return 'Selamat Petang';
    return 'Selamat Malam';
  };

  const formatDate = (date) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('ms-MY', options);
  };

  const systems = [
    {
      id: 1,
      name: 'Insyst',
      url: 'https://sistem.iab.edu.my/insystv2/login/',
      icon: <BookOpen className="w-8 h-8 text-white" />,
      desc: 'Sistem Pengurusan Institut Aminuddin Baki',
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-700',
      shadowColor: 'shadow-blue-200'
    },
    {
      id: 2,
      name: 'HRMIS',
      url: 'https://hrmis2.eghrmis.gov.my/HRMISNET/Common/Main/Login.aspx',
      // Ikon logo HRMIS tersuai yang setia kepada imej yang diberikan
      icon: (
        <svg viewBox="0 0 100 100" className="w-14 h-14" fill="none">
          {/* Bentuk H yang dipintal berwarna kelabu/biru gelap */}
          <path d="M10,25 Q50,-10 90,25" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
          <path d="M10,75 Q50,110 90,75" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
          {/* Titik merah cerah di tengah */}
          <circle cx="50" cy="50" r="12" fill="#FF4500" />
        </svg>
      ),
      desc: 'Sistem Pengurusan Maklumat Sumber Manusia',
      color: 'bg-blue-950', // Warna biru gelap yang sepadan
      hoverColor: 'hover:bg-blue-900',
      shadowColor: 'shadow-blue-300'
    },
    {
      id: 3,
      name: 'IDMe',
      url: 'https://idme.moe.gov.my/login',
      icon: <ShieldCheck className="w-8 h-8 text-white" />,
      desc: 'Sistem Pengurusan Identiti Kementerian Pendidikan Malaysia',
      color: 'bg-indigo-600',
      hoverColor: 'hover:bg-indigo-700',
      shadowColor: 'shadow-indigo-200'
    },
    {
      id: 4,
      name: 'Cerdik',
      url: 'https://cerdik.moe.gov.my/home',
      icon: <Laptop className="w-8 h-8 text-white" />,
      desc: 'Portal Inisiatif Cerdik KPM',
      color: 'bg-emerald-600',
      hoverColor: 'hover:bg-emerald-700',
      shadowColor: 'shadow-emerald-200'
    },
    {
      id: 5,
      name: 'Maybank2u',
      url: 'https://www.maybank2u.com.my/home/m2u/common/login.do',
      icon: <Landmark className="w-8 h-8 text-white" />,
      desc: 'Perbankan Dalam Talian Maybank (MaE)',
      color: 'bg-amber-500',
      hoverColor: 'hover:bg-amber-600',
      shadowColor: 'shadow-amber-200'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-blue-200">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12 px-6 rounded-b-[2rem] shadow-xl mb-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">
              {getGreeting()}, Siti Suhaini binti Zaharin
            </h1>
            <p className="text-slate-300 text-lg">
              Pusat Akses Sehala ke Sistem Utama Anda
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-2 bg-slate-800/50 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-slate-200 font-medium">
              <Calendar className="w-5 h-5 text-blue-400" />
              <span>{formatDate(currentTime)}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-200 font-mono text-xl">
              <Clock className="w-5 h-5 text-emerald-400" />
              <span>{currentTime.toLocaleTimeString('ms-MY')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-semibold mb-8 text-slate-700 flex items-center gap-2">
          <span className="w-8 h-1 bg-blue-600 rounded-full inline-block"></span>
          Pautan Sistem Pantas
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {systems.map((system) => (
            <a 
              key={system.id}
              href={system.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-4 rounded-xl shadow-lg ${system.color} ${system.shadowColor} transition-colors duration-300`}>
                  {system.icon}
                </div>
                <div className="bg-slate-100 p-2 rounded-full text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-700 transition-colors">
                {system.name}
              </h3>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-6 h-10 line-clamp-2">
                {system.desc}
              </p>
              
              <div className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-50 text-slate-700 font-medium border border-slate-200 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300">
                Buka Sistem
              </div>
            </a>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500 text-sm mt-auto">
        <div className="max-w-6xl mx-auto px-6">
          <p>© {currentTime.getFullYear()} Portal Akses Utama. Direka untuk kemudahan akses pantas.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;