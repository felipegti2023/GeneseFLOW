import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
const Footer = () => {
  const footerSections = [{
    title: "Produtos",
    links: [{
      label: "Masculino",
      href: "#"
    }, {
      label: "Feminino",
      href: "#"
    }, {
      label: "Infantil",
      href: "#"
    }, {
      label: "Lançamentos",
      href: "#"
    }, {
      label: "Promoções",
      href: "#"
    }]
  }, {
    title: "Marcas",
    links: [{
      label: "Nike",
      href: "#"
    }, {
      label: "Adidas",
      href: "#"
    }, {
      label: "Puma",
      href: "#"
    }, {
      label: "New Balance",
      href: "#"
    }, {
      label: "Vans",
      href: "#"
    }]
  }, {
    title: "Atendimento",
    links: [{
      label: "Central de Ajuda",
      href: "#"
    }, {
      label: "Trocas e Devoluções",
      href: "#"
    }, {
      label: "Guia de Tamanhos",
      href: "#"
    }, {
      label: "Frete Grátis",
      href: "#"
    }, {
      label: "Garantia",
      href: "#"
    }]
  }, {
    title: "Empresa",
    links: [{
      label: "Sobre Nós",
      href: "#"
    }, {
      label: "Trabalhe Conosco",
      href: "#"
    }, {
      label: "Imprensa",
      href: "#"
    }, {
      label: "Sustentabilidade",
      href: "#"
    }, {
      label: "Programa de Afiliados",
      href: "#"
    }]
  }];
  const socialLinks = [{
    icon: Facebook,
    href: "#",
    label: "Facebook"
  }, {
    icon: Instagram,
    href: "#",
    label: "Instagram"
  }, {
    icon: Twitter,
    href: "#",
    label: "Twitter"
  }, {
    icon: Youtube,
    href: "#",
    label: "YouTube"
  }];
  return <footer className="bg-foreground text-background">
      <div className="container py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-primary mb-4">GêneseFlow</h3>
            <p className="text-background/80 mb-6 leading-relaxed">
              Sua loja online de tênis premium. Oferecemos qualidade, conforto e 
              estilo para cada passo da sua jornada.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <span>contato@soleflow.com.br</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <span>(11) 9 9999-9999</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span>São Paulo, SP - Brasil</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map(section => <div key={section.title}>
              <h4 className="font-semibold mb-4 text-primary">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map(link => <li key={link.label}>
                    <a href={link.href} className="text-background/80 hover:text-primary transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>)}
              </ul>
            </div>)}
        </div>

        {/* Newsletter Subscription */}
        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="max-w-md">
            <h4 className="font-semibold mb-4 text-primary">
              Assine nossa Newsletter
            </h4>
            <p className="text-background/80 text-sm mb-4">
              Receba em primeira mão nossas ofertas exclusivas e lançamentos.
            </p>
            <div className="flex gap-2">
              <input type="email" placeholder="Seu melhor e-mail" className="flex-1 px-4 py-2 rounded-lg bg-background/10 border border-background/20 text-background placeholder:text-background/60 focus:outline-none focus:border-primary" />
              <button className="hero-button px-6 py-2 rounded-lg font-medium whitespace-nowrap">
                Inscrever
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-background/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-background/60 text-sm text-center md:text-left">
              © 2024 SoleFlow. Todos os direitos reservados.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map(social => <a key={social.label} href={social.href} className="text-background/60 hover:text-primary transition-colors" aria-label={social.label}>
                  <social.icon className="h-5 w-5" />
                </a>)}
            </div>

            {/* Legal Links */}
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-background/60 hover:text-primary transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-background/60 hover:text-primary transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;