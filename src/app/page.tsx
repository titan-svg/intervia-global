'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  GlobeIcon,
  TruckIcon,
  ShipIcon,
  ChartIcon,
  ArrowRightIcon,
  CheckIcon,
  BuildingIcon,
  UsersIcon,
} from '@/components/Icons';

const services = [
  {
    icon: GlobeIcon,
    title: 'Comercio Internacional',
    description: 'Gestión integral de operaciones de importación y exportación con cumplimiento normativo.',
  },
  {
    icon: TruckIcon,
    title: 'Logística Terrestre',
    description: 'Transporte y distribución nacional e internacional con seguimiento en tiempo real.',
  },
  {
    icon: ShipIcon,
    title: 'Logística Marítima',
    description: 'Servicios de carga completa y consolidada con las principales navieras globales.',
  },
  {
    icon: ChartIcon,
    title: 'Supply Chain',
    description: 'Optimización de cadenas de suministro para maximizar eficiencia y reducir costos.',
  },
];

const stats = [
  { value: '20+', label: 'Años de Experiencia' },
  { value: '500+', label: 'Clientes Activos' },
  { value: '45', label: 'Países Conectados' },
  { value: '98%', label: 'Satisfacción' },
];

const industries = [
  'Manufactura',
  'Retail',
  'Tecnología',
  'Agroindustria',
  'Automotriz',
  'Farmacéutica',
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-navy-600/20 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm mb-6"
              >
                <span className="w-2 h-2 bg-gold-500 rounded-full" />
                Soluciones Globales de Comercio Exterior
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Conectamos
                <span className="text-gold-500"> Mercados</span>
                <br />
                Impulsamos su
                <span className="text-gold-500"> Negocio</span>
              </h1>

              <p className="text-lg text-white/70 mb-8 max-w-lg">
                Más de 20 años brindando soluciones integrales en comercio internacional,
                logística y cadena de suministro. Su socio estratégico para la expansión global.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gold-500 text-navy-900 font-semibold rounded-lg hover:bg-gold-400 transition-all"
                >
                  Solicitar Consulta
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
                >
                  Nuestros Servicios
                </Link>
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="text-center p-4"
                    >
                      <div className="text-3xl sm:text-4xl font-bold text-gold-500 mb-2">
                        {stat.value}
                      </div>
                      <div className="text-sm text-white/70">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold-500/20 rounded-2xl blur-xl" />
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
              Nuestros Servicios
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mt-3 mb-4">
              Soluciones Integrales
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto text-lg">
              Ofrecemos un portafolio completo de servicios diseñados para optimizar
              sus operaciones de comercio exterior y logística.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-gray-50 rounded-2xl p-6 lg:p-8 hover:bg-navy-900 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-navy-900 group-hover:bg-gold-500 rounded-xl flex items-center justify-center mb-6 transition-colors">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 group-hover:text-white mb-3 transition-colors">
                  {service.title}
                </h3>
                <p className="text-navy-600 group-hover:text-white/70 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-navy-900 font-semibold hover:text-gold-600 transition-colors"
            >
              Ver todos los servicios
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
                Sobre Nosotros
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mt-3 mb-6">
                Su Socio Estratégico en Comercio Global
              </h2>
              <p className="text-navy-600 text-lg mb-6">
                Intervia Global Solutions es una empresa líder en soluciones de comercio
                exterior y logística, con presencia en más de 45 países. Nuestro equipo
                de expertos trabaja incansablemente para conectar mercados y facilitar
                el crecimiento de nuestros clientes.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Certificaciones internacionales de calidad',
                  'Red global de socios logísticos',
                  'Tecnología de punta para rastreo',
                  'Asesoría personalizada 24/7',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-navy-700">
                    <span className="w-6 h-6 bg-gold-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckIcon className="w-4 h-4 text-white" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 text-white font-semibold rounded-lg hover:bg-navy-800 transition-all"
              >
                Conocer Más
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-navy-900 rounded-2xl p-6 text-white">
                    <BuildingIcon className="w-10 h-10 text-gold-500 mb-4" />
                    <div className="text-3xl font-bold mb-1">500+</div>
                    <div className="text-white/70">Clientes Corporativos</div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop"
                      alt="Logistics"
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=400&h=300&fit=crop"
                      alt="Shipping"
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  </div>
                  <div className="bg-gold-500 rounded-2xl p-6 text-navy-900">
                    <UsersIcon className="w-10 h-10 mb-4" />
                    <div className="text-3xl font-bold mb-1">150+</div>
                    <div className="text-navy-900/70">Profesionales</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 lg:py-28 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-wider">
              Sectores
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
              Industrias que Atendemos
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Experiencia especializada en diversos sectores industriales
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {industries.map((industry, index) => (
              <motion.div
                key={industry}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-gold-500 hover:text-navy-900 transition-all cursor-pointer"
              >
                {industry}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-gold-500 font-semibold hover:text-gold-400 transition-colors"
            >
              Explorar todos los sectores
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden"
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-700/30 rounded-full blur-3xl" />

            <div className="relative">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                ¿Listo para Expandir su Negocio?
              </h2>
              <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
                Contáctenos hoy y descubra cómo podemos ayudarle a optimizar sus
                operaciones de comercio exterior y logística.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 text-navy-900 font-semibold rounded-lg hover:bg-gold-400 transition-all"
                >
                  Solicitar Consulta Gratuita
                  <ArrowRightIcon className="w-5 h-5" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
                >
                  Conocer Más
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
