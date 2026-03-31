/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Star, 
  Zap, 
  ShieldCheck, 
  Wrench, 
  CheckCircle2, 
  Menu,
  X,
  Tv,
  ShieldAlert,
  Video,
  DoorOpen,
  Home,
  Check,
  ChevronRight,
  Bell,
  Award,
  ThumbsUp
} from 'lucide-react';
import { useState, useEffect } from 'react';

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    }
  }
};

const cardVariant = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      type: "spring",
      stiffness: 100,
      damping: 15,
      mass: 1
    } 
  }
};

const servicesList = [
  {
    icon: Zap,
    title: "Impianti Elettrici Civili",
    desc: "Progettazione, installazione, manutenzione e riparazione di impianti elettrici.",
    fullDesc: "Realizziamo impianti elettrici civili completi, dalla progettazione iniziale fino al collaudo finale. Ci occupiamo di rifacimento di impianti datati, installazione di quadri elettrici, salvavita, e sistemi di illuminazione LED per interni ed esterni, rilasciando sempre la Certificazione di Conformità (DiCo).",
    features: ["Progettazione impianti elettrici", "Installazione impianti elettrici civili", "Manutenzione e riparazione", "Impianti di illuminazione"],
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: ShieldAlert,
    title: "Allarmi e Antifurto",
    desc: "Installazione e manutenzione di sistemi di sicurezza avanzati.",
    fullDesc: "Proteggi la tua casa o azienda con i nostri sistemi di sicurezza di ultima generazione. Installiamo allarmi perimetrali e volumetrici, sensori di movimento, contatti magnetici per porte e finestre, e sistemi nebbiogeni. Tutto gestibile comodamente tramite App sul tuo smartphone.",
    features: ["Installazione impianti di allarme", "Manutenzione di impianti antifurto", "Sensori perimetrali", "Gestione remota da App"],
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Video,
    title: "Videosorveglianza",
    desc: "Controllo totale degli ambienti con telecamere ad alta risoluzione.",
    fullDesc: "Tieni sempre sotto controllo i tuoi spazi con i nostri impianti di videosorveglianza (CCTV). Offriamo telecamere IP ad altissima risoluzione, visione notturna, e videoregistratori di rete (NVR) per registrazioni continue. Potrai monitorare tutto in tempo reale dal tuo telefono, ovunque ti trovi.",
    features: ["Telecamere IP e Wi-Fi", "Registrazione continua NVR", "Visione notturna", "Monitoraggio da smartphone"],
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Home,
    title: "Domotica e Smart Home",
    desc: "Rendi la tua casa intelligente, comoda ed efficiente dal punto di vista energetico.",
    fullDesc: "Trasforma la tua abitazione in una vera Smart Home. Automatizziamo luci, tapparelle, riscaldamento e climatizzazione. Crea scenari personalizzati per ogni momento della giornata e controlla tutta la casa con la voce grazie all'integrazione con gli assistenti vocali come Alexa o Google Home.",
    features: ["Sistemi di Domotica", "Controllo luci e tapparelle", "Termoregolazione smart", "Integrazione assistenti vocali"],
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: DoorOpen,
    title: "Automazione Cancelli",
    desc: "Motorizzazione di accessi per il massimo del comfort e della praticità quotidiana.",
    fullDesc: "Dimentica la fatica di scendere dall'auto per aprire il cancello. Installiamo e facciamo manutenzione su motori per cancelli scorrevoli e a battente, basculanti per box auto, serrande e barriere automatiche. Utilizziamo solo meccanismi robusti e sicuri, dotati di fotocellule e sistemi anti-schiacciamento.",
    features: ["Manutenzione di cancelli elettrici", "Cancelli scorrevoli e a battente", "Basculanti e serrande", "Barriere automatiche"],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Tv,
    title: "Antenne Satellitari e TV",
    desc: "Installazione, manutenzione e riparazione di antenne satellitari.",
    fullDesc: "Garantiamo una ricezione del segnale TV sempre perfetta. Ci occupiamo dell'installazione e del puntamento di antenne per il digitale terrestre e parabole satellitari. Risolviamo problemi di interferenze, assenza di segnale e realizziamo impianti centralizzati per condomini.",
    features: ["Impianti per antenne satellitari", "Antenne digitale terrestre", "Risoluzione interferenze", "Puntamento segnale"],
    image: "https://images.unsplash.com/photo-1510844383466-4131b1812165?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Bell,
    title: "Videocitofonia",
    desc: "Installazione di impianti videocitofonici moderni e sicuri.",
    fullDesc: "Vedi sempre chi suona alla tua porta con i nostri sistemi di videocitofonia. Installiamo impianti moderni a 2 fili, facili da integrare anche su impianti esistenti. Offriamo soluzioni smart che ti permettono di rispondere al citofono e aprire il cancello direttamente dal tuo smartphone, anche quando non sei in casa.",
    features: ["Installazione videocitofoni", "Impianti videocitofonici", "Sistemi a 2 fili", "Integrazione smart"],
    image: "https://images.unsplash.com/photo-1528310901877-446700f1359c?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Wrench,
    title: "Pronto Intervento",
    desc: "Assistenza rapida per emergenze, ricerca guasti e riparazioni immediate.",
    fullDesc: "Un guasto elettrico improvviso? Niente panico. Offriamo un servizio di pronto intervento rapido ed efficiente. Utilizziamo strumentazione diagnostica avanzata per individuare velocemente cortocircuiti, dispersioni verso terra o malfunzionamenti, ripristinando la sicurezza e la corrente nel minor tempo possibile.",
    features: ["Riparazione impianti elettrici", "Risoluzione cortocircuiti", "Sostituzione componenti", "Diagnostica guasti"],
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop"
  }
];

const reviews = [
  {
    id: 1,
    name: "Marco R.",
    initial: "M",
    text: "Intervento rapido e professionale. Ha risolto un problema all'impianto che altri non riuscivano a trovare. Prezzo onesto e molta cortesia. Consigliatissimo!",
    rating: 5,
    role: "Cliente Verificato",
    color: "bg-blue-500"
  },
  {
    id: 2,
    name: "Laura B.",
    initial: "L",
    text: "Giampietro è stato precisissimo. Ha rifatto l'impianto elettrico della nostra nuova casa rispettando i tempi e lasciando tutto pulito. Un vero professionista.",
    rating: 5,
    role: "Cliente Verificato",
    color: "bg-emerald-500"
  },
  {
    id: 3,
    name: "Giovanni T.",
    initial: "G",
    text: "Chiamato per un'emergenza di sabato sera, è arrivato in meno di un'ora. Ha individuato subito il guasto e ripristinato la corrente. Servizio impeccabile.",
    rating: 5,
    role: "Cliente Verificato",
    color: "bg-purple-500"
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);

  const phoneNumber = "333 905 0317";
  const phoneLink = "tel:+393339050317";
  const whatsappLink = "https://wa.me/393339050317?text=Salve%20Giampietro,%20avrei%20bisogno%20di%20un%20intervento%20elettrico.";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* HEADER */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'bg-gray-900/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center h-12 md:h-14 w-48 md:w-64 relative">
            <img 
              src="https://i.imgur.com/7vCzQ9y.png" 
              alt="Giampietro Invernizzi Logo" 
              className="absolute top-1/2 -translate-y-1/2 left-0 h-24 md:h-32 w-auto object-contain transition-all duration-500 hover:scale-105 origin-left"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#servizi" className={`font-medium hover:text-accent transition-colors text-white ${!isScrolled ? 'drop-shadow-md' : ''}`}>Servizi</a>
            <a href="#recensioni" className={`font-medium hover:text-accent transition-colors text-white ${!isScrolled ? 'drop-shadow-md' : ''}`}>Recensioni</a>
            <a href="#contatti" className={`font-medium hover:text-accent transition-colors text-white ${!isScrolled ? 'drop-shadow-md' : ''}`}>Contatti</a>
            <a 
              href={phoneLink}
              className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-gray-900 px-5 py-2.5 rounded-full font-bold transition-transform hover:scale-105 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              <span>{phoneNumber}</span>
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className={`w-7 h-7 text-white ${!isScrolled ? 'drop-shadow-md' : ''}`} />
            ) : (
              <Menu className={`w-7 h-7 text-white ${!isScrolled ? 'drop-shadow-md' : ''}`} />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 flex flex-col gap-4"
          >
            <a href="#servizi" onClick={() => setMobileMenuOpen(false)} className="text-gray-800 font-medium p-2 hover:bg-gray-50 rounded-lg">Servizi</a>
            <a href="#recensioni" onClick={() => setMobileMenuOpen(false)} className="text-gray-800 font-medium p-2 hover:bg-gray-50 rounded-lg">Recensioni</a>
            <a href="#contatti" onClick={() => setMobileMenuOpen(false)} className="text-gray-800 font-medium p-2 hover:bg-gray-50 rounded-lg">Contatti</a>
            <a 
              href={phoneLink}
              className="flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-xl font-bold mt-2"
            >
              <Phone className="w-5 h-5" />
              <span>Chiama Ora: {phoneNumber}</span>
            </a>
          </motion.div>
        )}
      </motion.header>

      {/* HERO SECTION */}
      <main className="flex-grow">
        <section className="relative overflow-hidden min-h-[85vh] flex items-center pt-20">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://i.imgur.com/vtToDOF.jpeg" 
              alt="Elettricista Giampietro Invernizzi al lavoro" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/80 to-gray-900/40"></div>
            {/* Primary color tint */}
            <div className="absolute inset-0 bg-primary/30 mix-blend-multiply"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-20 lg:py-32">
            <div className="max-w-3xl">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 80, damping: 20, duration: 0.8 }}
                className="text-white"
              >
                <div className="inline-flex items-center gap-2 bg-accent/90 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-accent/20 shadow-lg">
                  <Star className="w-4 h-4 text-gray-900 fill-gray-900" />
                  <span className="text-sm font-bold text-gray-900">Valutato 4.8/5 dai clienti</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl md:leading-tight lg:leading-tight font-extrabold tracking-tight mb-6 leading-tight">
                  Pronto Intervento <br/>
                  <span className="text-accent">Elettricista</span> a Lecco
                </h2>
                <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl leading-relaxed">
                  Riparazioni rapide, impianti sicuri e assistenza qualificata. 
                  Giampietro Invernizzi è il tuo elettricista di fiducia a Pasturo e provincia.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href={phoneLink}
                    className="flex items-center justify-center gap-3 bg-accent hover:bg-accent-hover text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-[0_0_20px_rgba(255,183,3,0.4)] hover:-translate-y-1"
                  >
                    <Phone className="w-6 h-6" />
                    <span>Chiama {phoneNumber}</span>
                  </a>
                  <a 
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:-translate-y-1"
                  >
                    <MessageCircle className="w-6 h-6" />
                    <span>Scrivici su WhatsApp</span>
                  </a>
                </div>
                
                <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-300 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span>Interventi Rapidi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span>Preventivi Chiari</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-accent" />
                    <span>Lavoro a Regola d'Arte</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT & SERVICES SECTION */}
        <section id="servizi" className="py-24 bg-gray-50 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]"></div>
            <div className="absolute bottom-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[100px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="text-center max-w-3xl mx-auto mb-20">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block"
              >
                Aree di Intervento
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight"
              >
                I Nostri Servizi Specializzati
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600"
              >
                Ci occupiamo di un'ampia gamma di installazioni e manutenzioni per soddisfare ogni tua esigenza abitativa o aziendale con la massima precisione.
              </motion.p>
            </div>
            
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6"
            >
              {servicesList.map((service, idx) => (
                <motion.div 
                  layoutId={`service-card-${service.title}`}
                  key={idx}
                  variants={cardVariant}
                  onClick={() => setSelectedService(service)}
                  className="group bg-white rounded-2xl md:rounded-[2rem] p-4 md:p-6 lg:p-8 border border-gray-100 shadow-lg shadow-gray-200/20 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 relative overflow-hidden flex flex-col h-full min-h-[320px] md:min-h-[400px] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  
                  <div className="bg-blue-50 w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 lg:mb-8 group-hover:scale-110 group-hover:bg-primary transition-all duration-500 shadow-inner shrink-0">
                    <service.icon className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-primary group-hover:text-white transition-colors duration-500" />
                  </div>
                  
                  <h3 className="text-base md:text-xl lg:text-2xl font-bold text-gray-900 mb-2 md:mb-4 group-hover:text-primary transition-colors duration-300 leading-tight">{service.title}</h3>
                  <p className="text-gray-600 leading-snug md:leading-relaxed flex-grow text-xs md:text-sm lg:text-base">{service.desc}</p>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-primary font-medium text-xs md:text-sm">
                    <span>Scopri i dettagli</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Chi Siamo / Intro */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="bg-white rounded-[2.5rem] p-8 md:p-14 border border-gray-100 mt-24 shadow-2xl shadow-gray-200/40 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-transparent rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
              <div className="grid md:grid-cols-12 gap-12 items-center relative z-10">
                <div className="md:col-span-8">
                  <div className="inline-flex items-center gap-2 bg-blue-50 text-primary px-4 py-2 rounded-full mb-6 font-bold text-sm tracking-wide uppercase">
                    <ShieldCheck className="w-4 h-4" />
                    Affidabilità Garantita
                  </div>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">Esperienza e Competenza al Tuo Servizio</h2>
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                    L'Elettricista <strong className="text-primary font-bold">Giampietro Invernizzi</strong> si trova a Pasturo in provincia di Lecco e si avvale di una consolidata esperienza e competenza pluriennale. Offre ai propri clienti grande professionalità e precisione in ogni intervento, garantendo soluzioni sicure, certificate e all'avanguardia.
                  </p>
                </div>
                <div className="md:col-span-4 flex justify-center md:justify-end">
                  <div className="relative">
                    <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-20"></div>
                    <div className="w-40 h-40 bg-gradient-to-tr from-primary to-primary-dark rounded-full flex items-center justify-center relative z-10 shadow-2xl shadow-primary/30 border-8 border-white">
                      <Zap className="w-20 h-20 text-white" />
                    </div>
                    {/* Floating mini badge */}
                    <div className="absolute -bottom-4 -left-8 bg-white py-2 px-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-2 z-20">
                      <Star className="w-5 h-5 text-accent fill-accent" />
                      <span className="font-bold text-gray-900">Top Rated</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* WHY CHOOSE US */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="mt-24"
            >
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-blue-50 text-primary px-4 py-2 rounded-full mb-6 font-bold text-sm tracking-wide uppercase">
                  <Award className="w-4 h-4" />
                  I Nostri Punti di Forza
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">Perché Sceglierci?</h2>
                <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                  Ci distinguiamo per la qualità del nostro lavoro e l'attenzione verso il cliente. Ecco cosa ci rende il partner ideale per i tuoi impianti elettrici.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    icon: Award,
                    title: "Esperienza Pluriennale",
                    desc: "Anni di lavoro sul campo ci permettono di affrontare e risolvere qualsiasi problematica con massima competenza.",
                    color: "bg-blue-100 text-blue-600"
                  },
                  {
                    icon: ShieldCheck,
                    title: "Affidabilità e Sicurezza",
                    desc: "Utilizziamo materiali certificati e operiamo nel pieno rispetto delle normative vigenti per la tua sicurezza.",
                    color: "bg-green-100 text-green-600"
                  },
                  {
                    icon: Clock,
                    title: "Interventi Rapidi",
                    desc: "Siamo pronti a intervenire tempestivamente per emergenze e guasti improvvisi, riducendo i disagi.",
                    color: "bg-orange-100 text-orange-600"
                  },
                  {
                    icon: ThumbsUp,
                    title: "Soddisfazione Garantita",
                    desc: "La nostra priorità è la tua felicità. Lavoriamo con precisione, pulizia e massima trasparenza sui costi.",
                    color: "bg-purple-100 text-purple-600"
                  }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                    className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/40 hover:-translate-y-2 transition-transform duration-300"
                  >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${item.color}`}>
                      <item.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA after services */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
              className="mt-20 text-center"
            >
              <a 
                href="https://wa.me/393339050317?text=Salve%20Giampietro,%20vorrei%20informazioni%20sui%20vostri%20servizi."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all hover:shadow-2xl hover:shadow-primary/40 hover:-translate-y-2"
              >
                <MessageCircle className="w-6 h-6" />
                <span>Richiedi un Preventivo Gratuito</span>
                <ChevronRight className="w-6 h-6" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* REVIEWS & TRUST */}
        <section id="recensioni" className="py-20 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Cosa dicono i nostri clienti</h2>
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-8 h-8 text-accent fill-accent" />
                  ))}
                </div>
                <div className="text-2xl font-bold">4.85 / 5</div>
              </div>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
                La soddisfazione del cliente è la nostra priorità. Lavoriamo con precisione, pulizia e trasparenza sui prezzi.
              </p>
              <a 
                href="https://www.google.com/search?q=Elettricista+Giampietro+Invernizzi+Pasturo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-bold hover:text-white transition-colors"
              >
                Leggi tutte le recensioni su Google &rarr;
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {reviews.map((review) => (
                <motion.div 
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: review.id * 0.1, type: "spring", stiffness: 100 }}
                  className="bg-gray-800 rounded-2xl p-8 border border-gray-700 relative flex flex-col h-full"
                >
                  <div className="absolute top-8 right-8 text-gray-700 opacity-50">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.017 21L16.41 14.596H11.41V3H21.41V14.596L19.017 21H14.017ZM4.017 21L6.41 14.596H1.41V3H11.41V14.596L9.017 21H4.017Z" />
                    </svg>
                  </div>
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div className={`w-12 h-12 ${review.color} rounded-full flex items-center justify-center font-bold text-xl text-white shadow-lg`}>
                      {review.initial}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{review.name}</h4>
                      <div className="flex text-accent">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-accent" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300 italic text-lg leading-relaxed relative z-10 flex-grow">
                    "{review.text}"
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & INFO */}
        <section id="contatti" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              <div className="grid lg:grid-cols-2">
                {/* Info */}
                <div className="p-10 lg:p-16">
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Contatti & Orari</h2>
                  
                  <div className="space-y-8">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-50 p-3 rounded-full text-primary mt-1">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">Indirizzo</h4>
                        <p className="text-gray-600 mt-1">Via Provinciale, 10<br/>23818 Pasturo LC<br/>Provincia di Lecco</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-50 p-3 rounded-full text-primary mt-1">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">Telefono</h4>
                        <a href={phoneLink} className="text-primary font-bold text-xl hover:underline mt-1 block">
                          {phoneNumber}
                        </a>
                        <p className="text-sm text-gray-500 mt-1">Disponibile per chiamate e messaggi WhatsApp</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-50 p-3 rounded-full text-primary mt-1">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div className="w-full">
                        <h4 className="font-bold text-gray-900 text-lg mb-3">Orari di Apertura</h4>
                        <ul className="space-y-2 text-gray-600">
                          <li className="flex justify-between border-b border-gray-100 pb-2"><span>Lunedì - Sabato</span> <span className="font-medium text-gray-900">08:00 – 19:00</span></li>
                          <li className="flex justify-between pt-1"><span>Domenica</span> <span className="font-medium text-red-600">Chiuso</span></li>
                        </ul>
                        <p className="text-xs text-gray-400 mt-3 italic">* L'orario può variare durante le festività</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* CTA Area / Map Placeholder */}
                <div className="bg-primary p-10 lg:p-16 flex flex-col justify-center text-white relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id="grid-pattern-2" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="currentColor" strokeWidth="2" fill="none"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid-pattern-2)" />
                    </svg>
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-3xl font-bold mb-4">Hai un'emergenza elettrica?</h3>
                    <p className="text-blue-100 text-lg mb-8">
                      Non aspettare. Contattaci subito per un intervento rapido o per richiedere un preventivo gratuito e senza impegno.
                    </p>
                    
                    <div className="space-y-4">
                      <a 
                        href={phoneLink}
                        className="flex items-center justify-center gap-3 bg-accent hover:bg-accent-hover text-gray-900 w-full py-4 rounded-xl font-bold text-lg transition-transform hover:scale-105 shadow-lg"
                      >
                        <Phone className="w-6 h-6" />
                        <span>Chiama Ora</span>
                      </a>
                      <a 
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white w-full py-4 rounded-xl font-bold text-lg transition-transform hover:scale-105 shadow-lg"
                      >
                        <MessageCircle className="w-6 h-6" />
                        <span>Chatta su WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-accent" />
                <span className="font-bold text-xl text-white">G. Invernizzi</span>
              </div>
              <p className="text-sm">
                Elettricista professionista a Pasturo (LC). Impianti civili, riparazioni e pronto intervento.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Link Rapidi</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#servizi" className="hover:text-accent transition-colors">Servizi</a></li>
                <li><a href="#recensioni" className="hover:text-accent transition-colors">Recensioni</a></li>
                <li><a href="#contatti" className="hover:text-accent transition-colors">Contatti</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contatti</h4>
              <ul className="space-y-2 text-sm">
                <li>Via Provinciale, 10, Pasturo LC</li>
                <li>Tel: {phoneNumber}</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-sm text-center flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-col items-center md:items-start">
              <p>&copy; {new Date().getFullYear()} Elettricista Giampietro Invernizzi. Tutti i diritti riservati.</p>
              <p className="mt-1 text-gray-500">P. IVA: 03562880132 | C.F.: 03562880132</p>
            </div>
            <p className="mt-4 md:mt-0">
              Developed by <a href="https://www.robertmusin.dev" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-medium">Robert Musin</a>
            </p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.23)] hover:scale-110 transition-all duration-300 group"
        aria-label="Contattaci su WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
        {/* Tooltip */}
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Preventivo Veloce
        </span>
      </motion.a>

      {/* EXPANDED SERVICE MODAL */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 pointer-events-auto [perspective:2000px]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-md"
              onClick={() => setSelectedService(null)}
            />
            
            <motion.div
              layoutId={`service-card-${selectedService.title}`}
              className="relative w-full max-w-2xl h-auto z-10 [transform-style:preserve-3d]"
              initial={{ rotateY: 180 }}
              animate={{ rotateY: 0 }}
              exit={{ rotateY: 180 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* FRONT FACE (Matches grid card) */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white rounded-2xl md:rounded-[2rem] p-5 md:p-8 shadow-2xl flex flex-col pointer-events-none border border-gray-100">
                <div className="bg-blue-50 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 shrink-0">
                  <selectedService.icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                </div>
                <h3 className="text-lg md:text-2xl font-bold text-gray-900 mb-2 md:mb-4 leading-tight">{selectedService.title}</h3>
                <p className="text-gray-600 leading-snug md:leading-relaxed text-sm md:text-base">{selectedService.desc}</p>
              </div>

              {/* BACK FACE (Modal Content - NOW AUTO HEIGHT) */}
              <div className="relative w-full [backface-visibility:hidden] [transform:rotateY(0deg)] bg-white rounded-2xl md:rounded-[2rem] p-5 md:p-8 shadow-2xl flex flex-col border border-gray-100 overflow-hidden">
                
                {/* Contextual Background Image with Glassmorphism Overlay */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                  <img 
                    src={selectedService.image} 
                    alt={selectedService.title} 
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-white/50 backdrop-blur-md"></div>
                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/70 to-white/95"></div>
                </div>
                
                <button 
                  className="absolute top-3 right-3 md:top-5 md:right-5 p-1.5 md:p-2 bg-white/80 backdrop-blur-md hover:bg-gray-100 text-gray-600 hover:text-gray-900 rounded-full transition-colors z-20 shadow-sm border border-gray-200/50"
                  onClick={() => setSelectedService(null)}
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                <div className="relative z-10 flex flex-col">
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05, duration: 0.2 }}
                    className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6 pr-8"
                  >
                    <div className="bg-blue-50 p-2.5 md:p-4 rounded-xl md:rounded-2xl shrink-0 shadow-inner">
                      <selectedService.icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                    </div>
                    <h3 className="text-xl md:text-3xl font-extrabold text-gray-900 leading-tight tracking-tight">{selectedService.title}</h3>
                  </motion.div>
                  
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.2 }}
                    className="text-gray-600 text-sm md:text-base leading-snug md:leading-relaxed mb-5 md:mb-8"
                  >
                    {selectedService.fullDesc}
                  </motion.p>
                  
                  <div className="space-y-2 md:space-y-3">
                    {selectedService.features.map((feature: string, i: number) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + (i * 0.03), duration: 0.2 }}
                        className="flex items-center gap-2.5 md:gap-3 bg-white/60 backdrop-blur-sm p-2.5 md:p-3.5 rounded-lg md:rounded-xl border border-white/60 hover:border-blue-200 hover:bg-blue-50/80 transition-colors shadow-sm"
                      >
                        <div className="bg-green-100 rounded-full p-1 shrink-0 shadow-sm">
                          <Check className="w-3 h-3 md:w-4 md:h-4 text-green-600" strokeWidth={3} />
                        </div>
                        <span className="text-gray-800 font-medium text-xs md:text-sm leading-tight">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

