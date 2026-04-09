/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Shield, 
  WifiOff, 
  VolumeX, 
  FileText, 
  Bell, 
  MapPin, 
  ChevronRight, 
  Smartphone, 
  Moon, 
  Bus, 
  User, 
  Zap,
  CheckCircle2,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-brand-deep/50 border-b border-white/5">
      <div className="flex items-center gap-2">
        <Shield className="w-6 h-6 text-brand-purple" />
        <span className="font-display font-bold text-lg tracking-tight">Guardião Silencioso</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <a href="#como-funciona" className="hover:text-white transition-colors">Como funciona</a>
        <a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais</a>
        <a href="#casos" className="hover:text-white transition-colors">Casos de uso</a>
      </div>
      <button className="px-5 py-2 rounded-full bg-white text-brand-deep text-sm font-semibold hover:bg-white/90 transition-all">
        Baixar App
      </button>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-purple/10 blur-[120px] rounded-full -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl text-center"
      >
        <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] mb-6 text-gradient">
          Você nunca deveria se sentir insegura andando sozinha.
        </h1>
        <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
          Um aplicativo que protege você em tempo real, registra evidências automaticamente e funciona mesmo sem internet.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-purple text-white font-semibold flex items-center justify-center gap-2 hover:bg-brand-purple/90 transition-all group">
            Quero me sentir segura
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all">
            Ver como funciona
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mt-20 relative w-full max-w-[320px] md:max-w-[400px] mx-auto"
      >
        <div className="relative glass rounded-[3rem] p-4 shadow-2xl shadow-brand-purple/20">
          <img 
            src="https://picsum.photos/seed/safety-app/800/1600" 
            alt="App Interface" 
            className="rounded-[2.5rem] w-full h-auto grayscale-[0.5] brightness-75"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent rounded-[3rem]">
            <Shield className="w-16 h-16 text-brand-purple mb-4 animate-pulse" />
            <p className="text-white font-display font-bold text-xl">Modo Proteção Ativo</p>
            <p className="text-white/60 text-sm">Gravando áudio e localização...</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Problem = () => {
  const problems = [
    { text: "Você nem sempre consegue reagir", icon: AlertCircle },
    { text: "Pedir ajuda pode escalar a situação", icon: AlertCircle },
    { text: "Muitas vezes não há provas", icon: AlertCircle },
    { text: "E nem sempre há internet", icon: AlertCircle },
  ];

  return (
    <section className="py-24 px-6 bg-brand-dark/50">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-columns-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Assédio não avisa quando vai acontecer.
            </h2>
            <div className="space-y-6">
              {problems.map((p, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 text-white/70"
                >
                  <div className="w-2 h-2 rounded-full bg-brand-purple" />
                  <span className="text-lg">{p.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square glass rounded-3xl overflow-hidden hidden md:block">
            <img 
              src="https://picsum.photos/seed/night-street/800/800?blur=2" 
              alt="Night street" 
              className="w-full h-full object-cover opacity-40"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <p className="text-2xl font-display italic text-white/80 text-center leading-relaxed">
                "A sensação de vulnerabilidade não deveria ser o preço de nossa liberdade."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Solution = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass p-12 rounded-[2.5rem] purple-glow"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Uma proteção que funciona no momento que você mais precisa.
          </h2>
          <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto">
            O Guardião Silencioso é um assistente de segurança que age por você — discretamente, rapidamente e mesmo offline.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: "Ative com um toque", desc: "Use um atalho rápido ou toque no app.", icon: Zap },
    { title: "Modo Silencioso", desc: "O app entra em modo discreto imediatamente.", icon: VolumeX },
    { title: "Registro Ativo", desc: "Grava áudio e salva sua localização GPS.", icon: MapPin },
    { title: "Alertas Inteligentes", desc: "Envia sinais de ajuda quando possível.", icon: Bell },
    { title: "Relatório Automático", desc: "Organiza tudo em um relatório para provas.", icon: FileText },
  ];

  return (
    <section id="como-funciona" className="py-24 px-6 bg-brand-dark/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-4xl font-bold mb-16 text-center">Como funciona</h2>
        <div className="grid md:grid-cols-5 gap-8">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-6 group-hover:bg-brand-purple/20 transition-colors">
                <step.icon className="w-8 h-8 text-brand-purple" />
              </div>
              <h3 className="font-display font-bold mb-2 text-white/90">{step.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { title: "Funciona sem internet", desc: "Segurança não pode depender de sinal.", icon: WifiOff },
    { title: "Modo silencioso real", desc: "Ninguém saberá que o app está ativo.", icon: VolumeX },
    { title: "Registro automático", desc: "Provas salvas com criptografia de ponta.", icon: FileText },
    { title: "Alerta inteligente", desc: "Sem alarmes falsos, apenas ação direta.", icon: Bell },
    { title: "Pensado para o real", desc: "Testado em situações reais de estresse.", icon: Smartphone },
  ];

  return (
    <section id="diferenciais" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1 flex flex-col justify-center">
            <h2 className="font-display text-4xl font-bold mb-6">Diferenciais que salvam vidas.</h2>
            <p className="text-white/60 mb-8">Não é apenas tecnologia, é sobre estar lá quando ninguém mais está.</p>
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div key={i} className="glass p-8 rounded-3xl hover:bg-white/10 transition-colors">
                <f.icon className="w-10 h-10 text-brand-purple mb-6" />
                <h3 className="font-display text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-white/50 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Impact = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-purple/5 -skew-y-3 scale-110 -z-10" />
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight">
          “Porque sua segurança não pode depender de conexão, coragem ou sorte.”
        </h2>
        <p className="text-brand-purple font-medium text-lg tracking-widest uppercase">
          Guardião Silencioso
        </p>
      </div>
    </section>
  );
};

const UseCases = () => {
  const cases = [
    { title: "Voltando para casa", desc: "Aquelas ruas escuras que você costuma evitar.", icon: Moon },
    { title: "Transporte público", desc: "Segurança em ônibus, trens e metrôs lotados.", icon: Bus },
    { title: "Caminhadas sozinha", desc: "Seu exercício diário com tranquilidade total.", icon: User },
    { title: "Situações desconfortáveis", desc: "Encontros ou ambientes onde algo parece errado.", icon: AlertCircle },
  ];

  return (
    <section id="casos" className="py-24 px-6 bg-brand-dark/20">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-4xl font-bold mb-16 text-center">Para todos os seus momentos</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cases.map((c, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                <c.icon className="w-8 h-8 text-white/80" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{c.title}</h3>
              <p className="text-sm text-white/50">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MarketDifferential = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto glass p-12 rounded-[3rem] flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <h2 className="font-display text-4xl font-bold mb-6">Não é só um botão de pânico.</h2>
          <p className="text-lg text-white/60 leading-relaxed">
            Botões de pânico dependem de você conseguir apertar algo em um momento de pânico extremo. 
            O Guardião Silencioso é um <span className="text-white font-semibold">sistema completo de proteção, evidência e ação</span> que funciona de forma passiva e inteligente.
          </p>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <CheckCircle2 className="w-6 h-6 text-green-500 mb-4" />
            <p className="text-sm font-medium">Evidências Jurídicas</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <CheckCircle2 className="w-6 h-6 text-green-500 mb-4" />
            <p className="text-sm font-medium">Ação Offline</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <CheckCircle2 className="w-6 h-6 text-green-500 mb-4" />
            <p className="text-sm font-medium">Discrição Total</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <CheckCircle2 className="w-6 h-6 text-green-500 mb-4" />
            <p className="text-sm font-medium">Rede de Apoio</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-32 px-6 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/20 blur-[150px] rounded-full -z-10" />
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display text-5xl md:text-6xl font-bold mb-8">Tenha controle quando mais importa.</h2>
        <button className="px-12 py-5 rounded-full bg-white text-brand-deep font-bold text-xl hover:scale-105 transition-transform mb-6">
          Começar agora
        </button>
        <p className="text-white/50 text-lg">Grátis para começar. Sem complicação.</p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-brand-deep">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-brand-purple" />
          <span className="font-display font-bold tracking-tight">Guardião Silencioso</span>
        </div>
        <div className="flex gap-8 text-sm text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          <a href="#" className="hover:text-white transition-colors">Termos</a>
          <a href="#" className="hover:text-white transition-colors">Contato</a>
        </div>
        <p className="text-sm text-white/30">© 2026 Guardião Silencioso. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-sans selection:bg-brand-purple selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Features />
        <Impact />
        <UseCases />
        <MarketDifferential />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
