import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, MessageCircle, CheckCircle, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Layout } from "../components/Layout";
import { getFerramentaById, getFerramentasRelacionadas, getCategoriaById } from "../data/ferramentas";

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

export default function Ferramenta() {
  const { id } = useParams<{ id: string }>();
  const ferramenta = getFerramentaById(id || "");

  if (!ferramenta) {
    return (
      <Layout>
        <div className="section-padding container-up text-center">
          <h1 className="text-2xl font-display font-bold mb-4">Ferramenta não encontrada</h1>
          <Button asChild>
            <Link to="/ferramentas">Voltar ao catálogo</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const categoria = getCategoriaById(ferramenta.categoriaId);
  const relacionadas = getFerramentasRelacionadas(ferramenta);

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="bg-secondary py-4">
        <div className="container-up">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
              Início
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <Link to="/ferramentas" className="text-muted-foreground hover:text-primary transition-colors">
              Ferramentas
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <Link
              to={`/ferramentas?categoria=${ferramenta.categoriaId}`}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {ferramenta.categoria}
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground font-medium">{ferramenta.nome}</span>
          </nav>
        </div>
      </section>

      {/* Product Details */}
      <section className="section-padding">
        <div className="container-up">
          <Button
            asChild
            variant="ghost"
            className="mb-6 -ml-4 text-muted-foreground hover:text-foreground"
          >
            <Link to="/ferramentas">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar ao catálogo
            </Link>
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
                <img
                  src={categoryImages[ferramenta.categoriaId] || "/placeholder.svg"}
                  alt={ferramenta.nome}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-lg overflow-hidden bg-secondary cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <img
                      src={categoryImages[ferramenta.categoriaId] || "/placeholder.svg"}
                      alt={`${ferramenta.nome} - imagem ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <span className="text-accent font-semibold uppercase tracking-wider text-sm">
                  {ferramenta.categoria}
                </span>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
                  {ferramenta.nome}
                </h1>
              </div>

              <p className="text-muted-foreground text-lg leading-relaxed">
                {ferramenta.descricaoCompleta}
              </p>

              {/* Characteristics */}
              <div className="bg-secondary rounded-xl p-6">
                <h3 className="font-display font-semibold text-lg text-foreground mb-4">
                  Características Técnicas
                </h3>
                <ul className="space-y-3">
                  {ferramenta.caracteristicas.map((caracteristica, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{caracteristica}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent hover:bg-accent-dark text-accent-foreground font-semibold flex-1 btn-shine"
                >
                  <a href="https://wa.me/5551999134363" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Solicitar via WhatsApp
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="flex-1"
                >
                  <Link to="/contato">
                    <Phone className="mr-2 h-5 w-5" />
                    Entrar em Contato
                  </Link>
                </Button>
              </div>

              {/* Info box */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                <p className="text-sm text-foreground">
                  <strong>Precisa de ajuda?</strong> Nossa equipe está pronta para orientar você 
                  na escolha do equipamento ideal para sua obra.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relacionadas.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="container-up">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8">
              Ferramentas Relacionadas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relacionadas.map((item) => (
                <Link
                  key={item.id}
                  to={`/ferramenta/${item.id}`}
                  className="group block bg-card rounded-xl overflow-hidden shadow-card card-hover"
                >
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img
                      src={categoryImages[item.categoriaId] || "/placeholder.svg"}
                      alt={item.nome}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.nome}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                      {item.descricao}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
