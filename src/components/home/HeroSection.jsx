import { Link } from "react-router-dom";
import {
  ArrowRight,
  Gavel,
  ShieldCheck,
  Truck,
  MessageCircle,
} from "lucide-react";

// Imagen de fondo fija (podés cambiar la ruta aquí si querés probar otra imagen de /public)
const HERO_BG_IMAGE = "/hero-bg.webp";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-zinc-950 text-white overflow-hidden border-b border-zinc-800/80 min-h-[480px] sm:min-h-[560px] lg:min-h-[600px] flex items-center justify-center">
      
      {/* ── IMAGEN DE FONDO (PARALLAX EN DESKTOP, FLUIDA Y ADAPTADA EN MOBILE) ── */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat bg-scroll sm:bg-fixed scale-105"
        style={{ backgroundImage: `url('${HERO_BG_IMAGE}')` }}
      />

      {/* ── OVERLAY OSCURO CON DEGRADADO PARA MÁXIMA LEGIBILIDAD ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-zinc-950/85 to-zinc-950/95 backdrop-blur-[1px]" />

      {/* ── ILUMINACIÓN AMBIENTAL NARANJA SUTIL ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[600px] h-[280px] sm:h-[400px] bg-orange-600/15 rounded-full blur-[120px] pointer-events-none" />

      {/* ── CONTENIDO PRINCIPAL 100% CENTRADO Y RESPONSIVE ── */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 flex flex-col items-center text-center">
        
        {/* Badge / Pill Superior */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-orange-500/40 bg-orange-500/10 text-orange-400 text-[10px] sm:text-xs font-black uppercase tracking-wider mb-3 sm:mb-4 shadow-sm backdrop-blur-md">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-orange-500 animate-pulse" />
          <span>Subastas en vivo y venta directa</span>
        </div>

        {/* Título Principal H1 Adaptativo */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] sm:leading-[1.12] mb-3 sm:mb-4 text-white max-w-xs sm:max-w-3xl">
          Las mejores{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500">
            oportunidades,
          </span>
          <br className="hidden sm:inline" /> en un solo lugar.
        </h1>

        {/* Subtítulo / Bajada Descriptiva */}
        <p className="text-zinc-300 text-xs sm:text-base lg:text-lg leading-relaxed max-w-xs sm:max-w-2xl mb-6 sm:mb-8 font-medium">
          Subastas locales, artículos nuevos y usados con garantía total. Envíos a todo Uruguay o retiro en Durazno.
        </p>

        {/* ── BLOQUE DE BOTONES CENTRADOS (100% ANCHO EN MOBILE, CALIBRADOS) ── */}
        <div className="w-full max-w-sm sm:max-w-md flex flex-col items-center gap-2.5 sm:gap-3.5">
          
          {/* Botón Principal: Unirme al Grupo de WhatsApp */}
          <a
            href="https://chat.whatsapp.com/BSnSdwa9CSQHWR2BM1HkHA"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm uppercase tracking-wider py-3 sm:py-3.5 px-4 sm:px-7 rounded-xl shadow-lg shadow-emerald-950/40 border border-emerald-400/30 transition-all hover:scale-[1.01] active:scale-95 group"
          >
            <MessageCircle size={17} className="text-emerald-200 group-hover:scale-110 transition-transform shrink-0" />
            <span className="truncate">Unirme al grupo de WhatsApp</span>
          </a>

          {/* Dos Botones Secundarios: VER CATÁLOGOS y VENDER */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full">
            <Link
              to="/catalogo"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 hover:from-orange-600 hover:to-orange-700 text-white font-black text-[11px] sm:text-xs md:text-sm uppercase tracking-wider py-3 sm:py-3.5 px-2 sm:px-6 rounded-xl shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.01] active:scale-95 text-center"
            >
              <span className="truncate">VER CATÁLOGOS</span>
              <ArrowRight size={14} className="shrink-0 hidden xs:inline" />
            </Link>

            <Link
              to="/vender"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/40 font-black text-[11px] sm:text-xs md:text-sm uppercase tracking-wider py-3 sm:py-3.5 px-2 sm:px-6 rounded-xl backdrop-blur-sm transition-all hover:scale-[1.01] active:scale-95 text-center"
            >
              <span className="truncate">VENDER</span>
            </Link>
          </div>

        </div>

        {/* ── MICRO-BADGES DE CONFIANZA CALIBRADOS (GRID 3 COLUMNAS LIMPIO EN MOBILE) ── */}
        <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/10 w-full max-w-sm sm:max-w-xl">
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] sm:text-xs font-bold text-zinc-400">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
              <div className="w-6 h-6 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                <Gavel size={12} />
              </div>
              <span className="leading-tight">Remates Semanales</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
              <div className="w-6 h-6 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                <ShieldCheck size={12} />
              </div>
              <span className="leading-tight">100% Verificado</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
              <div className="w-6 h-6 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                <Truck size={12} />
              </div>
              <span className="leading-tight">Envíos a todo el país</span>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
