import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Filter, ChevronRight, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Layout } from "../components/Layout";
import { categorias, ferramentas, getFerramentasByCategoria } from "../data/ferramentas";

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
      staggerChildren: 0.05,
    },
  },
};

export default function Ferramentas() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  
  const selectedCategoria = searchParams.get("categoria") || "";

  const filteredFerramentas = useMemo(() => {
    let result = selectedCategoria
      ? getFerramentasByCategoria(selectedCategoria)
      : ferramentas;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (f) =>
          f.nome.toLowerCase().includes(term) ||
          f.descricao.toLowerCase().includes(term) ||
          f.categoria.toLowerCase().includes(term)
      );
    }

    return result;
  }, [selectedCategoria, searchTerm]);

  const handleCategoriaClick = (categoriaId: string) => {
    if (selectedCategoria === categoriaId) {
      searchParams.delete("categoria");
    } else {
      searchParams.set("categoria", categoriaId);
    }
    setSearchParams(searchParams);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSearchParams({});
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-hero text-primary-foreground py-16 md:py-24">
        <div className="container-up">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Nossas <span className="text-accent">Ferramentas</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Explore nosso catálogo completo de equipamentos para construção civil. 
              Qualidade e segurança para sua obra.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Content */}
      <section className="section-padding">
        <div className="container-up">
          {/* Search & Filters Bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar ferramentas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="h-5 w-5 text-muted-foreground" />
              {categorias.map((categoria) => (
                <Button
                  key={categoria.id}
                  variant={selectedCategoria === categoria.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoriaClick(categoria.id)}
                  className={
                    selectedCategoria === categoria.id
                      ? "bg-accent hover:bg-accent-dark text-accent-foreground"
                      : ""
                  }
                >
                  {categoria.nome}
                </Button>
              ))}
              {(selectedCategoria || searchTerm) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-muted-foreground"
                >
                  <X className="h-4 w-4 mr-1" />
                  Limpar
                </Button>
              )}
            </div>
          </div>

          {/* Results count */}
          <p className="text-muted-foreground mb-6">
            {filteredFerramentas.length} ferramenta(s) encontrada(s)
            {selectedCategoria && (
              <span>
                {" "}em{" "}
                <span className="font-medium text-foreground">
                  {categorias.find((c) => c.id === selectedCategoria)?.nome}
                </span>
              </span>
            )}
          </p>

          {/* Tools Grid */}
          {filteredFerramentas.length > 0 ? (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredFerramentas.map((ferramenta) => (
                <motion.div key={ferramenta.id} variants={fadeInUp}>
                  <Link
                    to={`/ferramenta/${ferramenta.id}`}
                    className="group block bg-card rounded-xl overflow-hidden shadow-card card-hover h-full"
                  >
                    <div className="aspect-square overflow-hidden bg-secondary">
                      <img
                        src={categoryImages[ferramenta.categoriaId] || "/placeholder.svg"}
                        alt={ferramenta.nome}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-xs text-accent font-medium uppercase tracking-wider">
                        {ferramenta.categoria}
                      </span>
                      <h3 className="font-display font-semibold text-lg text-foreground mt-1 group-hover:text-primary transition-colors">
                        {ferramenta.nome}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                        {ferramenta.descricao}
                      </p>
                      <div className="mt-4 flex items-center text-accent font-medium text-sm">
                        Ver detalhes
                        <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">
                Nenhuma ferramenta encontrada.
              </p>
              <Button onClick={clearFilters}>Limpar Filtros</Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
