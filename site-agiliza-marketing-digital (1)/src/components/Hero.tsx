import { ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-primary-light/10 blur-3xl rounded-bl-[100px]" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/2 bg-purple-50/50 blur-3xl rounded-tr-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Agência de Marketing Digital
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
              Transforme Visitantes em <span className="text-primary">Clientes Reais</span>
            </h1>
            
            <p className="text-lg text-slate-700 mb-8 leading-relaxed max-w-lg">
              Não basta ter um site. Você precisa de uma máquina de vendas. Criamos estratégias digitais que geram lucro, não apenas curtidas.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#services" 
                className="inline-flex justify-center items-center px-8 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover:shadow-lg hover:-translate-y-1"
              >
                Quero Vender Mais <ArrowRight className="ml-2" size={20} />
              </a>
              <a 
                href="#services" 
                className="inline-flex justify-center items-center px-8 py-4 rounded-full bg-white border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-all hover:border-slate-300"
              >
                Ver Soluções
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <CheckCircle size={20} />
                </div>
                <span className="font-medium text-slate-700 text-sm">Foco em ROI</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <CheckCircle size={20} />
                </div>
                <span className="font-medium text-slate-700 text-sm">Tecnologia Moderna</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <CheckCircle size={20} />
                </div>
                <span className="font-medium text-slate-700 text-sm">Resultados Rápidos</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-white">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2426&q=80" 
                alt="Painel de Marketing Digital" 
                className="w-full h-auto object-cover"
              />
              
              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-slate-100 max-w-xs animate-bounce-slow hidden md:block">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Crescimento Mensal</p>
                    <p className="text-lg font-bold text-slate-900">+127%</p>
                  </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
