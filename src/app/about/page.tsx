'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  GlobeIcon,
  ShieldIcon,
  UsersIcon,
  ChartIcon,
  ArrowRightIcon,
  CheckIcon,
  LinkedInIcon,
} from '@/components/Icons';

const values = [
  {
    icon: ShieldIcon,
    title: 'Integridad',
    description: 'Actuamos con transparencia y honestidad en cada operación.',
  },
  {
    icon: GlobeIcon,
    title: 'Excelencia Global',
    description: 'Aplicamos los más altos estándares internacionales.',
  },
  {
    icon: UsersIcon,
    title: 'Compromiso',
    description: 'Su éxito es nuestra prioridad número uno.',
  },
  {
    icon: ChartIcon,
    title: 'Innovación',
    description: 'Mejora continua en procesos y tecnología.',
  },
];

const milestones = [
  { year: '2003', title: 'Fundación', description: 'Inicio de operaciones en Ciudad de México' },
  { year: '2008', title: 'Expansión Regional', description: 'Apertura de oficinas en Monterrey y Guadalajara' },
  { year: '2012', title: 'Alianzas Globales', description: 'Partnerships con navieras y aerolíneas líderes' },
  { year: '2017', title: 'Transformación Digital', description: 'Plataforma de tracking en tiempo real' },
  { year: '2021', title: 'Presencia Internacional', description: 'Oficinas en USA, España y China' },
  { year: '2024', title: 'Liderazgo', description: 'Top 10 en comercio exterior latinoamericano' },
];

const team = [
  {
    name: 'Carlos Mendoza',
    role: 'CEO & Fundador',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
  },
  {
    name: 'María García',
    role: 'Directora de Operaciones',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
  },
  {
    name: 'Roberto Sánchez',
    role: 'Director Comercial',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
  },
  {
    name: 'Ana Martínez',
    role: 'Directora de Logística',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
  },
];

export default function AboutPage() {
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
              Sobre Nosotros
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6">
              Conectando Mercados,
              <br />
              <span className="text-gold-500">Construyendo Futuro</span>
            </h1>
            <p className="text-xl text-white/70">
              Más de dos décadas de experiencia impulsando el comercio internacional
              y la logística de empresas en toda Latinoamérica.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gray-50 rounded-2xl p-8 lg:p-10 h-full">
                <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mb-6">
                  <GlobeIcon className="w-7 h-7 text-gold-500" />
                </div>
                <h2 className="text-2xl font-bold text-navy-900 mb-4">Nuestra Misión</h2>
                <p className="text-navy-600 text-lg leading-relaxed">
                  Facilitar el comercio internacional y la logística de nuestros clientes,
                  brindando soluciones integrales, innovadoras y personalizadas que impulsen
                  su competitividad en mercados globales.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-navy-900 rounded-2xl p-8 lg:p-10 h-full">
                <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center mb-6">
                  <ChartIcon className="w-7 h-7 text-navy-900" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">Nuestra Visión</h2>
                <p className="text-white/70 text-lg leading-relaxed">
                  Ser el socio estratégico líder en comercio exterior y logística en
                  Latinoamérica, reconocidos por nuestra excelencia operativa, innovación
                  tecnológica y compromiso con el éxito de nuestros clientes.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
              Nuestros Valores
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mt-3">
              Los Pilares de Nuestra Cultura
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm"
              >
                <div className="w-16 h-16 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-3">{value.title}</h3>
                <p className="text-navy-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
              Nuestra Historia
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mt-3">
              Un Camino de Crecimiento
            </h2>
          </motion.div>

          <div className="relative">
            {/* Line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-navy-200 lg:-translate-x-1/2" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 lg:left-1/2 w-4 h-4 bg-gold-500 rounded-full border-4 border-white lg:-translate-x-1/2 z-10" />

                  {/* Content */}
                  <div className={`flex-1 pl-12 lg:pl-0 ${index % 2 === 0 ? 'lg:pr-20 lg:text-right' : 'lg:pl-20'}`}>
                    <span className="text-gold-600 font-bold text-lg">{milestone.year}</span>
                    <h3 className="text-xl font-bold text-navy-900 mt-1">{milestone.title}</h3>
                    <p className="text-navy-600 mt-2">{milestone.description}</p>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
              Equipo Directivo
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mt-3 mb-4">
              Liderazgo con Experiencia
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              Nuestro equipo ejecutivo combina décadas de experiencia en comercio
              internacional, logística y gestión empresarial.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                    <a
                      href="#"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-navy-900 hover:bg-gold-500 transition-colors"
                    >
                      <LinkedInIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-navy-900">{member.name}</h3>
                <p className="text-navy-600">{member.role}</p>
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
              ¿Listo para Trabajar con Nosotros?
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
              Descubra cómo nuestra experiencia puede impulsar el éxito de su negocio
              en mercados internacionales.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 text-navy-900 font-semibold rounded-lg hover:bg-gold-400 transition-all"
            >
              Contáctenos
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
