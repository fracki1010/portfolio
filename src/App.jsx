import "./App.css";
import profile from "./assets/profile.png";
import corporeSanoDashboard from "./assets/corpore-sano/dashboard.webp";
import corporeSanoPagos from "./assets/corpore-sano/pagos.webp";
import corporeSanoClientes from "./assets/corpore-sano/clientes.webp";
import corporeSanoPerfil from "./assets/corpore-sano/perfil-cliente.webp";
import corporeSanoConfiguracion from "./assets/corpore-sano/configuracion.webp";
import padelCalendario from "./assets/padel-proactive/panel-calendario.webp";
import padelPanel from "./assets/padel-proactive/panel-turnos.png";
import padelClientes from "./assets/padel-proactive/clientes.png";
import padelConfiguracion from "./assets/padel-proactive/configuracion.png";
import padelSenas from "./assets/padel-proactive/senas-pagos.png";
import padelTorneo from "./assets/padel-proactive/torneo-detalle.png";
import fintResumen from "./assets/fint-suite/resumen.webp";
import fintCatalogo from "./assets/fint-suite/catalogo-articulos.png";
import fintOrdenes from "./assets/fint-suite/ordenes-compra.webp";
import fintMovimientos from "./assets/fint-suite/movimientos.png";
import fintMenu from "./assets/fint-suite/menu.png";
import padexaTurnos from "./assets/padexa-gestion/turnos.png";
import padexaDetalle from "./assets/padexa-gestion/detalle-turno.png";
import padexaJugadores from "./assets/padexa-gestion/jugadores.png";
import padexaInventario from "./assets/padexa-gestion/inventario.png";
import padexaCajas from "./assets/padexa-gestion/cajas.png";
import mecaniqarPanel from "./assets/mecaniqar/panel.png";
import mecaniqarOrdenes from "./assets/mecaniqar/ordenes.png";
import mecaniqarVehiculo from "./assets/mecaniqar/vehiculo.webp";
import mecaniqarClientes from "./assets/mecaniqar/clientes.png";
import project2 from "./assets/project2.png";
import { motion, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { 
  FaLinkedin, FaReact, FaJava, FaJs,
  FaNodeJs, FaGithub, FaPython 
} from "react-icons/fa";
import { 
  SiExpress, SiMongodb, SiTypescript, SiExpo, SiNestjs 
} from "react-icons/si";
import { TbBrandFlutter } from "react-icons/tb";
import { TailwindIcon } from './components/TailwindIcon.jsx';
import { Mail, MapPin, Briefcase, Sparkles, Send, Code2, Bot, Brain, Database, ExternalLink, ArrowUp, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const scrollUpVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 20
    }
  }
};

function AnimatedSection({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.div
      ref={ref}
      variants={scrollUpVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const projects = [
  {
    title: "Padel Proactive",
    description: "Plataforma de turnos para una cancha de pádel con chatbot de WhatsApp. El backend API y el worker de WhatsApp son servicios separados, comunicados por colas en Redis.",
    images: [padelCalendario, padelPanel, padelSenas, padelConfiguracion, padelClientes, padelTorneo],
    alts: ["Calendario de turnos de Padel Proactive", "Panel de turnos del día de Padel Proactive", "Pantalla de señas y pagos de Padel Proactive", "Configuración de WhatsApp de Padel Proactive", "Gestión de clientes de Padel Proactive", "Detalle de un torneo en Padel Proactive"],
    tech: ["React", "Express", "MongoDB", "Redis", "BullMQ", "Docker", "IA"],
    link: null
  },
  {
    title: "Gimnasio Corpore Sano",
    description: "Plataforma de gestión de gimnasio con control de usuarios, pagos, deudas y horarios, con un chatbot con ia.",
    images: [corporeSanoDashboard, corporeSanoPagos, corporeSanoClientes, corporeSanoPerfil, corporeSanoConfiguracion],
    alts: ["Dashboard del gimnasio Corpore Sano", "Pagos del gimnasio Corpore Sano", "Listado de clientes de Corpore Sano", "Perfil de cliente en Corpore Sano", "Configuración de Corpore Sano"],
    tech: ["React", "Tailwind", "Node.js", "IA", "MongoDB", "Typescript", "Firebase"],
    link: "https://corporesano-app.web.app/clients"
  },
  {
    title: "Click Market",
    description: "App móvil para compra de productos en supermercados.",
    images: [project2],
    alts: ["Catálogo de productos de Click Market"],
    tech: ["React", "Firebase", "Typescript", "Node.js", "MongoDB", "Tailwind"],
    link: "#"
  },
  {
    title: "Fint Suite",
    description: "Plataforma de gestión comercial y financiera con compras, ventas, stock, tesorería y cuentas corrientes, con bot de WhatsApp y IA.",
    images: [fintResumen, fintCatalogo, fintOrdenes, fintMovimientos, fintMenu],
    alts: ["Resumen comercial de Fint Suite", "Catálogo de artículos de Fint Suite", "Órdenes de compra en Fint Suite", "Movimientos de stock en Fint Suite", "Menú de navegación de Fint Suite"],
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Node.js", "Express", "MongoDB", "Capacitor"],
    link: "https://fint-guard.web.app/"
  },
  {
    title: "Padexa Gestión",
    description: "Gestión de un club de pádel: turnos por cancha y fecha, división de pagos por pareja, cantina, inventario con alertas de stock bajo, cajas y deudas de jugadores.",
    images: [padexaTurnos, padexaDetalle, padexaJugadores, padexaInventario, padexaCajas],
    alts: ["Turnos del día en Padexa Gestión", "Detalle de un turno en Padexa Gestión", "Jugadores con deudas en Padexa Gestión", "Inventario en Padexa Gestión", "Cajas en Padexa Gestión"],
    tech: ["React", "Vite", "Zustand", "React Query", "Firebase", "Express", "MongoDB", "PWA"],
    link: "https://padexa-gestion.web.app/"
  },
  {
    title: "Mecaniqar",
    description: "Gestión de taller mecánico: órdenes de trabajo con diagnóstico y estado, clientes con sus vehículos y fotos de cada auto.",
    images: [mecaniqarPanel, mecaniqarOrdenes, mecaniqarVehiculo, mecaniqarClientes],
    alts: ["Panel del taller en Mecaniqar", "Órdenes de trabajo en Mecaniqar", "Ficha de vehículo en Mecaniqar", "Clientes en Mecaniqar"],
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Zustand", "React Query", "Express", "MongoDB"],
    link: "https://mecaniqar.web.app/"
  }
];

function SpecimenDialog({ project, onClose }) {
  const { images, alts = [], title, description, tech, link } = project;
  const [index, setIndex] = useState(0);
  const step = (delta) => setIndex((i) => (i + delta + images.length) % images.length);
  const altText = (i) => alts[i] ?? `${title} ${i + 1}`;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  });

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Ficha de ${title}`}
      className="fixed inset-0 z-50 bg-[#14302d]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative w-full max-w-5xl max-h-full overflow-y-auto bg-[#eef3f2] rounded-2xl border border-[#c9d6d3] grid md:grid-cols-[1.6fr_1fr]">
        <div className="relative bg-[#14302d] min-h-[16rem] md:min-h-[28rem] flex items-center justify-center p-4">
          <img
            key={index}
            src={images[index]}
            alt={altText(index)}
            className="max-h-[65vh] w-full object-contain"
          />
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label="Imagen anterior" className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#eef3f2]/20 text-[#f4f9f8] hover:bg-[#eef3f2]/35 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Imagen siguiente" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#eef3f2]/20 text-[#f4f9f8] hover:bg-[#eef3f2]/35 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
        <div className="p-5 sm:p-7 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-bold">{title}</h3>
            <button type="button" autoFocus onClick={onClose} aria-label="Cerrar ficha" className="p-2 rounded-full border border-[#c9d6d3] hover:border-[#3bb08f] transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm font-light leading-relaxed text-white/70">{description}</p>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-indigo-300 mb-2">Stack</p>
            <ul className="flex flex-wrap gap-1.5">
              {tech.map((t) => (
                <li key={t} className="px-2 py-1 text-xs rounded-md border border-[#c9d6d3] bg-white">{t}</li>
              ))}
            </ul>
          </div>
          {link && link !== "#" && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="mt-auto self-start inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2c8f78] text-[#f4f9f8] text-sm font-semibold hover:bg-[#3bb08f] transition-colors">
              Ver proyecto <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

function ProjectPlate({ project, index, onOpen }) {
  const flip = index % 2 === 1;
  const { title, description, tech, link, images } = project;
  return (
    <article className="grid md:grid-cols-12 gap-6 md:gap-10 items-center">
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Ampliar capturas de ${title}`}
        className={`md:col-span-7 ${flip ? "md:order-2" : ""} cursor-zoom-in group`}
      >
        <img
          src={images[0]}
          alt={project.alts?.[0] ?? title}
          loading="lazy"
          className="mx-auto block h-auto max-w-full max-h-[32rem] rounded-2xl transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </button>
      <div className={`md:col-span-5 flex flex-col gap-5 ${flip ? "md:order-1" : ""}`}>
        <p className="text-[10px] uppercase tracking-widest text-indigo-300 font-bold">N° {String(index + 1).padStart(2, "0")}</p>
        <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight">{title}</h3>
        <p className="text-base font-light leading-relaxed text-white/70">{description}</p>
        <ul className="flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <li key={t} className="px-2 py-1 text-xs rounded-md border border-[#c9d6d3] bg-white">{t}</li>
          ))}
        </ul>
        {link && link !== "#" && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="self-start inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
            Ver proyecto <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </article>
  );
}

function ProjectWall({ projects }) {
  const [open, setOpen] = useState(null);
  const triggerRef = useRef(null);

  const openPlate = (project) => {
    triggerRef.current = document.activeElement;
    setOpen(project);
  };

  const close = () => {
    setOpen(null);
    triggerRef.current?.focus();
  };

  return (
    <div className="max-w-7xl mx-auto w-full mt-8 sm:mt-16 px-2">
      <AnimatedSection>
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-12 sm:mb-16">
          {[
            { value: String(projects.length), label: "Proyectos destacados" },
            { value: "2024", label: "Desarrollo propio desde" },
            { value: "23", label: "Años" },
          ].map((stat) => (
            <div key={stat.label} className="border border-[#a58bff]/60 rounded-xl p-4 sm:p-6">
              <p className="text-3xl sm:text-5xl font-bold text-[#c4b5ff]">{stat.value}</p>
              <p className="mt-2 text-[10px] sm:text-xs uppercase tracking-widest text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
        <h2 className="text-5xl sm:text-7xl font-bold tracking-tight mb-12 sm:mb-20">
          Proyectos <span className="text-white/20 font-light">Destacados</span>
        </h2>
      </AnimatedSection>
      <div className="flex flex-col gap-20 sm:gap-28">
        {projects.map((project, idx) => (
          <AnimatedSection key={idx}>
            <ProjectPlate project={project} index={idx} onOpen={openPlate} />
          </AnimatedSection>
        ))}
      </div>
      {open && <SpecimenDialog project={open} onClose={close} />}
    </div>
  );
}

function SkillIcon({ icon: Icon, label, color, index = 0 }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2 group cursor-default"
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.05 }}
    >
      <Icon className={`w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 ${color} group-hover:scale-110 transition-transform group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]`} />
      <span className="text-[10px] text-white/50 md:opacity-0 md:group-hover:opacity-100 transition-opacity uppercase tracking-widest">{label}</span>
    </motion.div>
  );
}

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowScrollTop(latest > 400);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-8 lg:px-24 lg:py-16 selection:bg-indigo-500/30 relative">
      {/* Background gradient orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 -left-32 w-96 h-96 bg-indigo-600/8 rounded-full blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-cyan-600/6 rounded-full blur-3xl"
          animate={{ y: [0, -25, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl"
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 auto-rows-min md:auto-rows-[120px]"
        >
          {/* --- ROW 1: HERO --- */}
          <motion.div 
            variants={itemVariants}
            className="glass-card col-span-1 md:col-span-4 lg:col-span-4 row-span-2 md:row-span-3 p-5 sm:p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-8"
          >
            <motion.div
              className="shrink-0"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--lx", `${((e.clientX - r.left) / r.width) * 100}%`);
                  e.currentTarget.style.setProperty("--ly", `${((e.clientY - r.top) / r.height) * 100}%`);
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.setProperty("--lx", "50%");
                  e.currentTarget.style.setProperty("--ly", "30%");
                }}
                className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-48 md:h-48 rounded-2xl border border-[#c9d6d3] bg-white/70 p-2 overflow-hidden"
              >
                <img
                  src={profile}
                  alt="Foto de Franco Galdame"
                  className="w-full h-full rounded-xl object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl"
                  style={{ background: "radial-gradient(circle at var(--lx, 50%) var(--ly, 30%), rgba(59,176,143,0.38), transparent 55%)" }}
                />
              </div>
            </motion.div>
            <div className="flex-1 space-y-3 md:space-y-4 text-center md:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Hola, soy <span className="text-indigo-300">Franco</span>
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light">
                Soy <span className="text-white font-semibold">Técnico Superior en Desarrollo de Software</span> con proyectos propios desde 2024, algunos vendidos a clientes, y simulaciones de trabajo. A mis 23 años, viviendo en Mendoza, busco constantemente nuevos desafíos para crecer profesionalmente y contribuir con soluciones innovadoras.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-3 pt-1">
                <a
                  href="mailto:franconicolasgaldame@gmail.com"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/20 transition-colors active:scale-95"
                >
                  <Mail className="w-4 h-4" /> Enviar un mail
                </a>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-white/50">
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Mendoza, AR</span>
                  <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> Proyectos desde 2024</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* --- SKILLS --- */}
          <motion.div 
            variants={itemVariants}
            className="glass-card col-span-1 md:col-span-2 lg:col-span-2 row-span-4 md:row-span-5 p-5 sm:p-8 flex flex-col gap-4 sm:gap-6 bg-indigo-500/5 group"
          >
            <h3 className="text-lg sm:text-xl font-bold text-white/80 border-b border-white/5 pb-2">Tecnologías</h3>
            <div className="grid grid-cols-4 sm:grid-cols-3 gap-y-4 sm:gap-y-6 md:gap-y-10 gap-x-4 sm:gap-x-6 place-items-center grow py-2 sm:py-4">
              <SkillIcon icon={FaReact} label="React" color="text-cyan-400" index={0} />
              <SkillIcon icon={SiExpo} label="Expo" color="text-white" index={1} />
              <SkillIcon icon={SiTypescript} label="TS" color="text-blue-500" index={2} />
              <SkillIcon icon={FaNodeJs} label="Node.js" color="text-green-500" index={3} />
              <SkillIcon icon={SiNestjs} label="NestJS" color="text-red-600" index={4} />
              <SkillIcon icon={SiExpress} label="Express" color="text-white/70" index={5} />
              <SkillIcon icon={SiMongodb} label="MongoDB" color="text-emerald-500" index={6} />
              <SkillIcon icon={FaPython} label="Python" color="text-blue-400" index={7} />
              <SkillIcon icon={TbBrandFlutter} label="Flutter" color="text-sky-400" index={8} />
              <SkillIcon icon={FaJava} label="Java" color="text-red-500" index={9} />
              <SkillIcon icon={FaJs} label="JS" color="text-yellow-400" index={10} />
              <motion.div
                className="flex flex-col items-center gap-2 group cursor-default"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 11 * 0.05 }}
              >
                <TailwindIcon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] text-white/40 md:opacity-0 md:group-hover:opacity-100 transition-opacity uppercase tracking-tighter">Tailwind</span>
              </motion.div>
            </div>
          </motion.div>

          {/* --- MOTIVATION --- */}
          <motion.div 
            variants={itemVariants}
            className="glass-card col-span-1 md:col-span-2 lg:col-span-3 row-span-1 p-4 sm:p-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Enfoque</span>
            </div>
            <p className="text-base sm:text-lg text-white/90 leading-snug font-light italic">
              "Mi principal motivación es la <span className="text-indigo-400 font-medium">lógica</span> y la resolución de problemas técnicos."
            </p>
          </motion.div>

          {/* --- SOCIALS --- */}
          <motion.div 
            variants={itemVariants}
            className="glass-card col-span-1 md:col-span-1 lg:col-span-1 row-span-1 p-4 flex items-center justify-around bg-white/[0.02]"
          >
            <a href="https://github.com/fracki1010" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
              <FaGithub className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </a>
            <div className="w-px h-8 bg-white/10" />
            <a href="https://www.linkedin.com/in/franco-nicolas-galdame" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
              <FaLinkedin className="w-6 h-6 group-hover:scale-110 transition-transform text-blue-400" />
            </a>
          </motion.div>

          {/* --- STATUS --- */}
          <motion.div 
            variants={itemVariants}
            className="glass-card col-span-1 md:col-span-1 lg:col-span-1 row-span-1 p-4 flex flex-col items-center justify-center gap-1 border-emerald-500/20"
          >
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">Disponible</span>
            </div>
            <span className="text-[10px] text-white/30 uppercase tracking-tighter text-center">Open to work</span>
          </motion.div>

          {/* --- AI & BOTS --- */}
          <motion.div 
            variants={itemVariants}
            className="glass-card col-span-1 md:col-span-3 lg:col-span-3 row-span-1 p-4 sm:p-5 md:px-8 flex items-center gap-4 sm:gap-6 overflow-hidden group"
          >
            <div className="relative shrink-0">
              <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full group-hover:bg-indigo-500/40 transition-colors" />
              <Bot className="w-8 h-8 text-indigo-400 relative z-10 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="text-sm font-bold text-white/90 flex items-center gap-2">
                IA & Automatización
                <div className="flex gap-1">
                  <Brain className="w-3 h-3 text-indigo-400/50" />
                  <Database className="w-3 h-3 text-indigo-400/50" />
                </div>
              </h4>
              <p className="text-xs text-white/60 leading-relaxed max-w-sm">
                Desarrollo de <span className="text-white">bots inteligentes</span> integrados con <span className="text-white">IA</span> y conexiones robustas a <span className="text-white">bases de datos</span> para flujos de trabajo autónomos.
              </p>
            </div>
          </motion.div>

        </motion.div>

        <ProjectWall projects={projects} />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 auto-rows-min md:auto-rows-[120px]"
        >
          {/* --- PROCESS --- */}
          <AnimatedSection className="col-span-1 md:col-span-4 lg:col-span-6 mt-8 sm:mt-12 mb-2 px-2">
            <div className="flex items-end gap-3">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" />
              <h2 className="text-2xl sm:text-3xl font-bold">Cómo <span className="text-white/20 font-light">trabajo</span></h2>
            </div>
          </AnimatedSection>
          <AnimatedSection className="col-span-1 md:col-span-4 lg:col-span-6">
            <div className="glass-card grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
              <div className="p-5 sm:p-6 flex flex-col gap-2">
                <span className="text-xs font-bold text-indigo-400 tracking-widest">01</span>
                <h3 className="text-base font-semibold text-white/90">Primero el modelo, después las pantallas</h3>
                <p className="text-sm text-white/60 font-light leading-relaxed">Defino entidades y reglas de negocio (turnos, pagos, stock) antes de diseñar la interfaz.</p>
              </div>
              <div className="p-5 sm:p-6 flex flex-col gap-2">
                <span className="text-xs font-bold text-indigo-400 tracking-widest">02</span>
                <h3 className="text-base font-semibold text-white/90">Procesos pesados fuera de la API</h3>
                <p className="text-sm text-white/60 font-light leading-relaxed">Separo el trabajo lento en colas con Redis y BullMQ, para que la API responda rápido.</p>
              </div>
              <div className="p-5 sm:p-6 flex flex-col gap-2">
                <span className="text-xs font-bold text-indigo-400 tracking-widest">03</span>
                <h3 className="text-base font-semibold text-white/90">Una base, varias plataformas</h3>
                <p className="text-sm text-white/60 font-light leading-relaxed">Web, PWA y app móvil construidas sobre el mismo código base.</p>
              </div>
              <div className="p-5 sm:p-6 flex flex-col gap-2">
                <span className="text-xs font-bold text-indigo-400 tracking-widest">04</span>
                <h3 className="text-base font-semibold text-white/90">Pruebas con datos reales</h3>
                <p className="text-sm text-white/60 font-light leading-relaxed">Valido cada flujo con datos parecidos a los del cliente antes de entregar.</p>
              </div>
            </div>
          </AnimatedSection>

          {/* --- CONTACT CTA --- */}
          <AnimatedSection className="col-span-1 md:col-span-4 lg:col-span-6 mt-4">
            <div className="glass-card p-5 sm:p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 bg-gradient-to-br from-indigo-500/10 to-transparent border-indigo-500/20">
              <div className="text-center md:text-left space-y-2">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">¿Tienes un proyecto?</h3>
                <p className="text-white/50 text-base sm:text-lg">Hablemos sobre cómo puedo ayudarte a construir tu próxima plataforma.</p>
              </div>
              
              <a
                href="mailto:franconicolasgaldame@gmail.com"
                className="w-full sm:w-auto group flex items-center gap-3 sm:gap-6 p-2 pr-4 sm:pr-6 bg-white/5 rounded-full hover:bg-white/10 transition-all border border-white/5 cursor-pointer hover:border-indigo-500/30"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-indigo-500 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div className="flex flex-col text-left min-w-0">
                  <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Envíame un mail</span>
                  <span className="text-xs sm:text-sm md:text-base text-white/80 font-mono truncate">franconicolasgaldame@gmail.com</span>
                </div>
                <Send className="hidden md:block w-4 h-4 text-white/20 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>
            </div>
          </AnimatedSection>

        </motion.div>
        
        <footer className="max-w-7xl mx-auto mt-12 sm:mt-20 pb-8 sm:pb-12 flex flex-col items-center gap-4 text-white/20">
          <div className="h-px w-24 bg-white/10" />
          <p className="text-[10px] uppercase tracking-[0.4em] font-light text-center">
            Franco Galdame • Mendoza, Argentina • © 2026
          </p>
        </footer>
      </div>

      {/* Scroll to top button */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-colors shadow-lg"
        onClick={scrollToTop}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showScrollTop ? 1 : 0, y: showScrollTop ? 0 : 20 }}
        transition={{ duration: 0.2 }}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-4 h-4" />
      </motion.button>
    </div>
  );
}

export default App;
