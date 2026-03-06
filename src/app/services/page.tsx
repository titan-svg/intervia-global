'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  GlobeIcon,
  TruckIcon,
  ShipIcon,
  PlaneIcon,
  ChartIcon,
  DocumentIcon,
  BoxIcon,
  ArrowRightIcon,
  CheckIcon,
} from '@/components/Icons';

const services = [
  {
    id: 'trade',
    icon: GlobeIcon,
    title: 'Comercio Internacional',
    description: 'Gestión integral de operaciones de importación y exportación con cumplimiento normativo completo.',
    features: [
      'Gestión aduanal y documentación',
      'Clasificación arancelaria',
      'Cumplimiento regulatorio',
      'Análisis de mercados',
      'Negociación con proveedores',
      'Optimización de costos',
    ],
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&h=500&fit=crop',
  },
  {
    id: 'logistics',
    icon: TruckIcon,
    title: 'Logística Terrestre',
    description: 'Transporte y distribución nacional e internacional con seguimiento en tiempo real y cobertura total.',
    features: [
      'Transporte de carga completa (FTL)',
      'Carga consolidada (LTL)',
      'Cross-docking',
      'Distribución última milla',
      'Tracking GPS en tiempo real',
      'Seguro de mercancías',
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=500&fit=crop',
  },
  {
    id: 'maritime',
    icon: ShipIcon,
    title: 'Logística Marítima',
    description: 'Servicios de carga completa y consolidada con las principales navieras globales y rutas optimizadas.',
    features: [
      'FCL - Contenedor completo',
      'LCL - Carga consolidada',
      'Carga proyecto y break bulk',
      'Gestión de puertos',
      'Documentación naviera',
      'Seguimiento de embarques',
    ],
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&h=500&fit=crop',
  },
  {
    id: 'air',
    icon: PlaneIcon,
    title: 'Logística Aérea',
    description: 'Soluciones de carga aérea para envíos urgentes y mercancías de alto valor con tiempos óptimos.',
    features: [
      'Express y courier',
      'Carga general',
      'Carga peligrosa certificada',
      'Charter de carga',
      'Handling aeroportuario',
      'Documentación IATA',
    ],
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=500&fit=crop',
  },
  {
    id: 'supply-chain',
    icon: ChartIcon,
    title: 'Supply Chain Management',
    description: 'Optimización integral de cadenas de suministro para maximizar eficiencia y reducir costos operativos.',
    features: [
      'Diseño de cadena de suministro',
      'Gestión de inventarios',
      'Planificación de demanda',
      'Sourcing estratégico',
      'KPIs y analítica',
      'Mejora continua',
    ],
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=500&fit=crop',
  },
  {
    id: 'consulting',
    icon: DocumentIcon,
    title: 'Consultoría',
    description: 'Asesoría especializada en comercio exterior, regulaciones y optimización de operaciones internacionales.',
    features: [
      'Diagnóstico operativo',
      'Estrategia de internacionalización',
      'Cumplimiento normativo',
      'Optimización de costos',
      'Capacitación especializada',
      'Auditorías de comercio exterior',
    ],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-wider">
              Nuestros Servicios
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6">
              Soluciones Integrales para su
              <span className="text-gold-500"> Operación Global</span>
            </h1>
            <p className="text-xl text-white/70">
              Desde la gestión aduanal hasta la optimización de su cadena de suministro,
              ofrecemos un portafolio completo de servicios para impulsar su comercio internacional.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-gold-500" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-navy-600 text-lg mb-8">
                    {service.description}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-4 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-navy-700">
                        <span className="w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckIcon className="w-3 h-3 text-white" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-navy-900 font-semibold hover:text-gold-600 transition-colors"
                  >
                    Solicitar información
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>

                {/* Image */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full rounded-2xl shadow-lg"
                    />
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gold-500/20 rounded-2xl blur-xl -z-10" />
                    <div className="absolute -top-4 -left-4 w-24 h-24 bg-navy-500/20 rounded-2xl blur-xl -z-10" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
              Cómo Trabajamos
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mt-3 mb-4">
              Nuestro Proceso
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              Un enfoque sistemático para garantizar el éxito de cada operación
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Diagnóstico', desc: 'Analizamos sus necesidades y operaciones actuales' },
              { step: '02', title: 'Estrategia', desc: 'Diseñamos soluciones personalizadas' },
              { step: '03', title: 'Implementación', desc: 'Ejecutamos con precisión y eficiencia' },
              { step: '04', title: 'Optimización', desc: 'Mejoramos continuamente los resultados' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-6xl font-bold text-navy-100 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-navy-600">{item.desc}</p>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full">
                    <div className="w-full h-0.5 bg-navy-200" style={{ width: '80%' }} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              ¿Necesita una Solución Personalizada?
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
              Nuestro equipo de expertos está listo para diseñar la solución
              perfecta para las necesidades de su negocio.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 text-navy-900 font-semibold rounded-lg hover:bg-gold-400 transition-all"
            >
              Solicitar Consulta Gratuita
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
