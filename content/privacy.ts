import { site } from "@/config/site";

/*
 * Política de Privacidade (página /privacidade).
 *
 * MODELO PROVISÓRIO: texto-base comum para consultórios que agendam pela internet, escrito
 * a partir da LGPD (Lei 13.709/2018). Antes de publicar, revise com o Dr. Caio (e, se
 * possível, com um advogado) e troque os trechos entre colchetes. Para mudar o texto, edite
 * só este arquivo: cada seção vira um bloco da página, na ordem abaixo.
 *
 * Cada item de `body` é um parágrafo (string) ou uma lista ({ list: [...] }).
 */
export type PrivacyBlock = string | { list: readonly string[] };

export type PrivacySection = {
  id: string;
  title: string;
  body: readonly PrivacyBlock[];
};

export const privacyContent = {
  seo: {
    title: "Política de Privacidade",
    description: `Como ${site.name} coleta, usa e protege os seus dados pessoais e de saúde, conforme a LGPD.`,
  },
  title: "Política de Privacidade",
  intro:
    "Esta política explica quais dados pessoais pedimos quando você agenda uma consulta pelo site, para que eles servem, com quem são compartilhados e como você pode exercer os seus direitos.",
  updatedAt: "Última atualização: 28 de dezembro de 2026",

  sections: [
    {
      id: "quem-somos",
      title: "Quem cuida dos seus dados",
      body: [
        `O responsável pelos dados (controlador) é ${site.name}, ${site.role.toLowerCase()} (${site.crm}).`,
        `Para qualquer assunto sobre privacidade, fale pelo e-mail ${site.email} ou pelo WhatsApp ${site.whatsapp}.`,
      ],
    },
    {
      id: "dados-coletados",
      title: "Quais dados pedimos",
      body: [
        "Pedimos apenas o necessário para marcar e realizar a consulta:",
        {
          list: [
            "Identificação do paciente: nome completo e data de nascimento.",
            "Contato: celular com WhatsApp e e-mail.",
            "Endereço, quando a consulta é na sua casa.",
            "Dados de quem agenda, quando é um familiar: nome, parentesco e celular.",
            "Motivo da consulta (opcional). Por ser informação de saúde, só é enviado com a sua autorização específica.",
          ],
        },
        "O site não usa cookies de publicidade nem ferramentas de rastreamento. Enquanto você preenche o agendamento, o seu navegador guarda o andamento na própria aba (armazenamento de sessão), que é apagado ao fechá-la.",
      ],
    },
    {
      id: "finalidades",
      title: "Para que usamos",
      body: [
        {
          list: [
            "Agendar a consulta e organizar a agenda do médico.",
            "Realizar o atendimento, em casa ou por vídeo, e manter o prontuário, como exige o Conselho Federal de Medicina.",
            "Enviar a confirmação, o link da chamada e lembretes, se você autorizar.",
            "Responder às suas dúvidas e pedidos.",
          ],
        },
        "Usamos os dados com base na execução do serviço que você pediu, no seu consentimento, no cumprimento de obrigações legais e na tutela da saúde (artigos 7º e 11 da LGPD).",
      ],
    },
    {
      id: "compartilhamento",
      title: "Com quem compartilhamos",
      body: [
        "Não vendemos nem cedemos os seus dados. Eles são tratados apenas por serviços necessários ao atendimento:",
        {
          list: [
            "Google (Agenda e Meet), onde a consulta é registrada e onde acontece a chamada de vídeo.",
            "WhatsApp, para a confirmação e as mensagens que você autorizar.",
            "[Serviço de hospedagem do site], onde o formulário é processado.",
          ],
        },
        "Esses serviços podem armazenar dados fora do Brasil, seguindo as regras de transferência internacional da LGPD.",
      ],
    },
    {
      id: "armazenamento",
      title: "Por quanto tempo guardamos",
      body: [
        "Os dados do agendamento ficam guardados enquanto forem necessários para o atendimento. As informações que fazem parte do prontuário são guardadas pelo prazo exigido por lei (no mínimo 20 anos, conforme a Lei 13.787/2018).",
        "Pedidos que não viraram consulta são apagados em até [prazo].",
      ],
    },
    {
      id: "direitos",
      title: "Seus direitos",
      body: [
        "A qualquer momento, você pode pedir:",
        {
          list: [
            "Confirmação de que tratamos os seus dados e acesso a eles.",
            "Correção de dados incompletos, inexatos ou desatualizados.",
            "Anonimização, bloqueio ou eliminação de dados desnecessários.",
            "Portabilidade para outro profissional ou serviço.",
            "Informação sobre com quem os seus dados foram compartilhados.",
            "Revogação do consentimento, como o envio de lembretes.",
          ],
        },
        `Para isso, escreva para ${site.email}. Respondemos em até 15 dias. Você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).`,
      ],
    },
    {
      id: "seguranca",
      title: "Como protegemos",
      body: [
        "O site usa conexão criptografada (HTTPS), e o acesso à agenda e aos dados é restrito ao médico. Mesmo assim, nenhum sistema é totalmente imune a falhas: se houver algum incidente que possa afetar você, avisaremos.",
      ],
    },
    {
      id: "familiares",
      title: "Agendamento feito por familiar",
      body: [
        "Quando um familiar agenda para outra pessoa, ele declara que tem autorização para informar os dados do paciente. Para crianças e adolescentes, o agendamento deve ser feito pelo responsável legal.",
      ],
    },
    {
      id: "alteracoes",
      title: "Mudanças nesta política",
      body: [
        "Esta política pode ser atualizada. A data da última versão fica no topo da página.",
      ],
    },
  ] satisfies readonly PrivacySection[],
} as const;
