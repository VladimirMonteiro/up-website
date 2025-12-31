import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Clock,
  Shield,
  Wrench,
} from "lucide-react";
import { Layout } from "../components/Layout";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

import teamImg from "../assets/team.png";
import heroImg from "../assets/hero-construction.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const valores = [
  {
    icon: Shield,
    title: "Segurança",
    description:
      "Priorizamos a segurança em todas as operações e equipamentos.",
  },
  {
    icon: Award,
    title: "Qualidade",
    description:
      "Oferecemos apenas equipamentos de primeira linha, sempre revisados.",
  },
  {
    icon: Users,
    title: "Compromisso",
    description: "Nosso compromisso é com a satisfação total do cliente.",
  },
  {
    icon: Clock,
    title: "Agilidade",
    description: "Entrega e atendimento rápidos para sua obra não parar.",
  },
];

const timeline = [
  {
    year: "2019",
    title: "Fundação",
    description:
      "A Up Locações nasceu com a missão de democratizar o acesso a ferramentas de qualidade.",
  },
  {
    year: "2021",
    title: "Expansão",
    description:
      "Ampliamos nosso catálogo e inauguramos nossa primeira filial.",
  },
  {
    year: "2023",
    title: "Modernização",
    description:
      "Investimos em tecnologia para melhorar a experiência do cliente.",
  },
  {
    year: "2024",
    title: "Consolidação",
    description: "Hoje somos referência em locação de ferramentas na região.",
  },
];

export default function SobreNos() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative bg-gradient-hero text-primary-foreground py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroImg}
            alt="Construção"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-up">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-accent font-semibold uppercase tracking-wider text-sm">
              Quem Somos
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold mt-2 mb-6">
              Construindo o futuro, uma ferramenta por vez
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Há mais de 7 anos, a Up Locações é sinônimo de qualidade e
              confiança no mercado de locação de equipamentos para construção
              civil.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-semibold uppercase tracking-wider text-sm">
                Nossa História
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                De uma pequena loja a referência no mercado
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  A Up Locações é uma empresa que nasceu da parceria de dois
                  amigos que juntos tem o objetivo de proporcionar ao mercado da
                  construção da civil uma ampla variedade de equipamentos para
                  locação. Sempre prezando pela qualidade, agilidade e pelo
                  atendimento personalizado para atender a demanda dos clientes.
                  Desde 2019 a Up é a parceria perfeita para sua obra, seja ela
                  uma simples reforma ou uma obra completa. Contamos com a
                  locação de andaimes, betoneiras, equipamentos para furação e
                  demolição, jardinagem e limpeza e ferramentas elétricas.
                  Também oferecemos o serviço de manutenção de betoneiras.
                  Estamos localizados na cidade de Esteio e atendemos toda a
                  região.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src={teamImg}
                  alt="Equipe Up Locações"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground rounded-xl p-6 shadow-xl">
                <p className="font-display text-4xl font-bold">7+</p>
                <p className="text-sm">Anos de experiência</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-secondary">
        <div className="container-up">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div
              variants={fadeInUp}
              className="bg-card rounded-xl p-8 shadow-card"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                Missão
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Fornecer equipamentos de qualidade para construção civil com
                excelência no atendimento, contribuindo para o sucesso de cada
                obra.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-card rounded-xl p-8 shadow-card"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                Visão
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Ser a empresa líder em locação de equipamentos para construção
                civil, reconhecida pela qualidade e inovação em nossos serviços.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-card rounded-xl p-8 shadow-card"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Heart className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                Valores
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Segurança, qualidade, compromisso com o cliente, ética, respeito
                ao meio ambiente e valorização das pessoas.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="section-padding">
        <div className="container-up">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.span
              variants={fadeInUp}
              className="text-accent font-semibold uppercase tracking-wider text-sm"
            >
              Nossos Pilares
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2"
            >
              O que nos move
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {valores.map((valor, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group bg-card rounded-xl p-6 shadow-card text-center hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-accent">
                  <valor.icon className="h-8 w-8 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {valor.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {valor.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-up">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.span
              variants={fadeInUp}
              className="text-accent font-semibold uppercase tracking-wider text-sm"
            >
              Nossa Trajetória
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="font-display text-3xl md:text-4xl font-bold mt-2"
            >
              Marcos importantes
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {timeline.map((item, index) => (
              <motion.div key={index} variants={fadeInUp} className="relative">
                <div className="text-accent font-display text-5xl font-bold mb-4">
                  {item.year}
                </div>
                <h3 className="font-display font-semibold text-xl mb-2">
                  {item.title}
                </h3>
                <p className="text-primary-foreground/70 text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-accent">
        <div className="container-up text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-accent-foreground mb-4">
              Faça parte da nossa história
            </h2>
            <p className="text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
              Entre em contato conosco e descubra como podemos ajudar no sucesso
              da sua obra.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold"
            >
              <Link to="/contato">
                <Wrench className="mr-2 h-5 w-5" />
                Fale Conosco
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
