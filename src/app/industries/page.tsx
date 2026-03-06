'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRightIcon,
  CheckIcon,
  FactoryIcon,
  CartIcon,
  ChipIcon,
  LeafIcon,
  CarIcon,
  PillIcon,
} from '@/components/Icons';

const industries = [
  {
    id: 'manufacturing',
    icon: FactoryIcon,
    title: 'Manufactura',
    description: 'Soluciones logísticas especializadas para cadenas de producción industrial, gestión de componentes y materias primas.',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&h=500&fit=crop',
    benefits: [
      'Gestión de inventarios JIT (Just-in-Time)',
      'Importación de maquinaria y componentes',
      'Consolidación de proveedores',
      'Control de calidad en origen',
    ],
    stats: { clients: '120+', countries: '25' },
  },
  {
    id: 'retail',
    icon: CartIcon,
    title: 'Retail y E-commerce',
    description: 'Logística omnicanal para el sector retail, fulfillment de e-commerce y distribución nacional.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
    benefits: [
      'Fulfillment y última milla',
      'Gestión de devoluciones',
      'Almacenamiento estratégico',
      'Integración con plataformas e-commerce',
    ],
    stats: { clients: '85+', countries: '12' },
  },
  {
    id: 'technology',
    icon: ChipIcon,
    title: 'Tecnología',
    description: 'Manejo especializado de equipos electrónicos, componentes sensibles y productos de alto valor.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop',
    benefits: [
      'Transporte de alto valor asegurado',
      'Cadena de frío para componentes',
      'Certificaciones de seguridad',
      'Tracking en tiempo real',
    ],
    stats: { clients: '60+', countries: '30' },
  },
  {
    id: 'agriculture',
    icon: LeafIcon,
    title: 'Agroindustria',
    description: 'Logística especializada para productos agrícolas, perecederos y commodities con cadena de frío.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=500&fit=crop',
    benefits: [
      'Cadena de frío certificada',
      'Exportación de perecederos',
      'Certificaciones fitosanitarias',
      'Almacenamiento refrigerado',
    ],
    stats: { clients: '95+', countries: '18' },
  },
  {
    id: 'automotive',
    icon: CarIcon,
    title: 'Automotriz',
    description: 'Soluciones para OEMs y proveedores tier 1-3, importación de autopartes y logística de producción.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=500&fit=crop',
    benefits: [
      'Logística de producción secuenciada',
      'Gestión de autopartes',
      'Servicios milk run',
      'Cross-docking especializado',
    ],
    stats: { clients: '45+', countries: '15' },
  },
  {
    id: 'pharma',
    icon: PillIcon,
    title: 'Farmacéutica',
    description: 'Logística certificada GDP para productos farmacéuticos, dispositivos médicos y productos de salud.',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&h=500&fit=crop',
    benefits: [
      'Certificación GDP/GMP',
      'Cadena de frío validada',
      'Trazabilidad completa',
      'Almacenes habilitados COFEPRIS',
    ],
    stats: { clients: '35+', countries: '20' },
  },
];

export default function IndustriesPage() {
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
              Sectores
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6">
              Experiencia Especializada en
              <span className="text-gold-500"> Diversas Industrias</span>
            </h1>
            <p className="text-xl text-white/70">
              Conocemos las necesidades únicas de cada sector y ofrecemos soluciones
              personalizadas que impulsan la competitividad de nuestros clientes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.id}
                id={industry.id}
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
                    <industry.icon className="w-7 h-7 text-gold-500" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
                    {industry.title}
                  </h2>
                  <p className="text-navy-600 text-lg mb-6">
                    {industry.description}
                  </p>

                  {/* Stats */}
                  <div className="flex gap-8 mb-8">
                    <div>
                      <div className="text-2xl font-bold text-gold-600">{industry.stats.clients}</div>
                      <div className="text-sm text-navy-500">Clientes Activos</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gold-600">{industry.stats.countries}</div>
                      <div className="text-sm text-navy-500">Países</div>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {industry.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-navy-700">
                        <span className="w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckIcon className="w-3 h-3 text-white" />
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 text-white font-semibold rounded-lg hover:bg-navy-800 transition-all"
                  >
                    Solicitar Información
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>

                {/* Image */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative">
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="w-full rounded-2xl shadow-lg"
                    />
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gold-500/20 rounded-2xl blur-xl -z-10" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
              Por Qué Elegirnos
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mt-3 mb-4">
              Experiencia que Marca la Diferencia
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Conocimiento Sectorial',
                desc: 'Equipos especializados que entienden las particularidades de cada industria.',
              },
              {
                title: 'Soluciones a Medida',
                desc: 'Diseñamos operaciones logísticas adaptadas a sus procesos productivos.',
              },
              {
                title: 'Certificaciones',
                desc: 'Cumplimos con los estándares más exigentes de cada sector.',
              },
              {
                title: 'Red Global',
                desc: 'Presencia en los principales mercados y rutas comerciales.',
              },
              {
                title: 'Tecnología',
                desc: 'Plataformas digitales para visibilidad y control total.',
              },
              {
                title: 'Soporte 24/7',
                desc: 'Equipo de operaciones disponible en cualquier momento.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-navy-600">{item.desc}</p>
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
              ¿No Ve su Industria?
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
              Atendemos diversos sectores con soluciones personalizadas.
              Contáctenos para conocer cómo podemos apoyar su operación.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 text-navy-900 font-semibold rounded-lg hover:bg-gold-400 transition-all"
            >
              Hablemos de su Proyecto
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
