import {
  CheckCircle2,
  FileText,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { PreFooterCta } from '../components/common/PreFooterCta';
import { WhatsAppIcon } from '../components/common/SocialIcons';

export function PrivacyPolicyPage() {
  const lastUpdated = 'Novembro de 2026';

  return (
    <div>
      {/* 1. HERO INSTITUCIONAL */}
      <section data-site-hero className="relative overflow-hidden bg-gradient-to-b from-[#06333B] via-[#016874] to-[#018695] text-white rounded-b-[2.5rem] sm:rounded-b-[4rem] shadow-2xl shadow-[#06333B]/20">
        <div className="absolute inset-0 bg-gradient-to-r from-[#06333B]/92 via-[#06333B]/65 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_25%,rgba(246,200,110,0.22),transparent_70%)]" />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#8CE6EF] backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-[#F6C86E]" />
              <span>Transparência &amp; Conformidade com a LGPD (Lei 13.709/2018)</span>
            </div>

            <p className="mt-4 font-script text-2xl text-[#F6C86E] sm:text-3xl">
              Seus dados protegidos e respeitados
            </p>

            <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-5xl">
              Política de Privacidade da{' '}
              <span className="whitespace-nowrap text-[#F6C86E]">Tô de Férias</span>{' '}
              <span className="whitespace-nowrap text-[#8CE6EF]">Turismo</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Esta política explica de forma clara como tratamos e protegemos as suas informações
              quando você navega em nosso site ou entra em contato para agendar passeios em Maragogi.
            </p>

            <div className="mt-6 flex items-center gap-3 text-xs text-white/70">
              <span className="inline-block h-2 w-2 rounded-full bg-[#609E3D]" />
              <span>Última atualização: {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTEÚDO PRINCIPAL DA POLÍTICA */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="space-y-8 text-[#0D2B33]">
          {/* Card 1: Compromisso Geral */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#018695]/12 text-[#018695]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                1. Nosso Compromisso com a sua Privacidade
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>
                A <strong>Tô de Férias Turismo Maragogi</strong> valoriza a confiança depositada por
                nossos clientes e visitantes. Assumimos o compromisso de tratar seus dados pessoais
                com estrita segurança, confidencialidade e respeito, em total conformidade com a
                Legislação Brasileira, em especial com a <strong>Lei Geral de Proteção de Dados
                (Lei nº 13.709/2018 - LGPD)</strong>.
              </p>
              <p>
                Esta Política aplica-se a todos os dados coletados por meio deste site, de nosso
                atendimento via WhatsApp, de formulários de contato e em nossas interações diretas.
              </p>
            </div>
          </div>

          {/* Card 2: Dados Coletados */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DC8D0C]/15 text-[#DC8D0C]">
                <FileText className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                2. Quais Dados Coletamos e Como
              </h2>
            </div>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>
                Coletamos apenas as informações estritamente necessárias para prestar nossos serviços
                turísticos com qualidade e precisão:
              </p>
              <ul className="space-y-2.5 pl-2">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#609E3D]" />
                  <span>
                    <strong>Dados de Contato e Identificação:</strong> Nome completo, número de
                    telefone celular/WhatsApp e e-mail informados voluntariamente por você ao enviar
                    uma mensagem ou preencher nosso formulário de reserva.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#609E3D]" />
                  <span>
                    <strong>Detalhes da Viagem:</strong> Data de interesse para o passeio, quantidade de
                    passageiros (adultos e crianças), local de hospedagem em Maragogi e preferências
                    de roteiro (lancha privativa, compartilhada, buggy ou quadriciclo).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#609E3D]" />
                  <span>
                    <strong>Dados Técnicos de Navegação:</strong> Informações anônimas de acesso
                    (como tipo de navegador, dispositivo e tempo de navegação) coletadas para garantir
                    a estabilidade técnica e a velocidade de carregamento das páginas.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 3: Finalidade */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#609E3D]/15 text-[#2E541A]">
                <UserCheck className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                3. Para Que Utilizamos Seus Dados (Finalidade)
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>Os dados fornecidos são utilizados exclusivamente para:</p>
              <ul className="space-y-2 pl-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#018695] font-bold">•</span>
                  <span>Agendar e confirmar seus passeios de lancha e de buggy;</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#018695] font-bold">•</span>
                  <span>
                    Calcular a melhor janela de horário de maré baixa para as piscinas naturais e o
                    Caminho de Moisés;
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#018695] font-bold">•</span>
                  <span>Enviar orientações sobre local de embarque, roupas adequadas e segurança marítima;</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#018695] font-bold">•</span>
                  <span>Emitir eventuais comprovantes ou declarações necessárias para órgãos fiscalizadores (Marinha do Brasil/ICMBio).</span>
                </li>
              </ul>
              <div className="mt-4 rounded-2xl border border-[#018695]/20 bg-[#018695]/8 p-4 text-xs sm:text-sm text-[#0D2B33]">
                <strong>Garantia de Não Spam:</strong> Nunca vendemos, alugamos ou comercializamos
                seus dados para terceiros. Você não receberá propagandas indesejadas de outras
                empresas.
              </div>
            </div>
          </div>

          {/* Card 4: Segurança */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#018695]/12 text-[#018695]">
                <Lock className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                4. Segurança e Armazenamento das Informações
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>
                Adotamos práticas modernas de segurança da informação para proteger seus dados contra
                acesso não autorizado, perda ou alteração:
              </p>
              <ul className="space-y-2 pl-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#609E3D] font-bold">✓</span>
                  <span><strong>Criptografia HTTPS/SSL:</strong> Todo o tráfego do nosso site é criptografado de ponta a ponta;</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#609E3D] font-bold">✓</span>
                  <span><strong>WhatsApp com Criptografia:</strong> Nossas conversas e agendamentos utilizam a criptografia de ponta a ponta do aplicativo oficial;</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#609E3D] font-bold">✓</span>
                  <span><strong>Acesso Restrito:</strong> Somente a equipe operacional autorizada tem acesso às listas de embarque dos passeios.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 5: Direitos do Titular (LGPD) */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DC8D0C]/15 text-[#DC8D0C]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                5. Seus Direitos como Titular de Dados
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>Em conformidade com o artigo 18 da LGPD, você tem o direito de, a qualquer momento:</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                <li className="rounded-xl bg-[#FAF8F4] p-3 text-xs sm:text-sm font-medium text-[#0D2B33]">
                  <strong>Confirmação e Acesso:</strong> Confirmar a existência de tratamento e consultar quais dados temos sobre você.
                </li>
                <li className="rounded-xl bg-[#FAF8F4] p-3 text-xs sm:text-sm font-medium text-[#0D2B33]">
                  <strong>Correção:</strong> Solicitar a atualização de dados incompletos ou inexatos.
                </li>
                <li className="rounded-xl bg-[#FAF8F4] p-3 text-xs sm:text-sm font-medium text-[#0D2B33]">
                  <strong>Eliminação:</strong> Requerer a exclusão dos seus dados cadastrais de nossos registros após a realização do passeio.
                </li>
                <li className="rounded-xl bg-[#FAF8F4] p-3 text-xs sm:text-sm font-medium text-[#0D2B33]">
                  <strong>Revogação de Consentimento:</strong> Revogar sua autorização de contato a qualquer instante.
                </li>
              </ul>
              <p className="pt-2 text-xs text-[#4A656D]">
                Para exercer qualquer desses direitos, basta enviar uma solicitação via WhatsApp ou
                e-mail para nossa equipe de atendimento.
              </p>
            </div>
          </div>

          {/* Card 6: Cookies */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
              6. Uso de Cookies e Tecnologias Semelhantes
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>
                Utilizamos cookies técnicos mínimos apenas para lembrar preferências de navegação (como
                o idioma selecionado) e coletar métricas anônimas de desempenho no Google, visando
                apenas melhorar a velocidade e a usabilidade do site. Você pode desativar os cookies
                nas configurações do seu navegador a qualquer momento sem prejudicar o acesso às
                informações de passeios e tábua de marés.
              </p>
            </div>
          </div>

          {/* Card 7: Canal de Contato */}
          <div className="rounded-3xl border border-[#018695]/30 bg-gradient-to-br from-white to-[#FAF8F4] p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
              7. Fale com Nosso Responsável por Dados (DPO)
            </h2>
            <p className="mt-2 text-sm text-[#4A656D]">
              Em caso de dúvidas, solicitações ou sugestões sobre o tratamento dos seus dados, entre em
              contato diretamente conosco:
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl('Olá! Gostaria de falar sobre a política de privacidade e meus dados.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[#609E3D]/30 bg-white p-4 transition hover:border-[#609E3D] hover:shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#609E3D]/15 text-[#2E541A]">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#4A656D]">WhatsApp do Atendimento</p>
                  <p className="font-display text-sm font-bold text-[#0D2B33]">{BRAND.whatsappDisplay}</p>
                </div>
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 rounded-2xl border border-[#018695]/30 bg-white p-4 transition hover:border-[#018695] hover:shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#018695]/15 text-[#018695]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#4A656D]">E-mail Oficial</p>
                  <p className="font-display text-sm font-bold text-[#0D2B33]">{BRAND.email}</p>
                </div>
              </a>
            </div>

            <p className="mt-4 text-xs text-[#4A656D]">
              Endereço: {BRAND.city} · {BRAND.country}
            </p>
          </div>
        </div>
      </section>

      {/* 3. PRÉ-FOOTER CTA */}
      <PreFooterCta
        scriptText="Pronto para navegar com total segurança?"
        title="Planeje seu Passeio em Maragogi com a Tô de Férias Turismo"
        description="Fale agora mesmo com nossa equipe no WhatsApp, confira a tábua de marés e tire todas as suas dúvidas."
        primaryButtonText="Falar no WhatsApp"
        secondaryButtonText="Conhecer Nossos Passeios"
        secondaryButtonUrl="/passeios-de-lancha"
      />
    </div>
  );
}
