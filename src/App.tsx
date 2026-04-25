/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Building2, 
  Target, 
  TrendingUp, 
  ShieldCheck, 
  Clock, 
  Smartphone, 
  ChevronRight, 
  ChevronLeft,
  ArrowRight,
  Menu,
  X,
  Play
} from 'lucide-react';

// --- Types ---
interface Step {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  content: string;
  imageBefore?: string;
  imageAfter?: string;
  videoUrl?: string;
  highlights: string[];
}

// --- Components ---
function VideoPlayer({ youtubeUrl }: { youtubeUrl: string }) {
  const videoId = youtubeUrl.includes('v=') 
    ? youtubeUrl.split('v=')[1]?.split('&')[0] 
    : youtubeUrl.split('/').pop()?.split('?')[0] || "PKgSMy3zefs";
  
  return (
    <div className="w-full max-w-5xl aspect-video rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] border-8 border-white shrink-0 bg-slate-900 relative">
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&loop=1&playlist=${videoId}&controls=1&showinfo=0&rel=0&modestbranding=1`}
        title="TIRANTE Presentation"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
      {/* Red Dot / REC Indicator */}
      <div className="absolute top-6 left-6 flex items-center gap-3 bg-red-600/90 px-3 py-1 rounded-full shadow-lg backdrop-blur-sm">
        <div className="size-2 bg-white rounded-full animate-ping" />
        <span className="text-[9px] font-black tracking-[0.2em] text-white uppercase italic">STREAMING REC</span>
      </div>
    </div>
  );
}

// --- Constants ---
const VIDEO_STAGE_BG = "input_file_8.png";
const MAIN_VIDEO_URL = "https://www.youtube.com/watch?v=PKgSMy3zefs";

const STEPS: Step[] = [
  {
    id: 1,
    title: "Presentación",
    subtitle: "El Reflejo de los Consorcios Actuales",
    description: "Diego Ariel Tirante - Martillero y Corredor Público (UES21)",
    content: "Análisis práctico del Consorcio El Espinillo. Un edificio con potencial estancado por gestión ineficiente y conflictos vecinales.",
    videoUrl: MAIN_VIDEO_URL,
    imageBefore: "input_file_7.png",
    imageAfter: "input_file_8.png",
    highlights: ["Gestión Humana", "Transparencia", "Compromiso UES21"]
  },
  {
    id: 2,
    title: "Diagnóstico",
    subtitle: "Crisis de Identidad y Abandono",
    description: "40 años de antigüedad sin modernización",
    content: "Morosidad extrema, ascensores obsoletos y riesgos eléctricos. Un espacio de calma convertido en foco de conflictos constantes.",
    videoUrl: MAIN_VIDEO_URL,
    imageBefore: "input_file_4.png",
    imageAfter: "input_file_3.png",
    highlights: ["Morosidad Crítica", "Obsolescencia Técnica", "Riesgo Patrimonial"]
  },
  {
    id: 3,
    title: "Plan de Acción",
    subtitle: "Estrategia de Intervención Inmediata",
    description: "3 Pilares hacia la Excelencia",
    content: "Reestructuración de servicios, plan de modernización técnica y gestión activa de cobranzas para recuperar la paz del consorcista cumplidor.",
    videoUrl: MAIN_VIDEO_URL,
    imageBefore: "input_file_1.png",
    imageAfter: "input_file_0.png",
    highlights: ["Portería Profesional", "Seguridad Eléctrica", "Cobranza Ejecutiva"]
  },
  {
    id: 4,
    title: "Visión 2046",
    subtitle: "Digitalización y Transparencia Total",
    description: "El futuro de Administración TIRANTE®",
    content: "Transformar El Espinillo en un edificio inteligente. Digitalización asamblearia y cumplimiento estricto de normativas de seguridad de Córdoba.",
    videoUrl: MAIN_VIDEO_URL,
    imageBefore: "input_file_5.png",
    imageAfter: "input_file_6.png",
    highlights: ["Asambleas Digitales", "Valor de Mercado", "Innovación TIRANTE"]
  }
];

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // All images for the "reel" gallery
  const ALL_IMAGES = [
    "input_file_2.png",
    "input_file_0.png",
    "input_file_1.png",
    "input_file_3.png",
    "input_file_4.png",
    "input_file_5.png",
    "input_file_6.png",
    "input_file_7.png",
    "input_file_8.png",
    "input_file_9.png"
  ];
  
  const nextStep = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const openGallery = (img: string) => {
    const idx = ALL_IMAGES.indexOf(img);
    setGalleryIndex(idx !== -1 ? idx : 0);
    setSelectedImage(img);
  };

  const nextImage = (e: MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (galleryIndex + 1) % ALL_IMAGES.length;
    setGalleryIndex(nextIdx);
    setSelectedImage(ALL_IMAGES[nextIdx]);
  };

  const prevImage = (e: MouseEvent) => {
    e.stopPropagation();
    const prevIdx = (galleryIndex - 1 + ALL_IMAGES.length) % ALL_IMAGES.length;
    setGalleryIndex(prevIdx);
    setSelectedImage(ALL_IMAGES[prevIdx]);
  };

  const getImageTitle = (path: string) => {
    const titles: Record<string, string> = {
      "input_file_0.png": "Terraza y Maquinarias - Estado Crítico",
      "input_file_1.png": "Ascensor Antiguo - Planta Baja",
      "input_file_2.png": "Fachada Edificio El Espinillo",
      "input_file_3.png": "Hall Central - Propuesta de Modernización",
      "input_file_4.png": "Hall Central - Estado de Abandono y Humedad",
      "input_file_5.png": "Tablero Eléctrico General Obsoleto",
      "input_file_6.png": "Nuevo Tablero Eléctrico - Seguridad Total",
      "input_file_7.png": "Oficina Elías José Rescaldani - Gestión Tradicional",
      "input_file_8.png": "Oficina TIRANTE® - Innovación y Transparencia",
      "input_file_9.png": "Detalle de Obras y Mejoras"
    };
    return titles[path] || path.replace('.png', '').replace('.jpg', '').replace(/_/g, ' ').toUpperCase();
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 font-sans overflow-hidden">
      {/* Top Navigation / Brand Bar */}
      <header className="h-16 bg-brand-primary flex items-center justify-between px-8 border-b border-white/10 shrink-0 z-50 shadow-lg shadow-brand-primary/20">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-brand-accent flex items-center justify-center rounded-xl shadow-[0_0_15px_rgba(251,191,36,0.5)]">
            <Building2 className="text-brand-primary size-6" />
          </div>
          <div>
            <h1 className="text-white font-black text-xl leading-tight uppercase tracking-widest italic">
              TIRANTE<span className="text-brand-accent">®</span>
            </h1>
            <p className="text-white/60 text-[10px] uppercase font-black tracking-widest">
              Administración de Consorcios Moderna
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="text-right hidden sm:block">
            <p className="text-white text-xs font-black uppercase tracking-wider">Diego Ariel Tirante</p>
            <p className="text-brand-accent text-[10px] uppercase font-black tracking-tighter">Universidad Siglo 21 | Innovación</p>
          </div>
          <div className="h-8 w-[1px] bg-white/20 hidden sm:block"></div>
          <div className="bg-gradient-to-r from-pink-500 to-orange-500 border border-white/30 px-4 py-1.5 rounded-full text-white text-[11px] font-black tracking-wider animate-pulse shadow-lg shadow-pink-500/30">
            TV STREAMING MODE
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar: Step Sequence */}
        <aside className="w-80 bg-white border-r border-slate-200 p-6 flex flex-col shrink-0 overflow-y-auto">
          <div className="mb-8">
            <h3 className="text-brand-primary/40 text-[11px] font-black uppercase tracking-widest mb-6 px-2">
              Flujo de la Presentación
            </h3>
            <nav className="space-y-4">
              {STEPS.map((step, idx) => (
                <button 
                  key={step.id}
                  onClick={() => setCurrentStep(idx)}
                  className={`w-full text-left flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                    currentStep === idx 
                      ? 'bg-brand-primary text-white shadow-xl shadow-brand-primary/30 scale-[1.02]' 
                      : 'hover:bg-slate-100'
                  }`}
                >
                  {currentStep === idx && (
                    <motion.div 
                      layoutId="active-pill"
                      className="absolute inset-0 bg-gradient-to-r from-brand-primary to-orange-600 -z-10" 
                    />
                  )}
                  <span className={`font-black text-xs mt-1 transition-colors ${
                    currentStep === idx ? 'text-brand-accent' : 'text-slate-300'
                  }`}>
                    0{step.id}
                  </span>
                  <div>
                    <p className={`font-bold text-sm transition-colors ${
                      currentStep === idx ? 'text-white' : 'text-slate-600'
                    }`}>
                      {step.title}
                    </p>
                    <p className={`text-[10px] uppercase tracking-wide font-black transition-colors ${
                      currentStep === idx ? 'text-white/60' : 'text-slate-400'
                    }`}>
                      {step.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </nav>
          </div>
          
          <div className="mt-auto p-6 bg-gradient-to-br from-brand-primary to-red-950 rounded-3xl text-center shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12" />
             <p className="text-white/40 text-[10px] uppercase font-black tracking-widest mb-1">
               {currentStep === STEPS.length - 1 ? '¡Meta Alzada!' : 'Siguiente Módulo'}
             </p>
             <p className="text-white font-black text-sm mb-6 line-clamp-1">
               {currentStep === STEPS.length - 1 ? 'Éxito en Gestión' : STEPS[currentStep + 1].subtitle}
             </p>
             <button 
               onClick={nextStep}
               disabled={currentStep === STEPS.length - 1}
               className="w-full bg-brand-accent hover:bg-white hover:text-brand-primary disabled:opacity-30 text-brand-primary font-black text-xs py-4 rounded-xl uppercase tracking-widest transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2"
             >
               Continuar <ArrowRight size={14} />
             </button>
          </div>
        </aside>

        {/* Main Stage */}
        <main className="flex-1 flex flex-col bg-slate-100 p-8 pt-4 overflow-y-auto relative">
           {/* Background Overlay (Reception) */}
           <div className="absolute inset-0 opacity-10 grayscale pointer-events-none overflow-hidden">
             <img 
               src={VIDEO_STAGE_BG} 
               referrerPolicy="no-referrer"
               className="w-full h-full object-cover"
               alt="Background" 
             />
           </div>

           {/* Brand Watermark Overlay */}
           <div className="absolute top-12 right-12 text-slate-200 select-none text-right hidden lg:block italic pointer-events-none">
              <h4 className="text-5xl font-black tracking-tighter uppercase opacity-5">CALIDAD TOTAL</h4>
              <h4 className="text-8xl font-black tracking-widest -mt-6 text-brand-primary/5 uppercase">TIRANTE</h4>
           </div>

          <section className="flex-1 flex flex-col items-center gap-10 relative z-10">
            {/* Persistent Video Player at the Top */}
            <div className="w-full flex justify-center">
               <VideoPlayer youtubeUrl={MAIN_VIDEO_URL} />
            </div>

            {/* Dynamic Step Content Below Video */}
            <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="bg-brand-primary text-brand-accent px-4 py-2 text-[11px] font-black rounded-full mb-6 inline-block uppercase tracking-widest shadow-xl shadow-brand-primary/20">
                      MÓDULO 0{STEPS[currentStep].id}
                    </span>
                    <h2 className="text-brand-primary text-5xl font-black mb-6 leading-[0.9] tracking-tight italic">
                      {STEPS[currentStep].subtitle}
                    </h2>
                    <p className="text-slate-800 text-2xl font-medium leading-relaxed border-l-8 border-brand-accent pl-8 bg-white p-8 rounded-r-[3rem] shadow-2xl shadow-slate-200/50">
                      {STEPS[currentStep].content}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Sidebar Highlights */}
              <div className="flex flex-col gap-6">
                <h4 className="text-[11px] font-black text-brand-primary/30 uppercase tracking-widest pl-2">Factores de Impacto</h4>
                <div className="space-y-4">
                  {STEPS[currentStep].highlights.map((h, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 bg-white p-5 rounded-[2rem] border border-slate-100 shadow-lg"
                    >
                      <div className="size-12 bg-brand-primary rounded-2xl flex items-center justify-center text-brand-accent shadow-xl shadow-brand-primary/20">
                        <ShieldCheck size={24} />
                      </div>
                      <span className="text-[13px] text-brand-primary font-black uppercase tracking-tight">{h}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Infographic Stats Row */}
            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
               {/* Mora Card */}
              <div className="bg-white rounded-[3rem] p-8 shadow-2xl border border-slate-100 flex flex-col justify-between group">
                <div className="flex items-center justify-between mb-8">
                  <p className="text-slate-400 font-black text-[13px] uppercase tracking-wider">Índice de Mora</p>
                  <div className="flex items-center gap-2 bg-red-50 px-3 py-1 rounded-full border border-red-100">
                    <TrendingUp className="size-4 text-red-600" strokeWidth={3} />
                    <span className="text-red-700 font-black text-sm">+42.5%</span>
                  </div>
                </div>
                <div className="flex items-end gap-6 px-4 my-4">
                  <div className="flex-1 h-24 bg-slate-50 rounded-2xl flex flex-col justify-end overflow-hidden group/bar transition-all hover:bg-slate-100">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: "85%" }}
                      className="bg-red-500/40 group-hover/bar:bg-red-500/60 transition-colors" 
                    />
                    <div className="p-2 text-[10px] font-black bg-slate-100/50 uppercase text-slate-400 text-center tracking-widest">OBSOLETOS</div>
                  </div>
                  <div className="flex-1 h-24 bg-emerald-50 rounded-2xl flex flex-col justify-end overflow-hidden group/bar-pro border border-emerald-100 hover:bg-emerald-100 transition-all">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: "15%" }}
                      className="bg-emerald-500/50 group-hover/bar-pro:bg-emerald-500/70 transition-colors" 
                    />
                    <div className="p-2 text-[10px] font-black bg-emerald-100/50 uppercase text-emerald-900 text-center tracking-widest italic font-black">TIRANTE®</div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 uppercase tracking-tighter text-center pt-4">Gobernanza de Activos • <span className="font-bold text-emerald-600 underline">Meta 2026</span></p>
              </div>

              {/* Infrastructure Comparison */}
              <div className="bg-white rounded-[3rem] p-8 shadow-2xl border border-slate-100 flex flex-col">
                <p className="text-slate-400 font-black text-[13px] uppercase tracking-wider mb-8">Evolución de Planta</p>
                <div className="flex-1 grid grid-cols-2 gap-5">
                  <button 
                    onClick={() => openGallery(STEPS[currentStep].imageBefore || 'input_file_7.png')}
                    className="group rounded-[2rem] overflow-hidden relative aspect-square border-2 border-slate-100"
                  >
                    <img 
                      src={STEPS[currentStep].imageBefore || 'input_file_7.png'} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                      alt="Old" 
                    />
                    <p className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/80 text-[10px] text-white px-4 py-1.5 rounded-full font-black uppercase tracking-widest backdrop-blur-md">Tradicional</p>
                  </button>
                  <button 
                    onClick={() => openGallery(STEPS[currentStep].imageAfter)}
                    className="group rounded-[2rem] overflow-hidden relative aspect-square border-2 border-brand-accent shadow-lg shadow-brand-accent/20"
                  >
                    <img 
                      src={STEPS[currentStep].imageAfter} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      alt="Proposed" 
                    />
                    <p className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-brand-primary text-brand-accent text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest italic shadow-xl">TIRANTE®</p>
                  </button>
                </div>
              </div>

              {/* Siglo 21 Excellence Score */}
              <div className="bg-white rounded-[3rem] p-8 shadow-2xl border border-slate-100 flex flex-col justify-between group hover:bg-brand-primary transition-all duration-500 overflow-hidden relative">
                <div className="absolute -bottom-10 -right-10 text-[120px] font-black text-slate-100/10 group-hover:text-white/5 transition-colors">21</div>
                <div className="flex items-center gap-6 relative z-10 mb-8">
                  <div className="h-20 w-20 bg-gradient-to-br from-brand-primary to-orange-900 rounded-[2rem] flex items-center justify-center text-brand-accent font-black text-3xl group-hover:from-brand-accent group-hover:to-orange-400 group-hover:text-brand-primary transition-all duration-500 shadow-2xl shadow-brand-primary/20 group-hover:shadow-brand-accent/40">
                    21
                  </div>
                  <div>
                    <p className="text-slate-900 font-black text-2xl uppercase tracking-tight leading-none mb-1 group-hover:text-white transition-colors italic">SIGLO 21</p>
                    <p className="text-slate-400 text-[12px] uppercase font-bold tracking-widest group-hover:text-white/60 transition-colors">Acreditación Académica</p>
                  </div>
                </div>
                <div className="space-y-5 relative z-10">
                  <div className="flex justify-between items-center text-[12px] font-black uppercase tracking-widest">
                    <span className="text-slate-400 group-hover:text-white/70 transition-colors">Factor de Innovación</span>
                    <span className="text-slate-900 group-hover:text-brand-accent transition-colors">92%</span>
                  </div>
                  <div className="w-full h-4 bg-slate-100 group-hover:bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "92%" }}
                      className="h-full bg-gradient-to-r from-brand-primary to-orange-700 group-hover:from-brand-accent group-hover:to-orange-400 rounded-full shadow-[0_0_20px_#fbbf24] transition-all duration-500" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Bottom Status Footer */}
      <footer className="h-10 bg-slate-300 flex items-center justify-between px-10 shrink-0 z-50 border-t border-slate-400/20">
        <p className="text-brand-primary/50 text-[10px] font-black tracking-[0.3em] uppercase italic">
          Admin Tech Suite v8.5.2 • TIRANTE® Corporate Solutions
        </p>
        <div className="flex items-center gap-8">
           <div className="flex items-center gap-3">
             <div className="h-2 w-2 bg-brand-success rounded-full animate-ping shrink-0 shadow-[0_0_10px_#10b981]"></div>
             <span className="text-brand-primary text-[10px] font-black uppercase tracking-widest italic">Live Signal • Estación Córdoba Master</span>
           </div>
           <div className="h-5 w-px bg-slate-400/40"></div>
           <span className="text-brand-primary/80 text-[10px] font-mono font-bold tracking-widest">MÓDULO 0{currentStep + 1} ACTIVO</span>
        </div>
      </footer>

      {/* Full-Screen Image Reel / Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-brand-primary/95 backdrop-blur-2xl flex flex-col items-center justify-center p-8 lg:p-20 cursor-zoom-out"
          >
            <div className="absolute top-8 right-8 flex items-center gap-4">
              <span className="text-white/40 font-mono text-sm uppercase tracking-widest">Digital Archive • TIRANTE-2026</span>
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
                className="bg-white/10 hover:bg-white/20 p-4 rounded-full text-white transition-all border border-white/10"
              >
                <X size={32} />
              </button>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute inset-x-8 flex justify-between items-center z-10">
              <button 
                onClick={prevImage}
                className="p-6 rounded-full bg-white/5 hover:bg-brand-accent hover:text-brand-primary text-white transition-all border border-white/10 backdrop-blur-md shadow-2xl"
              >
                <ChevronLeft size={48} strokeWidth={3} />
              </button>
              <button 
                onClick={nextImage}
                className="p-6 rounded-full bg-white/5 hover:bg-brand-accent hover:text-brand-primary text-white transition-all border border-white/10 backdrop-blur-md shadow-2xl"
              >
                <ChevronRight size={48} strokeWidth={3} />
              </button>
            </div>

            <motion.div 
              layoutId={selectedImage}
              className="relative w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[85vh] object-contain rounded-3xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] border-4 border-white/10" 
                alt="Reel view"
              />
              
              <div className="mt-12 text-center">
                 <h4 className="text-4xl font-black text-white italic tracking-tighter mb-4">
                   {getImageTitle(selectedImage)}
                 </h4>
                 <div className="flex items-center justify-center gap-3">
                   {ALL_IMAGES.map((_, idx) => (
                     <div 
                      key={idx} 
                      className={`h-2.5 rounded-full transition-all duration-500 ${galleryIndex === idx ? 'w-12 bg-brand-accent shadow-[0_0_15px_#fbbf24]' : 'w-2.5 bg-white/20'}`} 
                     />
                   ))}
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.85); }
        }
        .animate-blink {
          animation: blink 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

