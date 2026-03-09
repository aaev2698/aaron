import {
  Bug,
  ShieldCheck,
  MapPin,
  Clock,
  Phone,
  Star,
  Instagram,
  Facebook,
  Home,
  Building2,
  Store,
  CheckCircle2,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const services = [
    { name: 'Roedores', icon: <Bug className="w-8 h-8 text-emerald-600" /> },
    { name: 'Cucarachas', icon: <Bug className="w-8 h-8 text-emerald-600" /> },
    { name: 'Hormigas', icon: <Bug className="w-8 h-8 text-emerald-600" /> },
    { name: 'Termitas', icon: <Bug className="w-8 h-8 text-emerald-600" /> },
    { name: 'Gorgojos', icon: <Bug className="w-8 h-8 text-emerald-600" /> },
    { name: 'Garrapatas', icon: <Bug className="w-8 h-8 text-emerald-600" /> },
    { name: 'Desinfección', icon: <ShieldCheck className="w-8 h-8 text-emerald-600" /> },
    { name: 'Sanitización', icon: <ShieldCheck className="w-8 h-8 text-emerald-600" /> },
  ];

  const clients = [
    { name: 'Hogares', icon: <Home className="w-6 h-6 text-emerald-600" /> },
    { name: 'Oficinas', icon: <Building2 className="w-6 h-6 text-emerald-600" /> },
    { name: 'PH', icon: <Building2 className="w-6 h-6 text-emerald-600" /> },
    { name: 'Restaurantes', icon: <Store className="w-6 h-6 text-emerald-600" /> },
    { name: 'Empresas', icon: <Building2 className="w-6 h-6 text-emerald-600" /> },
    { name: 'Locales y Almacenes', icon: <Store className="w-6 h-6 text-emerald-600" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <ShieldCheck className="h-8 w-8 text-emerald-600" />
              <span className="ml-2 text-xl font-bold text-slate-900 uppercase tracking-tight">
                X-Pest Control
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#servicios" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Servicios</a>
              <a href="#nosotros" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Nosotros</a>
              <a href="#contacto" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Contacto</a>
              <a 
                href="tel:69640548" 
                className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                6964-0548
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-slate-900 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#servicios" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Servicios</a>
              <a href="#nosotros" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Nosotros</a>
              <a href="#contacto" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Contacto</a>
              <a href="tel:69640548" className="block px-3 py-2 rounded-md text-base font-medium text-emerald-600 hover:bg-emerald-50 flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                Llamar: 6964-0548
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-40"
            src="https://images.unsplash.com/photo-1584820927498-cafe2c15a45b?auto=format&fit=crop&q=80"
            alt="Fumigación profesional"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-900/50 mix-blend-multiply" />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-sm mb-6">
            <Star className="w-4 h-4 text-emerald-400 fill-current mr-2" />
            <span className="text-sm font-medium text-emerald-100">5.0 (11 opiniones en Google)</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl max-w-3xl">
            Empresa de fumigación y control de plagas en Panamá
          </h1>
          <p className="mt-6 text-xl text-slate-300 max-w-2xl">
            Somos tu mejor aliado para combatir todo tipo de roedores, cucarachas, hormigas, termitas y más. Protegemos tu hogar y negocio.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="tel:69640548"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-full text-slate-900 bg-emerald-400 hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-500/30"
            >
              <Phone className="w-5 h-5 mr-2" />
              Llamar ahora
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-slate-300 text-base font-medium rounded-full text-white hover:bg-slate-800 transition-colors backdrop-blur-sm"
            >
              Ver servicios
            </a>
          </div>
        </div>
      </div>

      {/* About / Intro Section */}
      <div id="nosotros" className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
                Tu mejor aliado contra las plagas
              </h2>
              <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                "En <strong className="text-emerald-700">X-Pest Control</strong>, somos tu mejor aliado para combatir todo tipo de roedores, cucarachas, hormigas, termitas, gorgojo, garrapatas y otras plagas en su hogar, oficina, PH, restaurante y empresa. Realizamos la desinfección de tu negocio, oficina, locales y almacenes."
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {clients.map((client, index) => (
                  <div key={index} className="flex items-center space-x-3 text-slate-700">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                      {client.icon}
                    </div>
                    <span className="font-medium">{client.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 lg:mt-0 relative">
              <div className="absolute inset-0 bg-emerald-100 rounded-3xl transform translate-x-4 translate-y-4"></div>
              <img
                className="relative rounded-3xl shadow-xl object-cover aspect-[4/3] w-full"
                src="https://images.unsplash.com/photo-1629904853716-f0bc54eea481?auto=format&fit=crop&q=80"
                alt="Servicio de fumigación"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="servicios" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-base font-semibold text-emerald-600 tracking-wide uppercase">Nuestros Servicios</h2>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Control integral de plagas y desinfección
            </p>
            <p className="mt-4 text-lg text-slate-600">
              Soluciones efectivas y seguras para eliminar cualquier tipo de infestación.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-lg font-medium text-slate-900">{service.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Info & Contact Section */}
      <div id="contacto" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-10 sm:p-16">
                <h3 className="text-2xl font-bold text-white mb-8">Información de Contacto</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                    <div className="ml-4">
                      <p className="text-white font-medium">Dirección</p>
                      <p className="text-slate-400 mt-1">0869, Panamá, Provincia de Panamá</p>
                      <p className="text-slate-400 mt-1">Áreas de servicio: San Miguelito y áreas cercanas</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Clock className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                    <div className="ml-4">
                      <p className="text-white font-medium">Horario</p>
                      <p className="text-slate-400 mt-1">Lunes a Domingo</p>
                      <p className="text-slate-400">Abierto hasta las 10:00 p.m.</p>
                      <p className="text-emerald-400 text-sm mt-1">8 a.m.: Por lo general, no está tan concurrido</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                    <div className="ml-4">
                      <p className="text-white font-medium">Teléfono</p>
                      <a href="tel:69640548" className="text-slate-400 mt-1 hover:text-emerald-400 transition-colors block text-xl">
                        6964-0548
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-10 border-t border-slate-800 flex space-x-6">
                  <a href="https://www.instagram.com/xpestcontrol" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    <span className="sr-only">Instagram</span>
                    <Instagram className="w-8 h-8" />
                  </a>
                  <a href="https://www.facebook.com/800295763673872" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    <span className="sr-only">Facebook</span>
                    <Facebook className="w-8 h-8" />
                  </a>
                </div>
              </div>
              
              <div className="bg-slate-800 p-10 sm:p-16 flex flex-col justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/20 mb-6">
                    <Star className="w-10 h-10 text-emerald-400 fill-current" />
                  </div>
                  <h3 className="text-4xl font-bold text-white mb-2">5.0</h3>
                  <div className="flex justify-center space-x-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-6 h-6 text-emerald-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-lg">Basado en 11 opiniones de clientes</p>
                  
                  <div className="mt-10">
                    <a 
                      href="tel:69640548" 
                      className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl text-slate-900 bg-emerald-400 hover:bg-emerald-500 transition-colors"
                    >
                      <Phone className="w-6 h-6 mr-2" />
                      Solicitar Cotización
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <ShieldCheck className="h-6 w-6 text-emerald-600" />
            <span className="ml-2 text-lg font-bold text-slate-900 uppercase tracking-tight">
              X-Pest Control
            </span>
          </div>
          <p className="text-slate-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Fumigaciones X-Pest Control. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
