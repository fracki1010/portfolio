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
import { FaGithub, FaLinkedin, FaWhatsapp, FaReact, FaJava, FaJs, FaNodeJs, FaPython } from "react-icons/fa";
import { SiExpress, SiMongodb, SiMysql, SiPostgresql, SiTypescript, SiExpo, SiNestjs, SiSpringboot, SiFastapi } from "react-icons/si";
import { TailwindIcon } from "./components/TailwindIcon.jsx";
import { ArrowUpRight, Bot, Brain, Briefcase, Database, Mail, MapPin } from "lucide-react";

const projects = [
  {
    title: "Padel Proactive",
    description: "Plataforma de turnos para una cancha de pádel con chatbot de WhatsApp. El backend API y el worker de WhatsApp son servicios separados, comunicados por colas en Redis.",
    images: [padelCalendario, padelPanel, padelSenas, padelConfiguracion, padelClientes, padelTorneo],
    alts: ["Calendario de turnos de Padel Proactive", "Panel de turnos del día de Padel Proactive", "Pantalla de señas y pagos de Padel Proactive", "Configuración de WhatsApp de Padel Proactive", "Gestión de clientes de Padel Proactive", "Detalle de un torneo en Padel Proactive"],
    tech: ["React", "Express", "MongoDB", "Redis", "BullMQ", "Docker", "IA"],
    link: null,
  },
  {
    title: "Gimnasio Corpore Sano",
    description: "Plataforma de gestión de gimnasio con control de usuarios, pagos, deudas y horarios, con un chatbot con ia.",
    images: [corporeSanoDashboard, corporeSanoPagos, corporeSanoClientes, corporeSanoPerfil, corporeSanoConfiguracion],
    alts: ["Dashboard del gimnasio Corpore Sano", "Pagos del gimnasio Corpore Sano", "Listado de clientes de Corpore Sano", "Perfil de cliente en Corpore Sano", "Configuración de Corpore Sano"],
    tech: ["React", "Tailwind", "Node.js", "IA", "MongoDB", "Typescript", "Firebase"],
    link: "https://corporesano-app.web.app/clients",
  },
  {
    title: "Click Market",
    description: "App móvil para compra de productos en supermercados.",
    images: [project2],
    alts: ["Catálogo de productos de Click Market"],
    tech: ["React", "Firebase", "Typescript", "Node.js", "MongoDB", "Tailwind"],
    link: null,
  },
  {
    title: "Fint Suite",
    description: "Plataforma de gestión comercial y financiera con compras, ventas, stock, tesorería y cuentas corrientes, con bot de WhatsApp y IA.",
    images: [fintResumen, fintCatalogo, fintOrdenes, fintMovimientos, fintMenu],
    alts: ["Resumen comercial de Fint Suite", "Catálogo de artículos de Fint Suite", "Órdenes de compra en Fint Suite", "Movimientos de stock en Fint Suite", "Menú de navegación de Fint Suite"],
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Node.js", "Express", "MongoDB", "Capacitor"],
    link: "https://fint-guard.web.app/",
  },
  {
    title: "Padexa Gestión",
    description: "Gestión de un club de pádel: turnos por cancha y fecha, división de pagos por pareja, cantina, inventario con alertas de stock bajo, cajas y deudas de jugadores.",
    images: [padexaTurnos, padexaDetalle, padexaJugadores, padexaInventario, padexaCajas],
    alts: ["Turnos del día en Padexa Gestión", "Detalle de un turno en Padexa Gestión", "Jugadores con deudas en Padexa Gestión", "Inventario en Padexa Gestión", "Cajas en Padexa Gestión"],
    tech: ["React", "Vite", "Zustand", "React Query", "Firebase", "Express", "MongoDB", "PWA"],
    link: "https://padexa-gestion.web.app/",
  },
  {
    title: "Mecaniqar",
    description: "Gestión de taller mecánico: órdenes de trabajo con diagnóstico y estado, clientes con sus vehículos y fotos de cada auto.",
    images: [mecaniqarPanel, mecaniqarOrdenes, mecaniqarVehiculo, mecaniqarClientes],
    alts: ["Panel del taller en Mecaniqar", "Órdenes de trabajo en Mecaniqar", "Ficha de vehículo en Mecaniqar", "Clientes en Mecaniqar"],
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Zustand", "React Query", "Express", "MongoDB"],
    link: "https://mecaniqar.web.app/",
  },
];

const stack = [
  { Icon: FaReact, label: "React", color: "#61dafb" },
  { Icon: SiExpo, label: "Expo", color: "#f2f2f7" },
  { Icon: SiTypescript, label: "TS", color: "#3178c6" },
  { Icon: FaNodeJs, label: "Node.js", color: "#7fb36a" },
  { Icon: SiNestjs, label: "NestJS", color: "#e0234e" },
  { Icon: SiExpress, label: "Express", color: "#c9c9d6" },
  { Icon: SiMongodb, label: "MongoDB", color: "#4fb27a" },
  { Icon: SiPostgresql, label: "PostgreSQL", color: "#4169e1" },
  { Icon: SiMysql, label: "MySQL", color: "#4479a1" },
  { Icon: FaPython, label: "Python", color: "#4b8bbe" },
  { Icon: SiSpringboot, label: "Spring Boot", color: "#6db33f" },
  { Icon: SiFastapi, label: "FastAPI", color: "#009688" },
  { Icon: FaJava, label: "Java", color: "#e76f00" },
  { Icon: FaJs, label: "JS", color: "#f7df1e" },
  { Icon: TailwindIcon, label: "Tailwind", color: null },
];

const steps = [
  { title: "Primero el modelo, después las pantallas", text: "Defino entidades y reglas de negocio (turnos, pagos, stock) antes de diseñar la interfaz." },
  { title: "Procesos pesados fuera de la API", text: "Separo el trabajo lento en colas con Redis y BullMQ, para que la API responda rápido." },
  { title: "Una base, varias plataformas", text: "Web, PWA y app móvil construidas sobre el mismo código base." },
  { title: "Pruebas con datos reales", text: "Valido cada flujo con datos parecidos a los del cliente antes de entregar." },
];

const stats = [
  { value: "13", label: "Proyectos" },
  { value: "400+", label: "Usuarios reales" },
  { value: "7", label: "Proyectos pagados" },
  { value: "8–14", label: "Meses por entrega" },
];

const EMAIL = "franconicolasgaldame@gmail.com";
const WHATSAPP = "https://wa.me/542622517447";

function Hero() {
  return (
    <header className="grid items-end gap-12 pt-16 pb-24 md:grid-cols-[1fr_auto] md:pt-28">
      <div className="fade-up space-y-8">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9a9aab]">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Disponible · Open to work
        </p>
        <h1 className="text-6xl font-bold leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
          Hola, soy
          <br />
          <span className="text-amber-300">Franco</span>
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-[#c9c9d6]">
          <strong className="font-semibold text-white">Desarrollador de software matriculado</strong> con 6 años de experiencia. Con 13 sistemas propios desde 2024, 7 de ellos vendidos a clientes. Desarrollo <strong className="font-semibold text-white">backends, microservicios, bots con IA y sistemas de gestión</strong> publicados y en uso. Tengo 26 años y trabajo desde Mendoza, Argentina.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#9a9aab]">
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />Mendoza, AR</span>
          <span className="inline-flex items-center gap-2"><Briefcase className="h-4 w-4" />Proyectos desde 2024</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-[#0b0b10] transition-colors hover:bg-white"
          >
            <Mail className="h-4 w-4" /> Enviar un mail
          </a>
          <a
            href="https://github.com/fracki1010"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-[#c9c9d6] transition-colors hover:border-amber-300 hover:text-white"
          >
            <FaGithub className="h-5 w-5" />
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-[#c9c9d6] transition-colors hover:border-amber-300 hover:text-white"
          >
            <FaWhatsapp className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/franco-nicolas-galdame"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-[#c9c9d6] transition-colors hover:border-amber-300 hover:text-white"
          >
            <FaLinkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
      <img
        src={profile}
        alt="Foto de Franco Galdame"
        className="fade-up aspect-[4/5] w-56 rounded-[2rem] object-cover sm:w-72 lg:w-80"
      />
    </header>
  );
}

function Stats() {
  return (
    <dl className="grid grid-cols-2 border-y border-white/10 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="px-2 py-8 sm:px-6">
          <dt className="order-2 text-xs uppercase tracking-[0.2em] text-[#9a9aab]">{s.label}</dt>
          <dd className="text-4xl font-bold text-amber-300 sm:text-6xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SectionTitle({ id, eyebrow, children }) {
  return (
    <div id={id} className="mb-12 space-y-3 scroll-mt-8">
      <p className="text-xs uppercase tracking-[0.3em] text-amber-300/80">{eyebrow}</p>
      <h2 className="text-5xl font-bold tracking-tight sm:text-7xl">{children}</h2>
    </div>
  );
}

function Stack() {
  return (
    <section className="py-24">
      <SectionTitle eyebrow="Stack">Tecnologías</SectionTitle>
      <ul className="grid grid-cols-3 border-l border-t border-white/10 sm:grid-cols-4 lg:grid-cols-6">
        {stack.map(({ Icon, label, color }) => (
          <li key={label} className="flex flex-col items-center gap-4 border-b border-r border-white/10 py-10">
            <Icon className="h-9 w-9" style={color ? { color } : undefined} />
            <span className="text-xs uppercase tracking-[0.2em] text-[#9a9aab]">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Principles() {
  return (
    <section className="grid gap-16 border-t border-white/10 py-24 md:grid-cols-2">
      <div className="space-y-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#9a9aab]">Enfoque</p>
        <p className="text-3xl font-light leading-snug sm:text-4xl">
          "Mi principal motivación es la <span className="font-medium text-amber-300">lógica</span> y la resolución de problemas técnicos."
        </p>
      </div>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <p className="text-xs uppercase tracking-[0.3em] text-[#9a9aab]">IA &amp; Automatización</p>
          <Bot className="h-5 w-5 text-amber-300" />
          <Brain className="h-4 w-4 text-amber-300/60" />
          <Database className="h-4 w-4 text-amber-300/60" />
        </div>
        <p className="text-lg leading-relaxed text-[#c9c9d6]">
          Desarrollo de <strong className="font-semibold text-white">bots inteligentes</strong> integrados con <strong className="font-semibold text-white">IA</strong> y conexiones robustas a <strong className="font-semibold text-white">bases de datos</strong> para flujos de trabajo autónomos.
        </p>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="grid gap-16 border-t border-white/10 py-24 md:grid-cols-2">
      <div className="space-y-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#9a9aab]">Experiencia</p>
        <ul className="space-y-6">
          <li className="space-y-2">
            <h3 className="text-xl font-semibold">Creador de proyectos propios</h3>
            <p className="leading-relaxed text-[#c9c9d6]">Creé sistemas propios, algunos vendidos a clientes.</p>
          </li>
          <li className="space-y-2">
            <h3 className="text-xl font-semibold">Simulaciones de trabajo</h3>
            <p className="leading-relaxed text-[#c9c9d6]">Ayudé en proyectos realizados en simulaciones de trabajo.</p>
          </li>
        </ul>
      </div>
      <div className="space-y-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#9a9aab]">Idiomas</p>
        <ul className="space-y-4 text-lg">
          <li className="flex justify-between border-b border-white/10 pb-3"><span>Español</span><span className="text-[#9a9aab]">Nativo</span></li>
          <li className="flex justify-between border-b border-white/10 pb-3"><span>Inglés</span><span className="text-[#9a9aab]">B1</span></li>
        </ul>
      </div>
    </section>
  );
}

function ProjectEntry({ project, number }) {
  const { title, description, tech, link, images, alts = [] } = project;
  return (
    <article className="grid gap-8 border-t border-white/10 py-16 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
      <div className="space-y-5 md:sticky md:top-12 md:self-start">
        <p className="text-xs tracking-[0.3em] text-amber-300/80">N° {String(number).padStart(2, "0")}</p>
        <h3 className="text-4xl font-bold leading-none tracking-tight sm:text-5xl">{title}</h3>
        <p className="leading-relaxed text-[#c9c9d6]">{description}</p>
        <p className="text-sm text-[#9a9aab]">{tech.join(" · ")}</p>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 transition-colors hover:text-white"
          >
            Ver proyecto <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
      <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:thin] sm:mx-0 sm:px-0">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={alts[i] ?? title}
            loading="lazy"
            className="h-[22rem] w-auto max-w-none shrink-0 snap-start rounded-2xl sm:h-[28rem]"
          />
        ))}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="proyectos" className="py-24">
      <SectionTitle eyebrow="Trabajo">Proyectos Destacados</SectionTitle>
      <div>
        {projects.map((project, i) => (
          <ProjectEntry key={project.title} project={project} number={i + 1} />
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="trabajo" className="border-t border-white/10 py-24">
      <SectionTitle eyebrow="Proceso">Cómo trabajo</SectionTitle>
      <ol className="grid gap-12 md:grid-cols-4 md:gap-8">
        {steps.map((step, i) => (
          <li key={step.title} className="space-y-4 border-t border-amber-300/40 pt-6">
            <span className="text-5xl font-light text-amber-300/70">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-lg font-semibold leading-snug">{step.title}</h3>
            <p className="text-sm font-light leading-relaxed text-[#9a9aab]">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="border-t border-white/10 py-24">
      <p className="mb-6 text-xs uppercase tracking-[0.3em] text-amber-300/80">Envíame un mail</p>
      <h2 className="text-5xl font-bold tracking-tight sm:text-7xl">¿Tienes un proyecto?</h2>
      <p className="mt-6 max-w-xl text-lg text-[#9a9aab]">Hablemos sobre cómo puedo ayudarte a construir tu próxima plataforma.</p>
      <div className="mt-10 flex flex-col items-start gap-6">
        <a
          href={`mailto:${EMAIL}`}
          className="inline-flex max-w-full items-center gap-3 break-all border-b border-amber-300/40 pb-2 text-base font-medium text-amber-300 transition-colors hover:text-white sm:text-3xl"
        >
          <Mail className="h-6 w-6 shrink-0" /> {EMAIL}
        </a>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 border-b border-amber-300/40 pb-2 text-xl font-medium text-amber-300 transition-colors hover:text-white sm:text-3xl"
        >
          <FaWhatsapp className="h-6 w-6 shrink-0" /> +54 9 2622 517447
        </a>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0b10] font-sans text-[#ececf3] antialiased selection:bg-amber-300/30">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 text-sm sm:px-8 lg:px-12">
        <a href="#inicio" className="whitespace-nowrap font-semibold tracking-tight">Franco Galdame</a>
        <div className="flex gap-5 whitespace-nowrap text-[#9a9aab] sm:gap-8">
          <a href="#proyectos" className="transition-colors hover:text-white">Proyectos</a>
          <a href="#trabajo" className="hidden transition-colors hover:text-white sm:inline">Cómo trabajo</a>
          <a href="#contacto" className="transition-colors hover:text-white">Contacto</a>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div id="inicio">
          <Hero />
          <Stats />
        </div>
        <Stack />
        <Principles />
        <Experience />
        <Projects />
        <Process />
        <Contact />
      </main>

      <footer className="mx-auto max-w-6xl px-5 py-12 text-center text-xs uppercase tracking-[0.3em] text-[#9a9aab]/70 sm:px-8 lg:px-12">
        Franco Galdame • Mendoza, Argentina • © 2026
      </footer>
    </div>
  );
}
