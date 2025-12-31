import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";

import logo from "../assets/logo_up.png";

const navigation = [
  { name: "Início", href: "/" },
  { name: "Ferramentas", href: "/ferramentas" },
  { name: "Sobre Nós", href: "/sobre" },
  { name: "Contato", href: "/contato" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container-up">
          <div className="flex items-center justify-between py-2 text-sm">
            <div className="hidden sm:flex items-center gap-6">
              <a
                href="tel:+5551999134363"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Phone className="h-4 w-4" />
                (51) 99913-4363
              </a>
              <a
                href="mailto:contato@uplocacoes.com.br"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4" />
                contato@uplocacoes.com.br
              </a>
            </div>
            <div className="flex items-center gap-2 text-accent font-medium sm:ml-auto">
              <span className="hidden sm:inline">Aluguel rápido e seguro</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-card/95 backdrop-blur-md shadow-md">
        <div className="container-up">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="relative">
                <div className="rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center p-1.5">
                  <img
                    style={{width: '80px', height: '80px'}}
                    src={logo}
                    alt="Logo Up Locações"
                    className="w-10 h-10 object-contain"
                  />
                </div>
              </div>

              <div className="hidden sm:block">
                <h1 className="font-display font-bold text-xl text-primary leading-tight">
                  Up Locações
                </h1>
                <p className="text-xs text-muted-foreground">
                  Ferramentas para Construção
                </p>
              </div>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    isActive(item.href)
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-secondary hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Button
                asChild
                className="bg-accent hover:bg-accent-dark text-accent-foreground font-semibold btn-shine"
              >
                <Link to="/contato">Solicitar Orçamento</Link>
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-secondary text-foreground"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border-t border-border"
          >
            <div className="container-up py-4">
              <nav className="flex flex-col gap-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      isActive(item.href)
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <Button
                  asChild
                  className="mt-4 bg-accent hover:bg-accent-dark text-accent-foreground font-semibold"
                >
                  <Link to="/contato" onClick={() => setMobileMenuOpen(false)}>
                    Solicitar Orçamento
                  </Link>
                </Button>
              </nav>

              {/* Mobile contact info */}
              <div className="mt-6 pt-6 border-t border-border space-y-3">
                <a
                  href="tel:+5551999134363"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  (51) 99913-4363
                </a>
                <a
                  href="mailto:contato@uplocacoes.com.br"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  contato@uplocacoes.com.br
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
