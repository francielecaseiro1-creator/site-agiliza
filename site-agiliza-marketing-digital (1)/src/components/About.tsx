import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img 
                src="https://i.imgur.com/aWyLzO0.png" 
                alt="Equipe Agiliza Marketing" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply"></div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-orange-100 rounded-full -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-50 rounded-full -z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Por que escolher a <span className="text-blue-600">Agiliza</span>?
            </h2>
            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              Somos uma agência focada em resultados reais. Não entregamos apenas "likes", entregamos vendas e crescimento para o seu negócio através de estratégias digitais personalizadas.
            </p>
            <p className="text-lg text-slate-700 mb-8 leading-relaxed">
              Nossa equipe de especialistas combina criatividade com análise de dados para garantir que cada centavo investido traga retorno.
            </p>

            <div className="space-y-4">
              {[
                "Estratégias personalizadas para seu nicho",
                "Equipe multidisciplinar e experiente",
                "Foco total em ROI (Retorno sobre Investimento)",
                "Suporte ágil e transparente"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
