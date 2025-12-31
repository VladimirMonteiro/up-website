import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Clock,
  Wrench,
  Award,
  Phone,
  CheckCircle,
  ChevronRight,
  Star,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Layout } from "../components/Layout";
import { categorias, getFerramentasDestaque } from "../data/ferramentas";

import heroImage from "../assets/hero-construction.jpg";
import betoneiraImg from "../assets/betoneira.jpg";
import andaimeImg from "../assets/andaime.jpg";
import compactadorImg from "../assets/compactador.jpg";
import geradorImg from "../assets/gerador.jpg";
import ferramentasImg from "../assets/ferramentas-manuais.jpg";
import segurancaImg from "../assets/seguranca.jpg";

const categoryImages: Record<string, string> = {
  betoneiras: betoneiraImg,
  andaimes: andaimeImg,
  compactadores: compactadorImg,
  geradores: geradorImg,
  "ferramentas-manuais": ferramentasImg,
  "equipamentos-seguranca": segurancaImg,
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const diferenciais = [
  {
    icon: Shield,
    title: "Equipamentos Seguros",
    description:
      "Todos os equipamentos passam por rigorosa manutenção e são certificados conforme normas de segurança.",
  },
  {
    icon: Clock,
    title: "Entrega Rápida",
    description:
      "Entregamos em até 24h na região metropolitana. Agilidade para sua obra não parar.",
  },
  {
    icon: Wrench,
    title: "Suporte Técnico",
    description:
      "Equipe especializada para orientação de uso e assistência durante toda a locação.",
  },
  {
    icon: Award,
    title: "Qualidade Garantida",
    description:
      "Mais de 10 anos de experiência oferecendo as melhores ferramentas do mercado.",
  },
];

const depoimentos = [
  {
    nome: "Carlos Silva",
    empresa: "CS Construções",
    depoimento:
      "Excelente atendimento e equipamentos de primeira qualidade. A Up Locações é nossa parceira há 5 anos.",
    rating: 5,
  },
  {
    nome: "Maria Santos",
    empresa: "Arquitetura MS",
    depoimento:
      "Sempre encontro tudo que preciso para minhas obras. Entrega rápida e preços justos.",
    rating: 5,
  },
  {
    nome: "João Pereira",
    empresa: "JP Reformas",
    depoimento:
      "O suporte técnico é sensacional. Me ajudaram muito na escolha dos equipamentos certos.",
    rating: 5,
  },
];

const Index = () => {
  const ferramentasDestaque = getFerramentasDestaque();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Construção civil com equipamentos"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
        </div>

        {/* Content */}
        <div className="relative container-up py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm text-accent px-4 py-2 rounded-full mb-6"
            >
              <Award className="h-4 w-4" />
              <span className="text-sm font-medium">
                +7 anos de experiência
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
            >
              As melhores ferramentas para sua{" "}
              <span className="text-accent">construção</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed"
            >
              Locação de equipamentos profissionais para construção civil.
              Betoneiras, andaimes, compactadores e muito mais com qualidade e
              segurança garantidas.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent-dark text-accent-foreground font-semibold text-lg px-8 btn-shine"
              >
                <Link to="/ferramentas">
                  Ver Catálogo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-blue-600 text-white hover:bg-blue-700 font-semibold text-lg px-8 gap-2 ring-2 ring-transparent hover:ring-blue-300 transition-all"
              >
                <Link to="/contato" className="flex items-center">
                  <Phone className="h-5 w-5" />
                  Fale Conosco
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeInUp}
              className="mt-12 grid grid-cols-3 gap-8"
            >
              {[
                { value: "100+", label: "Equipamentos" },
                { value: "1000+", label: "Clientes" },
                { value: "7+", label: "Anos" },
              ].map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <p className="text-3xl md:text-4xl font-display font-bold text-accent">
                    {stat.value}
                  </p>
                  <p className="text-primary-foreground/70 text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 rounded-full bg-accent"
            />
          </div>
        </motion.div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-secondary">
        <div className="container-up">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.span
              variants={fadeInUp}
              className="text-accent font-semibold uppercase tracking-wider text-sm"
            >
              Nosso Catálogo
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2"
            >
              Categorias de Ferramentas
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground mt-4 max-w-2xl mx-auto"
            >
              Encontre a ferramenta ideal para sua obra. Temos equipamentos para
              todas as etapas da construção.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {categorias.map((categoria) => (
              <motion.div key={categoria.id} variants={fadeInUp}>
                <Link
                  to={`/ferramentas?categoria=${categoria.id}`}
                  className="group block bg-card rounded-xl overflow-hidden shadow-card card-hover"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={categoryImages[categoria.id] || "/placeholder.svg"}
                      alt={categoria.nome}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-semibold text-xl text-foreground group-hover:text-primary transition-colors">
                      {categoria.nome}
                    </h3>
                    <p className="text-muted-foreground mt-2 text-sm line-clamp-2">
                      {categoria.descricao}
                    </p>
                    <div className="mt-4 flex items-center text-accent font-medium text-sm">
                      Ver ferramentas
                      <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary-dark"
            >
              <Link to="/ferramentas">
                Ver Todas as Ferramentas
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container-up">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.span
              variants={fadeInUp}
              className="text-accent font-semibold uppercase tracking-wider text-sm"
            >
              Por que nos escolher
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2"
            >
              A Up Locações é diferente
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {diferenciais.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-accent group-hover:shadow-accent">
                  <item.icon className="h-8 w-8 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Tools Section */}
      <section className="section-padding bg-primary">
        <div className="container-up">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.span
              variants={fadeInUp}
              className="text-accent font-semibold uppercase tracking-wider text-sm"
            >
              Destaques
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mt-2"
            >
              Ferramentas em Destaque
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {ferramentasDestaque.map((ferramenta) => (
              <motion.div key={ferramenta.id} variants={fadeInUp}>
                <Link
                  to={`/ferramenta/${ferramenta.id}`}
                  className="group block bg-card rounded-xl overflow-hidden card-hover"
                >
                  <div className="aspect-square overflow-hidden bg-secondary">
                    <img
                      src={
                        categoryImages[ferramenta.categoriaId] ||
                        "/placeholder.svg"
                      }
                      alt={ferramenta.nome}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs text-accent font-medium uppercase tracking-wider">
                      {ferramenta.categoria}
                    </span>
                    <h3 className="font-display font-semibold text-foreground mt-1 group-hover:text-primary transition-colors">
                      {ferramenta.nome}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                      {ferramenta.descricao}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding">
        <div className="container-up">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.span
              variants={fadeInUp}
              className="text-accent font-semibold uppercase tracking-wider text-sm"
            >
              Depoimentos
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2"
            >
              O que nossos clientes dizem
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {depoimentos.map((depoimento, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-card rounded-xl p-6 shadow-card"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(depoimento.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground italic mb-6">
                  "{depoimento.depoimento}"
                </p>
                <div>
                  <p className="font-display font-semibold text-foreground">
                    {depoimento.nome}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {depoimento.empresa}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-accent to-accent-light">
        <div className="container-up">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-accent-foreground mb-4">
              Pronto para começar sua obra?
            </h2>
            <p className="text-accent-foreground/80 text-lg mb-8">
              Entre em contato conosco e solicite um orçamento sem compromisso.
              Nossa equipe está pronta para atender você.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold text-lg px-8"
              >
                <Link to="/contato">
                  Solicitar Orçamento
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10 font-semibold text-lg px-8"
              >
                <a
                  href="https://wa.me/5551999134363"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
