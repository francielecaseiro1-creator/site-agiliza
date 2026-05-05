import { Facebook, Instagram } from 'lucide-react';
import { useState } from 'react';
import LegalModal from './LegalModal';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const privacyContent = (
    <div className="space-y-4 text-sm md:text-base">
      <p><strong>Última atualização: {new Date().getFullYear()}</strong></p>
      <p>A Agiliza Marketing Digital ("nós", "nosso") opera o site agilizamarketingdigital.com (o "Serviço"). Esta página informa sobre nossas políticas relativas à coleta, uso e divulgação de dados pessoais quando você usa nosso Serviço e as escolhas que você tem associadas a esses dados.</p>
      
      <h3 className="text-lg font-bold text-slate-900 mt-6">1. Coleta e Uso de Informações</h3>
      <p>Coletamos vários tipos diferentes de informações para diversas finalidades, para fornecer e melhorar nosso Serviço para você.</p>
      
      <h4 className="font-semibold text-slate-800 mt-4">Tipos de Dados Coletados</h4>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Dados Pessoais:</strong> Ao usar nosso Serviço, podemos solicitar que você nos forneça certas informações de identificação pessoal que podem ser usadas para contatá-lo ou identificá-lo ("Dados Pessoais"). As informações de identificação pessoal podem incluir, mas não se limitam a: Endereço de e-mail, Nome e sobrenome, Número de telefone, Cookies e Dados de Uso.</li>
        <li><strong>Dados de Uso:</strong> Também podemos coletar informações sobre como o Serviço é acessado e usado ("Dados de Uso"). Esses Dados de Uso podem incluir informações como o endereço de protocolo da Internet do seu computador (por exemplo, endereço IP), tipo de navegador, versão do navegador, as páginas do nosso Serviço que você visita, a hora e a data da sua visita, o tempo gasto nessas páginas, identificadores exclusivos de dispositivos e outros dados de diagnóstico.</li>
      </ul>

      <h3 className="text-lg font-bold text-slate-900 mt-6">2. Uso de Dados</h3>
      <p>A Agiliza Marketing Digital usa os dados coletados para diversos fins:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Para fornecer e manter o Serviço</li>
        <li>Para notificá-lo sobre alterações em nosso Serviço</li>
        <li>Para permitir que você participe de recursos interativos de nosso Serviço ao optar por fazê-lo</li>
        <li>Para fornecer atendimento e suporte ao cliente</li>
        <li>Para fornecer análises ou informações valiosas para que possamos melhorar o Serviço</li>
        <li>Para monitorar o uso do Serviço</li>
        <li>Para detectar, prevenir e resolver problemas técnicos</li>
      </ul>

      <h3 className="text-lg font-bold text-slate-900 mt-6">3. Rastreamento e Cookies</h3>
      <p>Usamos cookies e tecnologias de rastreamento semelhantes para rastrear a atividade em nosso Serviço e manter certas informações. Você pode instruir seu navegador a recusar todos os cookies ou a indicar quando um cookie está sendo enviado.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">4. Segurança dos Dados</h3>
      <p>A segurança dos seus dados é importante para nós, mas lembre-se de que nenhum método de transmissão pela Internet ou método de armazenamento eletrônico é 100% seguro. Embora nos esforcemos para usar meios comercialmente aceitáveis para proteger seus Dados Pessoais, não podemos garantir sua segurança absoluta.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">5. Prestadores de Serviços</h3>
      <p>Podemos empregar empresas e indivíduos terceirizados para facilitar nosso Serviço ("Prestadores de Serviços"), para fornecer o Serviço em nosso nome, para realizar serviços relacionados ao Serviço ou para nos ajudar a analisar como nosso Serviço é usado.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">6. Links para Outros Sites</h3>
      <p>Nosso Serviço pode conter links para outros sites que não são operados por nós. Se você clicar em um link de terceiros, será direcionado para o site desse terceiro. Aconselhamos vivamente que reveja a Política de Privacidade de cada site que visita.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">7. Alterações a Esta Política de Privacidade</h3>
      <p>Podemos atualizar nossa Política de Privacidade de tempos em tempos. Recomendamos que você reveja esta Política de Privacidade periodicamente para quaisquer alterações.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">8. Contato</h3>
      <p>Se você tiver alguma dúvida sobre esta Política de Privacidade, entre em contato conosco através do formulário em nosso site ou pelo WhatsApp.</p>
    </div>
  );

  const termsContent = (
    <div className="space-y-4 text-sm md:text-base">
      <p><strong>Última atualização: {new Date().getFullYear()}</strong></p>
      <p>Por favor, leia estes Termos de Uso ("Termos", "Termos de Uso") cuidadosamente antes de usar o site operado pela Agiliza Marketing Digital ("nós", "nosso").</p>
      <p>Seu acesso e uso do Serviço estão condicionados à sua aceitação e conformidade com estes Termos. Estes Termos se aplicam a todos os visitantes, usuários e outras pessoas que acessam ou usam o Serviço.</p>
      
      <h3 className="text-lg font-bold text-slate-900 mt-6">1. Contas</h3>
      <p>Ao criar uma conta conosco, você deve nos fornecer informações precisas, completas e atuais em todos os momentos. O não cumprimento disso constitui uma violação dos Termos, o que pode resultar no encerramento imediato de sua conta em nosso Serviço.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">2. Propriedade Intelectual</h3>
      <p>O Serviço e seu conteúdo original, recursos e funcionalidades são e permanecerão de propriedade exclusiva da Agiliza Marketing Digital e de seus licenciadores. O Serviço é protegido por direitos autorais, marcas registradas e outras leis do Brasil e de outros países.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">3. Links Para Outros Sites</h3>
      <p>Nosso Serviço pode conter links para sites ou serviços de terceiros que não são de propriedade ou controlados pela Agiliza Marketing Digital. A Agiliza Marketing Digital não tem controle e não assume responsabilidade pelo conteúdo, políticas de privacidade ou práticas de quaisquer sites ou serviços de terceiros.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">4. Rescisão</h3>
      <p>Podemos rescindir ou suspender o acesso ao nosso Serviço imediatamente, sem aviso prévio ou responsabilidade, por qualquer motivo, inclusive, sem limitação, se você violar os Termos.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">5. Limitação de Responsabilidade</h3>
      <p>Em nenhum caso a Agiliza Marketing Digital, nem seus diretores, funcionários, parceiros, agentes, fornecedores ou afiliados, serão responsáveis por quaisquer danos indiretos, incidentais, especiais, consequenciais ou punitivos, incluindo, sem limitação, perda de lucros, dados, uso, boa vontade ou outras perdas intangíveis, resultantes de (i) seu acesso ou uso ou incapacidade de acessar ou usar o Serviço; (ii) qualquer conduta ou conteúdo de terceiros no Serviço; (iii) qualquer conteúdo obtido do Serviço; e (iv) acesso não autorizado, uso ou alteração de suas transmissões ou conteúdo, seja com base em garantia, contrato, ato ilícito (incluindo negligência) ou qualquer outra teoria legal, quer tenhamos sido informados ou não da possibilidade de tais danos.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">6. Lei Aplicável</h3>
      <p>Estes Termos serão regidos e interpretados de acordo com as leis do Brasil, sem levar em conta seus conflitos de disposições legais.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">7. Alterações</h3>
      <p>Reservamo-nos o direito, a nosso exclusivo critério, de modificar ou substituir estes Termos a qualquer momento. Se uma revisão for material, tentaremos fornecer um aviso com pelo menos 30 dias de antecedência antes que quaisquer novos termos entrem em vigor. O que constitui uma alteração material será determinado a nosso exclusivo critério.</p>

      <h3 className="text-lg font-bold text-slate-900 mt-6">8. Contate-nos</h3>
      <p>Se você tiver alguma dúvida sobre estes Termos, entre em contato conosco.</p>
    </div>
  );

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <img src="https://i.imgur.com/yxjbTha.png" alt="Agiliza Marketing Digital" className="h-10 w-10 rounded-full object-cover bg-white" />
              <span className="font-display font-bold text-xl text-white">Agiliza Marketing Digital</span>
            </a>
            <p className="max-w-xs leading-relaxed mb-6">
              Sua parceira estratégica para crescimento digital. Transformamos ideias em resultados através de tecnologia e marketing.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/agilizamarketingdigital?igsh=cXBjZnFzcmIzbzV3" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.facebook.com/share/1Zn1mAGo5k/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Serviços</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">Sites Profissionais</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Landing Pages</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Aplicativos</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Tráfego Pago</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Gestão de Redes Sociais</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Logo Profissional</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-primary transition-colors">Sobre Nós</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contato</a></li>
              <li>
                <button 
                  onClick={() => setActiveModal('privacy')} 
                  className="hover:text-primary transition-colors text-left"
                >
                  Política de Privacidade
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveModal('terms')} 
                  className="hover:text-primary transition-colors text-left"
                >
                  Termos de Uso
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center text-sm">
          <p>&copy; 2023 Agiliza Marketing Digital. Todos os direitos reservados.</p>
        </div>
      </div>

      <LegalModal 
        isOpen={activeModal === 'privacy'} 
        onClose={() => setActiveModal(null)} 
        title="Política de Privacidade" 
        content={privacyContent} 
      />
      
      <LegalModal 
        isOpen={activeModal === 'terms'} 
        onClose={() => setActiveModal(null)} 
        title="Termos de Uso" 
        content={termsContent} 
      />
    </footer>
  );
}
