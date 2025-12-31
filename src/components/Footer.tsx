import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main footer content */}
      <div className="container-up py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-accent-foreground font-display font-bold text-xl">
                    UP
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl">Up Locações</h3>
                <p className="text-sm text-primary-foreground/70">
                  Ferramentas para Construção
                </p>
              </div>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Há mais de 7 anos oferecendo as melhores ferramentas e
              equipamentos para construção civil com qualidade e confiança.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/uplocacoesesteio?locale=pt_BR"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>

              <a
                href="https://www.instagram.com/uplocacoes.esteio/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  to="/ferramentas"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Ferramentas
                </Link>
              </li>
              <li>
                <Link
                  to="/sobre"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link
                  to="/contato"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">
              Categorias
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/ferramentas?categoria=betoneiras"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Betoneiras
                </Link>
              </li>
              <li>
                <Link
                  to="/ferramentas?categoria=andaimes"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Andaimes
                </Link>
              </li>
              <li>
                <Link
                  to="/ferramentas?categoria=compactadores"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Compactadores
                </Link>
              </li>
              <li>
                <Link
                  to="/ferramentas?categoria=geradores"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Geradores
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  Avenida Pres. Vargas, 3630
                  <br />
                  Centro Esteio, Rio Grande do Sul - RS
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <a
                  href="tel:+5511999999999"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  (51) 99913-4363
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:contato@uplocacoes.com.br"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  contato@uplocacoes.com.br
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  Seg - Sex: 8h às 18h
                  <br />
                  Sáb: 8h às 12h
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-up py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/60 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Up Locações. Todos os direitos
              reservados.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link
                to="#"
                className="text-primary-foreground/60 hover:text-accent transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link
                to="#"
                className="text-primary-foreground/60 hover:text-accent transition-colors"
              >
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
