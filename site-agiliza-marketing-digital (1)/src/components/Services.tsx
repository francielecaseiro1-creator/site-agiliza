import { 
  Globe, 
  Smartphone, 
  Palette, 
  Share2, 
  TrendingUp, 
  MapPin, 
  Layout 
} from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  // Lista de serviços oferecidos pela agência
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Sites de Alta Conversão",
    description: "Não fazemos apenas sites bonitos. Criamos páginas otimizadas para vender, rápidas e que funcionam em qualquer celular."
  },
  {
    icon: <Layout className="w-6 h-6" />,
    title: "Landing Pages que Vendem",
    description: "Páginas focadas em uma única ação: transformar o visitante em lead ou cliente. Ideal para lançamentos e promoções."
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Aplicativos Personalizados",
    description: "Tenha seu próprio app na Apple Store e Google Play. Fidelize clientes e aumente o valor da sua marca."
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Identidade Visual Premium",
    description: "Uma marca forte transmite confiança. Criamos logos e identidades visuais que posicionam sua empresa como líder."
  },
  {
    icon: <Share2 className="w-6 h-6" />,
    title: "Gestão de Redes Sociais",
    description: "Transforme seguidores em fãs. Criamos conteúdo estratégico que engaja e prepara sua audiência para a compra."
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Tráfego Pago (Ads)",
    description: "Pare de depender da sorte. Colocamos sua oferta na frente de quem já está procurando pelo que você vende."
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Domínio Local (Google)",
    description: "Seja encontrado por quem está perto de você. Otimizamos seu Google Meu Negócio para atrair clientes da região."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Soluções completas para sua <span className="text-primary">presença digital</span>
          </h2>
          <p className="text-lg text-slate-700">
            Da criação da marca à aquisição de clientes, oferecemos tudo o que você precisa para crescer online.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
            >
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-700 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
