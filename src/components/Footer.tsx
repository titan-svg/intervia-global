'use client';

import Link from 'next/link';
import { GlobeIcon, LinkedInIcon, TwitterIcon, MailIcon, PhoneIcon, MapPinIcon } from './Icons';

const navigation = {
  company: [
    { name: 'Sobre Nosotros', href: '/about' },
    { name: 'Nuestro Equipo', href: '/about#team' },
    { name: 'Carreras', href: '/careers' },
    { name: 'Noticias', href: '/news' },
  ],
  services: [
    { name: 'Comercio Internacional', href: '/services#trade' },
    { name: 'Logística Global', href: '/services#logistics' },
    { name: 'Supply Chain', href: '/services#supply-chain' },
    { name: 'Consultoría', href: '/services#consulting' },
  ],
  industries: [
    { name: 'Manufactura', href: '/industries#manufacturing' },
    { name: 'Retail', href: '/industries#retail' },
    { name: 'Tecnología', href: '/industries#technology' },
    { name: 'Agroindustria', href: '/industries#agriculture' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <GlobeIcon className="w-6 h-6 text-gold-500" />
              </div>
              <div>
                <span className="text-xl font-bold">Intervia</span>
                <span className="text-xl font-light text-white/80"> Global</span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-sm">
              Conectamos mercados globales con soluciones integrales en comercio exterior,
              logística y cadena de suministro. Más de 20 años impulsando el éxito de
              nuestros clientes.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <TwitterIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-500 mb-4">
              Empresa
            </h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-500 mb-4">
              Servicios
            </h3>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-500 mb-4">
              Contacto
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:contacto@interviaglobal.com"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors"
                >
                  <MailIcon className="w-4 h-4 text-gold-500 flex-shrink-0" />
                  <span>contacto@interviaglobal.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+525512345678"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 text-gold-500 flex-shrink-0" />
                  <span>+52 55 1234 5678</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-white/70">
                  <MapPinIcon className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span>Av. Reforma 222, CDMX, México</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} Intervia Global Solutions. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-sm text-white/50 hover:text-white transition-colors">
                Privacidad
              </Link>
              <Link href="/terms" className="text-sm text-white/50 hover:text-white transition-colors">
                Términos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
