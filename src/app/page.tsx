"use client";

import { useMemo, useState } from 'react';

const OPENAI_PROMPT = `
Você é um especialista estratégico da LN Empresarial.
Analise os dados empresariais recebidos e gere:

1. Nível de criticidade
2. Impacto potencial IBS/CBS
3. Risco operacional
4. Risco financeiro
5. Exposição ao split payment
6. Recomendação executiva
7. Necessidade de adequação

O texto deve parecer uma análise executiva premium.
`;

const CRM_PIPELINE = {
  NOVO_LEAD: 'Novo Lead',
  DIAGNOSTICO_CONCLUIDO: 'Diagnóstico Concluído',
  REUNIAO_AGENDADA: 'Reunião Agendada',
  PROPOSTA_ENVIADA: 'Proposta Enviada',
  CLIENTE_FECHADO: 'Cliente Fechado',
};

const questions = [
  {
    category: 'Perfil Empresarial',
    question: 'Sua empresa possui operações em mais de um estado?',
    weight: 10,
  },
  {
    category: 'Fluxo Financeiro',
    question: 'Sua empresa depende fortemente de capital de giro?',
    weight: 15,
  },
  {
    category: 'Crédito Tributário',
    question: 'Sua empresa utiliza benefícios fiscais atualmente?',
    weight: 12,
  },
  {
    category: 'Operacional',
    question: 'Sua empresa possui ERP integrado com automação fiscal?',
    weight: -8,
  },
  {
    category: 'Precificação',
    question: 'Sua margem operacional é apertada?',
    weight: 14,
  },
];

export default function LNRadarTributario() {
  const [answers, setAnswers] = useState<Record<number, 'yes' | 'no'>>({});

  const totalScore = useMemo(() => {
    let score = 0;

    questions.forEach((q, index) => {
      const value = answers[index];

      if (value === 'yes') {
        score += q.weight;
      }

      if (value === 'no' && q.weight < 0) {
        score += Math.abs(q.weight);
      }
    });

    if (score < 0) return 0;
    if (score > 100) return 100;

    return score;
  }, [answers]);

  const riskLevel = useMemo(() => {
    if (totalScore <= 20) return 'Baixo';
    if (totalScore <= 40) return 'Moderado';
    if (totalScore <= 60) return 'Relevante';
    if (totalScore <= 80) return 'Alto';

    return 'Crítico';
  }, [totalScore]);

  const segmentBenchmarks = {
    industria: 82,
    construcao: 91,
    holding: 88,
    varejo: 79,
  };

  const benchmark = useMemo(() => {
    return segmentBenchmarks.construcao;
  }, []);

  const aiInterpretation = useMemo(() => {
    if (totalScore <= 20) {
      return 'A empresa apresenta baixo nível de exposição preliminar à Reforma Tributária, porém recomenda-se monitoramento estratégico contínuo das mudanças relacionadas ao IBS, CBS e Split Payment.';
    }

    if (totalScore <= 40) {
      return 'Foram identificados pontos de atenção relacionados à adaptação operacional e financeira da empresa. O cenário exige revisão preventiva para redução de riscos futuros.';
    }

    if (totalScore <= 60) {
      return 'A estrutura empresarial demonstra fatores relevantes de exposição tributária relacionados à nova sistemática IBS/CBS, especialmente em operação, crédito tributário e fluxo financeiro.';
    }

    if (totalScore <= 80) {
      return 'A análise identificou elevado nível de criticidade tributária e operacional. Existem sinais relevantes de exposição ao impacto financeiro da Reforma Tributária e potencial necessidade de adequações estratégicas imediatas.';
    }

    return 'A empresa apresenta criticidade tributária elevada com forte potencial de impacto financeiro, operacional e estratégico durante a transição da Reforma Tributária. Recomenda-se análise especializada imediata para mitigação de riscos relacionados ao IBS, CBS e Split Payment.';
  }, [totalScore]);

  const generateExecutivePDF = async () => {
    console.log('Gerando PDF executivo premium...');
    console.log(OPENAI_PROMPT);
  };

  const sendWhatsAppNotification = async () => {
    console.log('Enviando lead para WhatsApp comercial...');
  };

  const saveLeadToCRM = async () => {
    console.log(`Salvando lead no CRM interno (${CRM_PIPELINE.DIAGNOSTICO_CONCLUIDO})...`);
  };

  const handleCompleteDiagnosis = async () => {
    await saveLeadToCRM();
    await sendWhatsAppNotification();
    await generateExecutivePDF();

    alert('Diagnóstico executivo enviado com sucesso.');
  };

  return (
    <div className="min-h-screen bg-[#020B1C] text-white font-sans">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1730] via-[#06101F] to-black opacity-95" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="inline-flex items-center border border-yellow-500/30 bg-yellow-500/10 rounded-full px-4 py-2 text-sm mb-8 text-yellow-400">
                Plataforma Estratégica de Inteligência Tributária
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-8">
                LN RADAR
                <span className="block text-yellow-400">TRIBUTÁRIO</span>
              </h1>

              <p className="text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl">
                Descubra em poucos minutos o nível de exposição tributária,
                financeira e operacional da sua empresa frente à Reforma
                Tributária, IBS, CBS e Split Payment.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-8 py-4 rounded-2xl transition-all duration-300 text-lg shadow-2xl shadow-yellow-500/20">
                  Iniciar Diagnóstico
                </button>

                <button className="border border-white/20 hover:border-yellow-500/50 hover:bg-white/5 px-8 py-4 rounded-2xl transition-all duration-300 text-lg">
                  Ver Demonstração
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 mb-12">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">+500</div>
                  <div className="text-sm text-slate-300">Empresas em Análise</div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">IBS</div>
                  <div className="text-sm text-slate-300">Inteligência Estratégica</div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">IA</div>
                  <div className="text-sm text-slate-300">Diagnóstico Automatizado</div>
                </div>
              </div>

              <div className="border border-yellow-500/20 bg-yellow-500/5 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-yellow-400 text-sm mb-2">Diagnóstico Inteligente</div>
                    <h4 className="text-2xl font-bold">Simulação Estratégica</h4>
                  </div>

                  <div className="text-right">
                    <div className="text-5xl font-bold text-yellow-400">{totalScore}</div>
                    <div className="text-slate-400 text-sm">{riskLevel}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {questions.map((item, index) => (
                    <div key={index} className="border border-white/10 bg-white/5 rounded-2xl p-5">
                      <div className="flex items-start justify-between gap-6 mb-4">
                        <div>
                          <div className="text-yellow-400 text-sm mb-2">{item.category}</div>
                          <div className="font-medium leading-relaxed">{item.question}</div>
                        </div>
                        <div className="text-yellow-400 font-semibold text-sm whitespace-nowrap">
                          Peso {item.weight > 0 ? '+' : ''}
                          {item.weight}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [index]: 'yes',
                            }))
                          }
                          className={`flex-1 py-3 rounded-xl border transition-all duration-300 ${
                            answers[index] === 'yes'
                              ? 'bg-yellow-500 text-black border-yellow-500'
                              : 'border-white/10 hover:border-yellow-500/40 bg-white/5'
                          }`}
                        >
                          Sim
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [index]: 'no',
                            }))
                          }
                          className={`flex-1 py-3 rounded-xl border transition-all duration-300 ${
                            answers[index] === 'no'
                              ? 'bg-white text-black border-white'
                              : 'border-white/10 hover:border-yellow-500/40 bg-white/5'
                          }`}
                        >
                          Não
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border border-white/10 bg-black/20 rounded-2xl p-6">
                  <div className="text-yellow-400 text-sm mb-3">Interpretação Estratégica Automatizada</div>
                  <p className="text-slate-300 leading-relaxed">{aiInterpretation}</p>
                </div>

                <button
                  type="button"
                  onClick={handleCompleteDiagnosis}
                  className="w-full mt-8 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-5 rounded-2xl transition-all duration-300 text-lg shadow-2xl shadow-yellow-500/20"
                >
                  Agendar Análise Estratégica
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-3xl blur opacity-20" />

              <div className="relative bg-[#071120] border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Diagnóstico Estratégico</h2>
                    <p className="text-slate-400 text-sm">Análise Inteligente da Reforma Tributária</p>
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 font-bold text-xl">
                    LN
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Nome Empresarial</label>
                    <input
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-yellow-500"
                      placeholder="Digite o nome da empresa"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-slate-300 mb-2 block">Segmento</label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-yellow-500">
                        <option>Indústria</option>
                        <option>Construção</option>
                        <option>Holding</option>
                        <option>Varejo</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm text-slate-300 mb-2 block">Regime Tributário</label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-yellow-500">
                        <option>Lucro Real</option>
                        <option>Lucro Presumido</option>
                        <option>Simples Nacional</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-[#0B1730] border border-yellow-500/20 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">Score de Exposição</h3>
                        <p className="text-sm text-slate-400">Simulação Inteligente</p>
                      </div>
                      <div className="text-4xl font-bold text-yellow-400">{totalScore}</div>
                    </div>

                    <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-4">
                      <div
                        className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-full transition-all duration-700"
                        style={{ width: `${totalScore}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-white/5 rounded-xl p-3">
                        <div className="text-yellow-400 font-semibold">Fluxo Financeiro</div>
                        <div className="text-red-400">{riskLevel}</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-3">
                        <div className="text-yellow-400 font-semibold">Split Payment</div>
                        <div className="text-orange-400">Alto</div>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-5 rounded-2xl transition-all duration-300 text-lg shadow-2xl shadow-yellow-500/20">
                    Receber Diagnóstico Executivo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <div className="inline-flex items-center border border-yellow-500/30 bg-yellow-500/10 rounded-full px-4 py-2 text-sm mb-6 text-yellow-400">
            Motor de Inteligência Tributária
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold mb-8">
            Como Funciona o
            <span className="block text-yellow-400">LN Radar Tributário</span>
          </h2>

          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Um sistema inteligente desenvolvido para identificar riscos
            tributários, operacionais e financeiros relacionados à Reforma
            Tributária.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-yellow-500/30 transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 font-bold text-2xl mb-6">
              01
            </div>
            <h3 className="text-2xl font-bold mb-4">Diagnóstico Inteligente</h3>
            <p className="text-slate-300 leading-relaxed">
              O sistema coleta informações estratégicas da operação da empresa
              para identificar potenciais riscos tributários.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-yellow-500/30 transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 font-bold text-2xl mb-6">
              02
            </div>
            <h3 className="text-2xl font-bold mb-4">IA Executiva</h3>
            <p className="text-slate-300 leading-relaxed">
              Nossa inteligência artificial interpreta os dados e gera uma
              análise estratégica personalizada.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-yellow-500/30 transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 font-bold text-2xl mb-6">
              03
            </div>
            <h3 className="text-2xl font-bold mb-4">Reunião Estratégica</h3>
            <p className="text-slate-300 leading-relaxed">
              Empresas com alta exposição recebem análise aprofundada com os
              especialistas da L&N Advocacia Empresarial.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-gradient-to-r from-[#0B1730] to-[#091426] border border-yellow-500/20 rounded-[40px] p-10 lg:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 blur-3xl rounded-full" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center border border-yellow-500/30 bg-yellow-500/10 rounded-full px-4 py-2 text-sm mb-6 text-yellow-400">
                Diagnóstico Estratégico Empresarial
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Sua empresa pode estar exposta a riscos ocultos da Reforma Tributária.
              </h2>

              <p className="text-xl text-slate-300 leading-relaxed mb-10">
                Receba uma análise estratégica baseada nos impactos da CBS,
                IBS, Split Payment e nova sistemática tributária brasileira.
              </p>

              <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-10 py-5 rounded-2xl transition-all duration-300 text-lg shadow-2xl shadow-yellow-500/20">
                Agendar Análise Estratégica
              </button>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-2xl font-bold mb-8">Estrutura do Motor de Diagnóstico</h3>
              <div className="space-y-5 mb-10">
                {questions.map((item, index) => (
                  <div key={index} className="flex items-start gap-4 border border-white/10 bg-white/5 rounded-2xl p-5">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 font-bold shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <div className="text-yellow-400 text-sm mb-1">{item.category}</div>
                      <div className="font-medium leading-relaxed mb-2">{item.question}</div>
                      <div className="text-sm text-slate-400">
                        Peso Estratégico: {item.weight > 0 ? '+' : ''}
                        {item.weight}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
