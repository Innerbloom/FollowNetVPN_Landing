import type { LandingContent } from './seo-landing.content';
import type { CoreLandingSlug } from './seo-landing.slugs';

const CTA = 'Baixar na App Store';

export const PT: Record<CoreLandingSlug, LandingContent> = {
  'vpn-for-iphone': {
    h1: 'VPN para iPhone: para que serve e como usar',
    lead:
      'Uma VPN no iPhone criptografa o tráfego de todos os apps no Wi‑Fi e nos dados móveis. Instale um app, permita a VPN uma vez e toque em Conectar.',
    sections: [
      {
        title: 'O que a VPN faz no seu iPhone',
        body:
          'Com a VPN ligada, o iPhone envia todo o tráfego por um túnel criptografado até um servidor VPN. O Wi‑Fi do café, do hotel ou do aeroporto e a sua operadora veem só que você está conectado a uma VPN, não quais sites e apps você abre. Os sites veem o IP do servidor no lugar do seu. Vale para todos os apps, não só para o Safari.',
        image: 'connect',
        imageCaption: 'Um toque em Conectar liga a VPN.',
      },
      {
        title: 'O que a VPN não faz',
        body:
          'A VPN não impede phishing, malware nem golpes por mensagem, e não esconde você dos serviços em que está logado: Google, Instagram ou o seu banco continuam sabendo que é você. Use-a para ter privacidade em redes que não são suas e mantenha o iOS atualizado.',
      },
      {
        title: 'O iPhone tem VPN integrada?',
        body:
          'Não uma pronta para usar. O iOS tem um cliente VPN para IKEv2, IPSec e L2TP em Ajustes → Geral → VPN e Gerenciamento de Dispositivos, mas ele precisa de endereço de servidor e login, quase sempre da empresa onde você trabalha. A Retransmissão Privada do iCloud também não é uma VPN: faz parte do iCloud+, protege principalmente o Safari e não deixa escolher o país do servidor. Para todos os apps e com escolha de servidor, você precisa de um app de VPN.',
      },
      {
        title: 'Como saber se a VPN está ligada e como desligar',
        body:
          'Com a VPN conectada, aparece um ícone VPN na barra de status; nos iPhones com Face ID, deslize para baixo a partir do canto superior direito para vê-lo na Central de Controle. Depois de instalar um app de VPN, também surge uma chave VPN em Ajustes. Para desligar, toque em Desconectar no app ou desative essa chave. Perfis antigos podem ser apagados em Ajustes → Geral → VPN e Gerenciamento de Dispositivos.',
      },
      {
        title: 'FollowNet no iPhone',
        body:
          'O FollowNet começa no protocolo Smart, que escolhe uma opção que funciona na rede atual e troca para outra se a conexão falhar. Em Ajustes → Protocolo VPN você também pode escolher IKEv2, WireGuard, AmneziaWG ou Hysteria2. Ajustes → Conexão automática liga a VPN sozinha no Wi‑Fi, nos dados móveis ou sempre, e Ajustes → Kill switch bloqueia a internet se a VPN cair sem aviso. Tem ainda widget na Tela de Início, controle na Central de Controle e Atalhos da Apple.',
        image: 'autoconnect',
        imageCaption: 'A Conexão automática liga a VPN quando você entra num Wi‑Fi.',
      },
      {
        title: 'Plano Free e Premium',
        body:
          'O plano Free oferece os servidores básicos e um limite semanal de tráfego que zera toda segunda-feira, para você testar o FollowNet nas suas próprias redes. O Premium libera todos os servidores e tira o limite semanal, para até 5 aparelhos. Uma conta vale no iPhone, iPad, Mac e Android, e dá para começar no modo convidado, sem conta.',
      },
    ],
    steps: {
      title: 'Como ativar a VPN no iPhone',
      items: [
        'Baixe o FollowNet na App Store.',
        'Abra o app e continue como convidado ou entre com Apple, Google ou um código enviado por e-mail.',
        'Toque em Conectar e escolha Permitir quando o iOS pedir para adicionar configurações de VPN; depois confirme com Face ID, Touch ID ou código.',
        'Confira o ícone VPN na barra de status ou na Central de Controle.',
        'Deixe Ajustes → Conexão automática em Só Wi‑Fi e ligue Ajustes → Kill switch.',
      ],
    },
    table: {
      title: 'Opções de VPN no iPhone',
      head: ['Opção', 'O que protege', 'Bom saber'],
      rows: [
        ['App de VPN como o FollowNet', 'Todos os apps, no Wi‑Fi e nos dados móveis', 'Você escolhe o servidor; o Free tem limite semanal'],
        ['Retransmissão Privada do iCloud', 'Principalmente o Safari', 'Exige iCloud+; sem escolha de país do servidor'],
        ['VPN configurada à mão nos Ajustes do iOS', 'Todos os apps', 'Precisa de servidor e login, geralmente da empresa'],
        ['Sem VPN', 'Nada além do normal', 'O HTTPS esconde o conteúdo, mas a rede vê quais sites você visita'],
      ],
    },
    bullets: [
      'A VPN criptografa todos os apps, no Wi‑Fi e nos dados móveis',
      'O iOS tem cliente VPN, mas não um serviço de VPN',
      'A Retransmissão Privada do iCloud protege principalmente o Safari',
      'O ícone VPN mostra que a conexão está ativa',
      'Conexão automática e Kill switch protegem sem você precisar lembrar',
    ],
    cta: CTA,
    faq: [
      { q: 'O iPhone tem VPN grátis integrada?', a: 'Não. O iOS se conecta a um servidor VPN que você já tenha, mas não vem com um. A Retransmissão Privada é um recurso pago do iCloud+ para o Safari, não uma VPN completa.' },
      { q: 'Existe VPN grátis para iPhone?', a: 'Sim. O FollowNet tem um plano Free com servidores básicos e limite semanal de tráfego que zera toda segunda-feira. O Premium tira o limite.' },
      { q: 'Devo deixar a VPN sempre ligada?', a: 'Em Wi‑Fi público ou desconhecido, sim. Ajustes → Conexão automática cuida disso. Se um site der problema, mande-o para fora da VPN em Ajustes → Split tunneling.' },
      { q: 'A VPN gasta a bateria do iPhone?', a: 'Um pouco, por causa da criptografia. O WireGuard consome pouca bateria, e a Conexão automática em Só Wi‑Fi deixa a VPN desligada quando você não precisa.' },
      { q: 'Como saber se a VPN está funcionando?', a: 'Veja se o ícone VPN aparece e abra a página de verificação de IP deste site: ela deve mostrar a localização do servidor VPN, não a sua.' },
      { q: 'Como desligar a VPN no iPhone?', a: 'Toque em Desconectar no app ou use a chave VPN em Ajustes. Depois de desconectar manualmente, a internet funciona normalmente; o kill switch só age quando a VPN cai sozinha.' },
      { q: 'O FollowNet funciona no iPad e no Mac?', a: 'Sim. Uma conta vale no iPhone, iPad, Mac e Android. O Premium cobre até 5 aparelhos.' },
    ],
  },
  'wireguard-vpn-ios': {
    h1: 'VPN WireGuard para iOS — rápida e moderna',
    lead:
      'O FollowNet traz WireGuard nativo no iPhone e no iPad, além de AmneziaWG e outros protocolos quando as redes bloqueiam VPNs comuns. O Smart Connect pode trocar por você para você continuar conectado sem adivinhar.',
    sections: [
      {
        title: 'Por que WireGuard no iOS?',
        body:
          'O WireGuard é leve, usa criptografia moderna e costuma ter latência menor que protocolos VPN mais antigos. No iPhone e no iPad é uma ótima escolha padrão para navegar, conversar, fazer chamadas de vídeo e muitas sessões de streaming ou jogos em redes tranquilas.',
      },
      {
        title: 'Como ativar o WireGuard no FollowNet',
        body:
          'Abra Ajustes → Protocolo e escolha WireGuard, ou deixe o Smart Connect ligado para o FollowNet escolher quando fizer sentido. Depois de conectar, confira o protocolo ativo no app e rode o Speed Test no mesmo Wi‑Fi ou 4G para comparar números reais.',
      },
      {
        title: 'Quando o WireGuard é bloqueado ou limitado',
        body:
          'Alguns provedores, hotéis e chips de viagem detectam ou desaceleram o WireGuard. Dependendo do plano e da rede, o FollowNet pode recorrer a AmneziaWG, Hysteria2, VLESS Reality ou IKEv2 — manualmente ou pelo Smart Connect (e pelo perfil Restricted, se você quiser essa escada como padrão).',
      },
      {
        title: 'WireGuard x outros protocolos do FollowNet',
        body:
          'Em redes abertas o WireGuard costuma ser o mais rápido. O IKEv2 pode reconectar com mais suavidade ao trocar de antena. AmneziaWG e Hysteria2 ajudam quando a rede atrapalha túneis clássicos. Nenhum protocolo vence em todo lugar — meça no seu caminho.',
      },
      {
        title: 'Free semanal ou Premium',
        body:
          'O WireGuard está disponível dentro do tráfego semanal do Free para você avaliar velocidade e estabilidade. O Premium remove o limite e libera os locais do plano Premium atual mostrados no app. Não inventamos número de servidores aqui.',
      },
    ],
    bullets: [
      'WireGuard nativo pela Network Extension do iOS',
      'WireGuard manual ou escolha automática com o Smart Connect',
      'Alternativas quando preciso: IKEv2, AmneziaWG, Hysteria2',
      'Locais listados no app — sem exageros nesta página',
      'Funciona no tráfego semanal do Free; Premium para uso ilimitado',
    ],
    cta: 'Baixe o FollowNet na App Store',
    faq: [
      { q: 'O WireGuard é seguro no iPhone?', a: 'O WireGuard tem um design criptográfico moderno. O FollowNet o executa pelo framework Network Extension da Apple, como outras VPNs da App Store.' },
      { q: 'Posso forçar só o WireGuard?', a: 'Sim. Abra Ajustes → Protocolo e escolha WireGuard. Use o Smart Connect quando preferir a escolha automática.' },
      { q: 'E se o WireGuard não conectar?', a: 'Tente o Smart Connect, mude para AmneziaWG, IKEv2 ou Hysteria2, escolha outro local do app e teste de novo com o Speed Test.' },
      { q: 'O FollowNet tem split tunneling no iOS?', a: 'Sim. Em Ajustes → Túnel dividido você envia pela VPN só os sites e serviços escolhidos ou os deixa de fora. As regras funcionam por site e endereço, não por app.' },
    ],
  },
  'free-vpn-iphone': {
    h1: 'VPN grátis para iPhone: como funciona e como configurar',
    lead:
      'O FollowNet é uma VPN grátis para iPhone com servidores básicos e limite semanal que zera toda segunda. Baixe o app, entre como convidado e conecte.',
    sections: [
      {
        title: 'Existe VPN grátis de verdade para iPhone?',
        body:
          'Existe, mas não vem no iOS: o iPhone consegue se conectar a um servidor VPN, só que não traz nenhum. Na App Store, “grátis” quer dizer uma de três coisas. Um plano gratuito com limites, bancado por quem assina o completo. Um app que vive de anúncios ou dos seus dados. Ou um teste que depois vira assinatura. Procure o primeiro tipo. O FollowNet Free é um deles.',
      },
      {
        title: 'Plano grátis ou teste grátis? Confira antes de tocar',
        body:
          'Um plano grátis não tem data para acabar e nunca cobra. Já o teste pede que você confirme uma assinatura na App Store, e a Apple renova sozinha se você não cancelar pelo menos 24 horas antes do fim. Se a primeira tela mostra um preço “após 3 dias” ou “após 7 dias”, é um teste. Para ver e cancelar assinaturas, abra Ajustes → seu nome → Assinaturas. Apagar o app não cancela a cobrança.',
      },
      {
        title: 'O que o FollowNet Free oferece no iPhone',
        body:
          'Você usa os servidores básicos com uma cota semanal de tráfego que zera toda segunda-feira. A VPN protege todos os apps do iPhone, não só o Safari, no Wi‑Fi e nos dados móveis. Dá para começar no modo convidado, sem conta. O Premium libera todos os servidores, tira o limite semanal e vale em até 5 aparelhos. Se a cota acabar no meio da semana, espere a segunda ou assine o Premium.',
        image: 'servers',
        imageCaption: 'O Local ideal escolhe o servidor de menor ping.',
      },
      {
        title: 'Configurações de VPN grátis: preciso digitar algo?',
        body:
          'Não. Com um app, você permite a configuração de VPN uma vez e o iOS preenche o resto. O formulário em Ajustes → Geral → VPN e Gerenciamento de Dispositivo serve para quem já tem endereço de servidor e login, em geral da empresa. Desconfie de sites que distribuem servidores, senhas ou perfis de configuração de graça: você não sabe quem controla aquele servidor, e todo o seu tráfego passaria por ele.',
      },
      {
        title: 'Como fazer o limite semanal render',
        body:
          'Use a VPN onde ela faz mais diferença: café, hotel, aeroporto e outras redes Wi‑Fi que não são suas. Deixe Ajustes → Conexão automática em Só Wi‑Fi, assim os dados móveis não gastam a cota. Deixe atualizações do iOS, backups na nuvem e vídeos longos para quando a VPN estiver desligada. Sites que não precisam de proteção podem ficar fora da VPN em Ajustes → Split tunneling.',
        image: 'autoconnect',
        imageCaption: 'A Conexão automática define quando a VPN liga.',
      },
      {
        title: 'Como avaliar uma VPN grátis na App Store',
        body:
          'Abra a página do app e role para baixo. O nome do desenvolvedor deve levar a um site de verdade, e Privacidade do App mostra quais dados o app diz coletar. Em Compras dentro do app você vê o que é pago e se há um teste. Depois leia a política de privacidade: ela deve dizer com clareza o que fica guardado. Se o app promete tudo de graça, sem limite, anúncio ou plano pago, pergunte quem paga os servidores.',
      },
    ],
    steps: {
      title: 'Como configurar uma VPN grátis no iPhone',
      items: [
        'Baixe o FollowNet na App Store.',
        'Abra o app e continue como convidado ou entre com Apple, Google ou um código enviado por e-mail.',
        'Toque em Conectar e escolha Permitir quando o iOS pedir para adicionar configurações de VPN. Confirme com Face ID, Touch ID ou código.',
        'Confira o ícone VPN na barra de status ou na Central de Controle.',
        'Deixe Ajustes → Conexão automática em Só Wi‑Fi para economizar a cota da semana.',
      ],
    },
    table: {
      title: 'O que “grátis” quer dizer em uma VPN para iPhone',
      head: ['Tipo', 'Com o que você paga', 'Bom saber'],
      rows: [
        ['Plano grátis com limites, como o FollowNet Free', 'Limite de dados, servidores ou aparelhos', 'Não expira; quem assina cobre os custos'],
        ['App grátis com anúncios', 'Sua atenção e, às vezes, seus dados', 'Leia antes a Privacidade do App e a política'],
        ['Teste grátis', 'Assinatura depois de alguns dias', 'Renova sozinho se você não cancelar a tempo'],
        ['Navegador com VPN embutida', 'Em geral, um limite de dados', 'Protege só o navegador, não os outros apps'],
        ['Servidor grátis de um site', 'Confiança em um desconhecido', 'Seu tráfego passa pelo servidor dele; melhor evitar'],
      ],
    },
    bullets: [
      'Plano grátis sem data para acabar, não um teste',
      'Limite semanal que zera toda segunda-feira',
      'Protege todos os apps, no Wi‑Fi e nos dados móveis',
      'Nada para digitar: basta permitir a VPN uma vez',
      'Modo convidado: comece sem conta',
    ],
    cta: CTA,
    faq: [
      { q: 'O iPhone já vem com VPN grátis?', a: 'Não. O iOS tem ajustes para conectar a um servidor VPN que você já tenha, mas não oferece um. A Retransmissão Privada faz parte do iCloud+, que é pago, e protege principalmente o Safari.' },
      { q: 'O FollowNet é grátis para sempre ou é só um teste?', a: 'O Free é um plano, não um teste. Ele tem um limite semanal que zera toda segunda-feira e não vira assinatura sozinho.' },
      { q: 'Qual VPN grátis para iPhone não tem limite de dados?', a: 'Alguns provedores têm planos grátis sem limite de dados, mas restringem outra coisa, como a escolha do servidor ou o número de aparelhos. O FollowNet Free dá acesso aos servidores básicos com limite semanal. Escolha o limite que menos incomoda você.' },
      { q: 'VPN grátis no iPhone é segura?', a: 'Depende de quem está por trás. Confira o desenvolvedor, a Privacidade do App e a política de privacidade. A VPN criptografa o tráfego até o servidor dela, mas não impede phishing nem malware.' },
      { q: 'O que acontece quando a cota grátis acaba?', a: 'O tráfego grátis volta na segunda-feira. Se você precisar da VPN antes, o Premium tira o limite semanal.' },
      { q: 'Posso usar a VPN grátis no iPad também?', a: 'Sim. O app funciona no iPhone e no iPad, e a mesma conta vale no Mac e no Android.' },
      { q: 'Como remover uma VPN grátis do iPhone?', a: 'Apague o app e veja em Ajustes → Geral → VPN e Gerenciamento de Dispositivo se sobrou algum perfil. Se você começou um teste, cancele separadamente em Assinaturas.' },
    ],
  },
  'vpn-for-ipad': {
    h1: 'VPN para iPad: como configurar e usar grátis',
    lead:
      'Uma VPN para iPad criptografa o tráfego de todos os apps, no Wi‑Fi e nos dados móveis. Baixe o FollowNet, permita a VPN e conecte. Tem plano grátis.',
    sections: [
      {
        title: 'O que a VPN faz no iPad',
        body:
          'Ela leva tudo o que o iPad envia e recebe por um túnel criptografado até um servidor VPN. Quem cuida do Wi‑Fi do café ou do hotel vê que você usa uma VPN, mas não quais sites e apps você abre. Os sites enxergam o endereço IP do servidor, não o seu. A VPN funciona no nível do sistema e protege Safari, Mail, jogos e mensageiros ao mesmo tempo, mesmo com dois apps lado a lado no Split View ou no Stage Manager.',
        image: 'connect',
        imageCaption: 'Um toque em Conectar liga a VPN.',
      },
      {
        title: 'Wi‑Fi, chip ou internet do iPhone: o que fica protegido',
        body:
          'O iPad só com Wi‑Fi fica protegido em qualquer rede em que você entrar. O iPad com chip fica protegido também nos dados móveis. A surpresa está no Acesso Pessoal: quando o iPad usa a internet do iPhone, a VPN ligada no iPhone normalmente não vale para o iPad. O celular protege os próprios apps e repassa o tráfego do iPad por fora do túnel. Por isso, ligue a VPN no próprio iPad. A mesma conta FollowNet serve nos dois.',
      },
      {
        title: 'O iPad já vem com VPN?',
        body:
          'Vem com os ajustes, não com o serviço. Em Ajustes → Geral → VPN e Gerenciamento de Dispositivo dá para digitar o endereço de um servidor e um login, em geral fornecidos pela empresa ou pela faculdade. O iPadOS não traz um servidor próprio. A Retransmissão Privada do iCloud também não é uma VPN completa: faz parte do iCloud+, que é pago, protege principalmente o Safari e não deixa escolher o país do servidor. Para proteger todos os apps, você precisa de um app de VPN.',
      },
      {
        title: 'VPN grátis no iPad: como fazer o limite render',
        body:
          'O FollowNet Free dá acesso aos servidores básicos e a uma cota semanal de tráfego que zera toda segunda-feira. No iPad ela pode acabar mais rápido do que no celular, porque é nele que muita gente vê vídeos e baixa arquivos grandes. Se o seu iPad não tem chip, a opção Só Wi‑Fi em Ajustes → Conexão automática liga a VPN em casa também. Para economizar, deixe a Conexão automática desligada e toque em Conectar quando estiver no Wi‑Fi dos outros. O Premium tira o limite.',
        image: 'autoconnect',
        imageCaption: 'A Conexão automática define quando a VPN liga.',
      },
      {
        title: 'Como escolher a melhor VPN para o seu iPad',
        body:
          'Comece pela página do app na App Store. Ela deve citar o iPad em compatibilidade, trazer um desenvolvedor com site de verdade e mostrar em Privacidade do App quais dados são coletados. Veja se “grátis” é um plano ou um teste que vira assinatura. Depois teste nas suas redes: se conecta rápido, se as chamadas de vídeo não travam e se a VPN volta quando o iPad sai do repouso. Para esse teste, um plano grátis já basta.',
      },
      {
        title: 'A VPN não conecta no iPad?',
        body:
          'Primeiro veja se a internet funciona sem a VPN. O Wi‑Fi de hotel e aeroporto costuma pedir que você aceite os termos em uma página de login. Depois confira se há só um app de VPN ativo, porque o iPadOS usa um por vez. No FollowNet, deixe Ajustes → Protocolo VPN em Smart, para o app poder tentar outro protocolo, e escolha outro servidor. Se nada ajudar, reinicie o iPad e atualize o app.',
        image: 'servers',
        imageCaption: 'O Local ideal escolhe o servidor de menor ping.',
      },
    ],
    steps: {
      title: 'Como configurar uma VPN no iPad',
      items: [
        'Baixe o FollowNet na App Store. É o mesmo app do iPhone.',
        'Abra o app e continue como convidado ou entre com Apple, Google ou um código enviado por e-mail.',
        'Toque em Conectar e escolha Permitir quando o iPadOS pedir para adicionar configurações de VPN.',
        'Confirme com Face ID, Touch ID ou código.',
        'Confira o ícone VPN na barra de status ou na Central de Controle.',
        'Ligue Ajustes → Kill switch se quiser que a internet pare quando a VPN cair.',
      ],
    },
    table: {
      title: 'Formas de usar VPN no iPad',
      head: ['Opção', 'O que protege', 'Bom saber'],
      rows: [
        ['App de VPN, como o FollowNet', 'Todos os apps do iPad', 'Permita uma vez; depois é só um toque'],
        ['Configuração manual nos Ajustes', 'Todos os apps do iPad', 'Exige endereço de servidor e login'],
        ['Retransmissão Privada do iCloud', 'Principalmente o Safari', 'Exige iCloud+; sem escolha de país do servidor'],
        ['Navegador com VPN embutida', 'Só esse navegador', 'Mail, jogos e outros apps ficam de fora'],
        ['VPN no iPhone que compartilha a internet', 'O iPhone, normalmente não o iPad', 'Ligue a VPN no iPad também'],
      ],
    },
    bullets: [
      'Um só app para iPhone e iPad',
      'Protege todos os apps, não só o Safari',
      'Funciona no iPad só com Wi‑Fi e no iPad com chip',
      'Usando a internet do iPhone? Ligue a VPN no iPad',
      'Plano grátis com limite semanal que zera na segunda',
    ],
    cta: CTA,
    faq: [
      { q: 'Preciso de VPN no iPad?', a: 'Ela ajuda mais em redes Wi‑Fi que não são suas: café, hotel, aeroporto, faculdade. Em casa, evita que o provedor de internet veja quais sites você abre. Ela não impede phishing, malware nem o rastreamento por contas em que você entrou.' },
      { q: 'Existe VPN grátis para iPad?', a: 'Sim. O FollowNet Free funciona no iPad com servidores básicos e um limite semanal que zera toda segunda-feira. É um plano, não um teste.' },
      { q: 'Preciso de outro app ou outra conta para o iPad?', a: 'Não. O mesmo app da App Store funciona no iPhone e no iPad, e a mesma conta vale no Mac e no Android. O Premium cobre até 5 aparelhos.' },
      { q: 'A VPN do iPhone protege o iPad?', a: 'Não. Cada aparelho precisa da própria conexão, normalmente até quando o iPad usa a internet do iPhone.' },
      { q: 'Posso usar VPN no iPad da escola ou da empresa?', a: 'Pergunte antes a quem administra o aparelho. iPads gerenciados podem restringir novos apps e ajustes de VPN, ou já ter uma VPN da organização.' },
      { q: 'Dá para deixar alguns sites fora da VPN?', a: 'Sim. Em Ajustes → Split tunneling você escolhe quais sites ficam fora da VPN no iPad. Isso também economiza a cota da semana.' },
      { q: 'Como desligar ou remover a VPN do iPad?', a: 'Toque em Desconectar no app. Para remover, apague o app e veja em Ajustes → Geral → VPN e Gerenciamento de Dispositivo se sobrou algum perfil.' },
    ],
  },
  'ikev2-vpn-ios': {
    h1: 'VPN IKEv2 para iOS — estável em redes móveis',
    lead:
      'O IKEv2 é um protocolo VPN consagrado para iPhone e iPad: reconecta rápido quando você troca entre Wi‑Fi e dados móveis. O FollowNet suporta IKEv2 junto com WireGuard, AmneziaWG e Smart Connect.',
    sections: [
      { title: 'Quando escolher IKEv2 no iOS', body: 'O IKEv2 lida bem com mudanças de rede — no trajeto, no elevador, ao alternar entre 4G e Wi‑Fi. É uma boa escolha quando sua operadora limita ou bloqueia o WireGuard.' },
      { title: 'IKEv2 no FollowNet', body: 'Escolha IKEv2 manualmente em Ajustes → Protocolo ou use o Smart Connect. O app mostra quais combinações de protocolo e servidor estão disponíveis no momento.' },
    ],
    bullets: ['Reconexões estáveis ao trocar de antena', 'Disponível no Free e no Premium', 'Funciona com conexão automática e DNS personalizado', 'O Smart Connect pode escolher IKEv2 automaticamente'],
    cta: CTA,
    faq: [
      { q: 'O IKEv2 é seguro no iPhone?', a: 'Bem configurado, o IKEv2 usa criptografia forte. O FollowNet o implementa dentro do framework de VPN da Apple.' },
      { q: 'IKEv2 ou WireGuard no iOS?', a: 'O WireGuard costuma ser mais rápido; o IKEv2 pode ser mais estável em algumas redes móveis. O Smart Connect testa os dois.' },
      { q: 'Como ativo o IKEv2?', a: 'Ajustes → Protocolo → IKEv2, ou ative o Smart Connect para a escolha automática.' },
    ],
  },
  'vpn-for-wifi': {
    h1: 'VPN para Wi‑Fi público no iPhone — fique criptografado',
    lead:
      'Cafés, aeroportos, hotéis e redes de visitantes são práticos, mas arriscados. O FollowNet criptografa o tráfego do iPhone e do iPad até o servidor VPN em redes Wi‑Fi em que você não confia totalmente — no tráfego semanal do Free ou ilimitado com o Premium.',
    sections: [
      {
        title: 'Riscos em Wi‑Fi aberto e de visitantes',
        body:
          'Hotspots compartilhados podem expor tráfego sem criptografia a outras pessoas na mesma rede. Até um Wi‑Fi de visitantes com senha pode ser operado por terceiros pouco confiáveis. A VPN adiciona criptografia entre o seu aparelho e o servidor VPN; sozinha, ela não torna «seguro» um hotspot malicioso nem impede phishing.',
      },
      {
        title: 'Configuração recomendada para Wi‑Fi público',
        body:
          'Entre na rede, conclua primeiro o login do portal cativo e depois conecte o FollowNet. Em redes desconhecidas, prefira o Smart Connect. Ative a conexão automática «Só Wi‑Fi» se quiser que o túnel ligue assim que você sair das redes de casa em que já confia.',
      },
      {
        title: 'Conexão automática e hábitos do dia a dia',
        body:
          'Os modos de conexão automática (Só Wi‑Fi, Só 4G, Sempre ou Desligada) definem quando a VPN liga. Combine com um widget na Tela de Início para confirmar que o túnel está ativo quando você se senta com o café — o status primeiro, não um painel de marketing.',
      },
      {
        title: 'Velocidade e portais cativos',
        body:
          'Um pouco de overhead é normal na internet de hotel. Use o Speed Test e um local mais próximo listado no app. Se o WireGuard falhar depois do portal, tente o Smart Connect ou AmneziaWG/Hysteria2. A VPN não cria banda que o hotspot não tem.',
      },
      {
        title: 'Free semanal ou Premium no Wi‑Fi',
        body:
          'O Free criptografa sessões em Wi‑Fi público dentro do tráfego semanal — o suficiente para dias de viagem e trabalho em cafés. Streaming o dia inteiro ou uploads grandes no Wi‑Fi do hotel costumam pedir Premium. Os locais de cada plano estão no app.',
      },
    ],
    bullets: [
      'Criptografe o tráfego no Wi‑Fi de cafés, aeroportos, hotéis e visitantes',
      'Conclua o portal cativo e depois conecte a VPN',
      'Conexão automática no Wi‑Fi para não esquecer',
      'Smart Connect para hotspots filtrados ou problemáticos',
      'Tráfego semanal Free ou Premium para sessões ilimitadas',
    ],
    cta: CTA,
    faq: [
      { q: 'Preciso de VPN no Wi‑Fi de casa?', a: 'Redes domésticas costumam ser mais seguras. Use VPN se quiser mais privacidade em relação ao provedor ou se divide a rede com visitantes.' },
      { q: 'A VPN deixa o Wi‑Fi do hotel mais lento?', a: 'Um pouco de overhead é normal. Use o Speed Test e tente um servidor mais próximo listado no app para melhorar o resultado.' },
      { q: 'O FollowNet funciona nas páginas de login de portais cativos?', a: 'Normalmente conecte a VPN depois de concluir o portal e mantenha o túnel ligado pelo resto da sessão.' },
      { q: 'O Free basta para Wi‑Fi público?', a: 'Sim para sessões curtas e médias dentro do tráfego semanal Free. Uso pesado o dia todo costuma exigir Premium.' },
    ],
  },
  'smart-connect-vpn': {
    h1: 'VPN com Smart Connect — protocolo automático para iOS',
    lead:
      'O Smart Connect é o modo adaptativo do FollowNet: usa o contexto da rede quando disponível e escolhe entre WireGuard, IKEv2, AmneziaWG, Hysteria2 e VLESS Reality — com alternativas e checagem de saída para você perder menos tempo testando na mão.',
    sections: [
      {
        title: 'Como o Smart Connect funciona',
        body:
          'Com o protocolo em Smart, o FollowNet considera as dicas de região e provedor enviadas pelo servidor quando existem, escolhe um túnel inicial e pode subir uma escada de recuperação (muitas vezes Hysteria2 → VLESS Reality → AmneziaWG → WireGuard → IKEv2, pulando o que seus servidores não oferecem). Depois que você está online, o app mostra o que está ativo. Dá para mudar a qualquer momento em Ajustes → Protocolo.',
      },
      {
        title: 'Por que o VLESS Reality está na cadeia',
        body:
          'Algumas operadoras identificam ou travam o WireGuard clássico — e até o AmneziaWG. O VLESS com camuflagem tipo REALITY é outro caminho quando um túnel aparece como conectado mas não passa tráfego real. O FollowNet verifica a saída antes de considerar a sessão saudável.',
      },
      {
        title: 'Quando deixar o Smart Connect ligado',
        body:
          'Viajantes, provedores restritivos, internet de hotel e chips de viagem são os casos principais. Prefira o perfil Restricted quando quiser Smart Connect com conexão automática «Sempre» e o servidor mais rápido sem ficar cuidando de cada protocolo.',
      },
      {
        title: 'Quando escolher o protocolo manualmente',
        body:
          'Se o WireGuard já é rápido em casa, fixe-o. Use o modo manual para comparar no Speed Test. Volte ao Smart Connect (ou Restricted) em redes desconhecidas de cafés, aeroportos ou chips estrangeiros.',
      },
      {
        title: 'Smart Connect, conexão automática e perfis',
        body:
          'A conexão automática decide quando a VPN liga (Wi‑Fi, 4G, Sempre). O Smart Connect decide qual protocolo tentar depois. Os perfis de rede juntam os dois com DNS e modo de servidor — Public Wi‑Fi fixa WireGuard, Travel fixa IKEv2 e Restricted mantém o Smart Connect no máximo.',
      },
      {
        title: 'Limites e Free semanal x Premium',
        body:
          'O Smart Connect traz conveniência; não garante conexão em toda rede nem passa por um portal cativo que você pulou. O Free inclui o Smart Connect dentro do tráfego semanal. O Premium remove o limite e libera os locais Premium mostrados para esse plano no app.',
      },
    ],
    bullets: [
      'Protocolo automático entre WireGuard, IKEv2, AmneziaWG, Hysteria2 e VLESS Reality',
      'Escada de alternativas com checagem de saída — não só um status verde',
      'Combina com conexão automática e perfis de rede (incluindo Restricted)',
      'Protocolo e servidor ativos visíveis depois de conectar',
      'Disponível no tráfego semanal Free e no Premium',
    ],
    cta: CTA,
    faq: [
      { q: 'Como ligo o Smart Connect?', a: 'Ajustes → Protocolo → Smart (o nome pode variar conforme a versão). Ou aplique o perfil Restricted.' },
      { q: 'Dá para ver qual protocolo o Smart Connect escolheu?', a: 'Sim. O app mostra o protocolo e o servidor ativos depois da conexão.' },
      { q: 'O Smart Connect usa VLESS Reality?', a: 'Sim, quando esse protocolo está disponível para a sua sessão e o contexto da rede ou as alternativas pedem. Você também pode fixar o VLESS manualmente.' },
      { q: 'O Smart Connect garante acesso em qualquer lugar?', a: 'Não. Ele melhora as chances em redes difíceis, mas não supera leis locais, bloqueios totais ou hotspots com defeito.' },
    ],
  },
  'network-profiles-ios': {
    h1: 'Perfis de rede no iOS — Smart, Public Wi‑Fi, Travel, Restricted',
    lead:
      'Um perfil do FollowNet junta protocolo, DNS, conexão automática e modo de servidor para o café e o Wi‑Fi de casa não dividirem os mesmos padrões. Os perfis prontos são exatamente os que vêm no app.',
    sections: [
      {
        title: 'O que um perfil guarda',
        body:
          'Ajustes → Perfis de rede ajusta quatro opções de uma vez: protocolo preferido (ou Smart), DNS predefinido, modo de conexão automática e modo de servidor (Mais rápido / Último usado / Específico). Aplique um perfil em vez de reajustar quatro menus a cada troca de rede.',
      },
      {
        title: 'Smart (padrão)',
        body:
          'Protocolo: Smart · DNS: Sistema/Padrão · Conexão automática: Desligada · Servidor: Último usado. O ponto de partida do dia a dia quando o FollowNet deve escolher o túnel e voltar à última cidade.',
      },
      {
        title: 'Public Wi‑Fi',
        body:
          'Protocolo: WireGuard · DNS: Quad9 · Conexão automática: Só Wi‑Fi · Servidor: Mais rápido. Depois do portal cativo, criptografe em hotspots compartilhados com baixa latência e um resolvedor focado em privacidade.',
      },
      {
        title: 'Travel',
        body:
          'Protocolo: IKEv2 · DNS: Cloudflare · Conexão automática: Sempre · Servidor: Mais rápido. Ajustado para roaming e trocas entre 4G e Wi‑Fi de hotel — confiabilidade sem surpresas em vez de protocolos da moda.',
      },
      {
        title: 'Restricted e perfis próprios',
        body:
          'O Restricted mantém o protocolo em Smart, DNS Quad9, conexão automática Sempre e servidor Mais rápido — para redes com inspeção profunda de pacotes em que você quer a escada completa do Smart Connect (Hysteria2 / VLESS Reality / AmneziaWG / WireGuard / IKEv2). Crie um perfil próprio quando um hotel só funciona com protocolo fixo, DNS e uma cidade específica.',
      },
    ],
    bullets: [
      'Quatro perfis prontos com protocolo / DNS / conexão automática / modo de servidor definidos',
      'Restricted = Smart + Sempre + Mais rápido para redes hostis',
      'Perfis próprios para receitas de hotel ou escritório já testadas',
      'As mesmas ferramentas no Free semanal e no Premium',
      'Funciona com o atalho «Aplicar perfil» da Apple',
    ],
    cta: CTA,
    faq: [
      { q: 'Onde encontro os perfis de rede?', a: 'No app FollowNet para iOS: Ajustes → Perfis de rede (e no menu de perfis da tela principal).' },
      { q: 'O Restricted usa VLESS?', a: 'O Restricted deixa o protocolo em Smart, então o Smart Connect pode subir até o VLESS Reality quando esse caminho está disponível — ele não fixa um único protocolo.' },
      { q: 'Os perfis são só do Premium?', a: 'Os perfis prontos estão disponíveis no Free dentro do tráfego semanal. O Premium acrescenta principalmente capacidade e um mapa de servidores maior.' },
      { q: 'Qual a diferença para usar só o Smart Connect?', a: 'O Smart Connect escolhe o protocolo. Um perfil também define DNS, conexão automática e modo de servidor com um toque.' },
    ],
  },
  'amneziawg-vpn-ios': {
    h1: 'VPN AmneziaWG no iOS — WireGuard aprimorado para redes instáveis',
    lead:
      'O AmneziaWG é um protocolo baseado no WireGuard e aprimorado para redes instáveis ou congestionadas. O FollowNet inclui o AmneziaWG no iOS e pode ativá-lo automaticamente pelo Smart Connect.',
    sections: [
      { title: 'Por que um protocolo extra ajuda', body: 'Algumas operadoras e redes Wi‑Fi de hotéis ou públicas lidam mal com o tráfego VPN comum — a conexão cai ou fica lenta. O AmneziaWG mantém o núcleo do WireGuard e acrescenta ajustes de conexão que podem ficar mais estáveis nessas redes.' },
      { title: 'Usando o AmneziaWG no FollowNet', body: 'Ative o Smart Connect para a troca automática ou escolha AmneziaWG manualmente em Ajustes → Protocolo. O desempenho pode ser diferente do WireGuard puro; o Speed Test ajuda a comparar.' },
    ],
    bullets: ['Protocolo baseado no WireGuard para redes instáveis', 'Disponível pelo Smart Connect ou na escolha manual', 'A disponibilidade de servidores aparece no app', 'Network Extension nativa do iOS'],
    cta: CTA,
    faq: [
      { q: 'O AmneziaWG é o mesmo que o WireGuard?', a: 'É baseado no WireGuard, com ajustes de conexão extras para redes em que o WireGuard comum fica instável.' },
      { q: 'Quando devo usar o AmneziaWG?', a: 'Quando o WireGuard está instável ou lento na sua rede — por exemplo, com alguns chips de viagem ou Wi‑Fi público lotado.' },
      { q: 'O AmneziaWG está no plano gratuito?', a: 'A disponibilidade de protocolos depende do seu plano; veja no app os limites atuais do Free e do Premium.' },
    ],
  },
  'no-logs-vpn': {
    h1: 'Privacidade de VPN no iPhone — além dos slogans «no-logs»',
    lead:
      'O FollowNet busca minimizar a coleta de dados. Nossa Política de Privacidade explica exatamente o que é processado para acesso à conta, funcionamento da VPN, suporte e análise — e não um slogan absoluto de «zero logs».',
    sections: [
      {
        title: 'O que promessas de privacidade significam na prática',
        body:
          'Uma VPN com conta não funciona com literalmente zero dados: login por e-mail e status da assinatura exigem metadados do serviço. Slogans absolutos de «no-logs» escondem essa realidade. A Política de Privacidade publicada define como o FollowNet trata e guarda os dados hoje.',
      },
      {
        title: 'O que ler antes de conectar',
        body:
          'Nossa Política de Privacidade cobre categorias de dados, finalidades, retenção, direitos da LGPD/GDPR e CCPA, uso do Firebase Analytics, tratamento de DNS e chamados de suporte. Confie nesse documento, não em resumos de landing page — inclusive este.',
      },
      {
        title: 'Conta, cobrança e Apple',
        body:
          'O FollowNet usa login com código por e-mail. O Premium é cobrado pela App Store da Apple. A Apple processa os pagamentos da assinatura; o túnel VPN roda no sandbox da Network Extension do iOS. Não alegamos auditorias «no-logs» de terceiros que não publicamos aqui.',
      },
      {
        title: 'Hábitos práticos de privacidade no iPhone',
        body:
          'Mantenha o iOS atualizado, use um código forte ou Face ID, ative a conexão automática em Wi‑Fi público e revise os perfis de DNS se quiser um resolvedor específico. A VPN criptografa o tráfego até o servidor VPN; ela não substitui a atenção ao phishing nem os cuidados com o aparelho.',
      },
      {
        title: 'Free semanal, Premium e transparência',
        body:
          'A mesma Política de Privacidade vale para o Free e o Premium. O Free inclui tráfego semanal para avaliação; o Premium remove o limite. Limites do plano e locais aparecem no app — não como números de marketing inventados nesta página.',
      },
    ],
    bullets: [
      'Política de Privacidade em follow-net.com/privacy — a fonte oficial',
      'Login com código por e-mail; sem promessas de «zero dados»',
      'Categorias de dados e retenção descritas na política',
      'Cobrança do Premium feita pela Apple',
      'A mesma transparência no Free semanal e no Premium',
    ],
    cta: CTA,
    faq: [
      { q: 'O que o FollowNet processa?', a: 'Veja a Política de Privacidade atual para as categorias de dados, finalidades e prazos de retenção exatos.' },
      { q: 'Onde fica a política de privacidade?', a: 'Em https://follow-net.com/privacy — com link no app e na página da App Store.' },
      { q: 'Vocês alegam uma auditoria formal no-logs?', a: 'Não confie em slogans de auditoria nesta página. O que processamos hoje está na Política de Privacidade publicada.' },
      { q: 'A Apple vê o meu uso da VPN?', a: 'A Apple processa as assinaturas da App Store; o túnel VPN roda no sandbox da Network Extension do iOS. Os detalhes relevantes para a privacidade estão na nossa Política de Privacidade.' },
    ],
  },
  'best-vpn-iphone': {
    h1: 'Melhor VPN para iPhone — o que avaliar em 2026',
    lead:
      'A melhor VPN de iPhone para você é nativa do iOS, transparente sobre privacidade, rápida nas suas redes e honesta sobre Free e pago. Aqui vai uma checklist prática e como o FollowNet se encaixa — sem afirmar ser o número 1 para todo mundo.',
    sections: [
      {
        title: 'Checklist para apps de VPN no iPhone',
        body:
          'Prefira apps da App Store, VPN de verdade via Network Extension (não uma «VPN» só de navegador), Política de Privacidade clara, protocolos modernos (WireGuard/IKEv2 e opções para redes filtradas), conexão automática e um suporte que responda. Evite apps sem empresa ou política verificáveis.',
      },
      {
        title: 'Como o FollowNet se sai nessa checklist',
        body:
          'O FollowNet é um app nativo de iOS com WireGuard, IKEv2, AmneziaWG, Hysteria2, Smart Connect, conexão automática, DNS personalizado, Speed Test, widgets e Atalhos. O Free inclui tráfego semanal; o Premium é opcional pela Apple. Os locais dos servidores estão listados no app.',
      },
      {
        title: 'Teste antes de assinar',
        body:
          'Instale o Free, aprove a configuração de VPN, rode o Speed Test com e sem VPN no Wi‑Fi de casa e na rede móvel e depois teste uma rede de café com o Smart Connect. Se velocidade e estabilidade agradarem, o Premium remove o limite semanal do Free.',
      },
      {
        title: 'O que «a melhor» não deveria significar',
        body:
          'Desconfie de desbloqueio garantido de streaming, «servidores em todos os países», slogans absolutos de no-logs sem política e números de servidores falsos. O FollowNet não promete nada disso. A disponibilidade depende da sua rede e das regras locais.',
      },
      {
        title: 'Decidindo entre Free semanal e Premium',
        body:
          'Escolha o Free se você precisa de proteção ocasional em Wi‑Fi público e quer avaliar. Escolha o Premium para tráfego ilimitado e os locais Premium do seu plano. A qualidade da criptografia não é paga — capacidade e locais, sim.',
      },
    ],
    bullets: [
      'Network Extension nativa da App Store — não um perfil instalado por fora',
      'WireGuard + IKEv2 + Smart Connect + AmneziaWG + Hysteria2',
      'Conexão automática, DNS, Speed Test e widgets para o dia a dia',
      'Tráfego semanal Free para avaliar — Premium opcional',
      'Política de Privacidade acima de slogans',
    ],
    cta: CTA,
    faq: [
      { q: 'O FollowNet é a melhor VPN para todo mundo?', a: 'Nenhuma VPN serve para todos. O FollowNet foca em iOS, protocolos modernos e Smart Connect — teste o tráfego semanal Free para ver se velocidade e servidores funcionam para você.' },
      { q: 'Por que priorizar o iOS?', a: 'O FollowNet prioriza uma experiência caprichada no iPhone e no iPad, com uma extensão do Chrome para o computador, em vez de se espalhar por todas as plataformas.' },
      { q: 'Como comparo velocidades?', a: 'Use o Speed Test integrado com e sem VPN nas suas redes Wi‑Fi e móveis de costume.' },
      { q: 'Ela desbloqueia todos os catálogos de streaming?', a: 'Não. O FollowNet criptografa sua conexão e oferece as saídas regionais listadas no app; os catálogos ainda podem restringir usuários de VPN.' },
    ],
  },
  'auto-connect-vpn-ios': {
    h1: 'VPN com conexão automática no iOS — conecta quando a rede muda',
    lead:
      'A conexão automática do FollowNet liga a VPN sozinha no Wi‑Fi, nos dados móveis ou em qualquer rede — assim você não precisa tocar em Conectar toda vez que entra em um hotspot ou passa do Wi‑Fi para o 4G.',
    sections: [
      { title: 'Por que conexão automática no iPhone?', body: 'Wi‑Fi público e redes de viagem são exatamente quando mais se precisa de VPN — e quando mais se esquece de ligá-la. A conexão automática observa a sua rede e inicia o FollowNet quando a regra escolhida é atendida.' },
      { title: 'Modos de conexão automática no FollowNet', body: 'Escolha Desligada, Só Wi‑Fi, Só 4G ou Sempre em Ajustes → Conexão automática. Combine com o Smart Connect para que, ao ligar a VPN, sejam escolhidos o melhor protocolo e servidor.' },
    ],
    bullets: ['Só Wi‑Fi, Só 4G ou Sempre', 'Funciona com WireGuard, IKEv2 e Smart Connect', 'Disponível no Free e no Premium', 'Configure em Ajustes → Conexão automática'],
    cta: CTA,
    faq: [
      { q: 'Como ativo a conexão automática?', a: 'Abra o FollowNet → Ajustes → Conexão automática e escolha Só Wi‑Fi, Só 4G, Sempre ou Desligada.' },
      { q: 'Ela liga no Wi‑Fi de casa?', a: 'Só se você escolher Só Wi‑Fi ou Sempre. Muita gente usa Só Wi‑Fi para cafés e hotéis.' },
      { q: 'É o mesmo que o Smart Connect?', a: 'Não. A conexão automática decide quando ligar a VPN; o Smart Connect escolhe protocolo e servidor depois.' },
    ],
  },
  'dns-vpn-ios': {
    h1: 'VPN com DNS personalizado no iPhone — Quad9, Cloudflare e mais',
    lead:
      'O FollowNet permite escolher perfis de DNS no iOS: manter o DNS do sistema ou trocar para Quad9, Cloudflare, AdGuard e outros enquanto o túnel VPN está ativo.',
    sections: [
      { title: 'Por que o DNS importa com VPN', body: 'O DNS traduz nomes de domínio em endereços IP. Além da criptografia da VPN, algumas pessoas querem um resolvedor que bloqueie malware (Quad9), um DNS público rápido (Cloudflare) ou um DNS que bloqueie anúncios (AdGuard).' },
      { title: 'Perfis de DNS no FollowNet', body: 'Escolha um DNS predefinido nos Ajustes sem sair do app. Dependendo da configuração, as consultas DNS podem passar pelo túnel VPN — veja a Política de Privacidade para os detalhes do tratamento.' },
    ],
    bullets: ['Vários DNS predefinidos incluídos', 'Funciona junto com WireGuard e IKEv2', 'Útil para objetivos de privacidade e filtragem', 'Sem precisar de outro app de DNS'],
    cta: CTA,
    faq: [
      { q: 'Qual DNS devo usar?', a: 'Quad9 para foco em segurança, Cloudflare pela velocidade, AdGuard DNS para bloquear anúncios — ou o padrão do sistema.' },
      { q: 'O DNS personalizado substitui a criptografia da VPN?', a: 'Não. O DNS muda o resolvedor; a VPN continua criptografando o tráfego até o servidor VPN.' },
      { q: 'Posso usar perfis de DNS no Free?', a: 'Os ajustes de DNS ficam disponíveis conforme o seu plano atual no app.' },
    ],
  },
  'vpn-for-travel': {
    h1: 'VPN para viagens no iPhone — roaming, hotéis e aeroportos',
    lead:
      'Viajar significa Wi‑Fi desconhecido, chips estrangeiros e às vezes redes filtradas. O FollowNet mantém o mesmo uso no iOS enquanto o Smart Connect ajuda a escolher um protocolo para a rede atual.',
    sections: [
      { title: 'Situações de viagem', body: 'O Wi‑Fi da sala VIP do aeroporto, os portais cativos de hotel e os chips pré-pagos locais se comportam de jeitos diferentes. A VPN ajuda na privacidade; o Smart Connect ajuda na conexão quando os protocolos são restritos no exterior.' },
      { title: 'Dicas para quem viaja', body: 'Baixe o FollowNet antes de sair, entre com seu e-mail, rode o Speed Test no Wi‑Fi e na rede móvel e ative a conexão automática em redes não confiáveis. Os locais incluídos no seu plano aparecem no app.' },
    ],
    bullets: ['Vários locais listados no app', 'Smart Connect para redes desconhecidas', 'Conexão automática no Wi‑Fi de hotéis e aeroportos', 'Instale e teste antes da viagem'],
    cta: CTA,
    faq: [
      { q: 'A VPN funciona em todos os países?', a: 'Depende das leis e políticas de rede locais. Cada usuário é responsável por cumprir a legislação local.' },
      { q: 'Conecto antes ou depois do login no Wi‑Fi do hotel?', a: 'Normalmente depois do portal cativo; em seguida, ligue a VPN para o resto da sessão.' },
      { q: 'O roaming fica mais caro com VPN?', a: 'A VPN acrescenta um pouco de tráfego; as tarifas de roaming dependem da sua operadora, não do FollowNet.' },
    ],
  },
  'vpn-speed-test-ios': {
    h1: 'Speed Test de VPN para iPhone — meça antes de decidir',
    lead:
      'O FollowNet inclui um Speed Test para comparar no iOS a velocidade de download e a latência com a VPN ligada ou desligada, e entre locais — antes de passar para o Premium.',
    sections: [
      { title: 'Por que testar a velocidade da VPN no iOS', body: 'A velocidade depende da sua rede base, da distância até o servidor e do protocolo. Testar no seu Wi‑Fi e 4G reais ajuda a ter expectativas realistas — principalmente para streaming e chamadas de vídeo no iPad.' },
      { title: 'Como usar o Speed Test no FollowNet', body: 'Abra o Speed Test no app, meça primeiro sem VPN, depois conecte e teste de novo. Se os resultados variarem na sua operadora, compare o Smart Connect com WireGuard ou IKEv2 manual.' },
    ],
    bullets: ['Integrado ao FollowNet — sem apps de terceiros', 'Compare servidores e protocolos', 'Útil no Free e no Premium', 'Funciona no iPhone e no iPad'],
    cta: CTA,
    faq: [
      { q: 'A VPN sempre será mais lenta?', a: 'Algum overhead é normal por causa da criptografia e da distância. Um servidor próximo costuma diminuir a diferença.' },
      { q: 'Qual protocolo é o mais rápido?', a: 'Muitas vezes o WireGuard em boas redes; mas varia, então meça no seu local com o Speed Test.' },
      { q: 'O Speed Test consome meu tráfego?', a: 'Sim. Os testes consomem dados como qualquer download — lembre disso no limite semanal gratuito.' },
    ],
  },
  'secure-vpn-iphone': {
    h1: 'VPN segura para iPhone — criptografia, conexão automática e DNS',
    lead:
      'Segurança no iOS é mais do que um cadeado. O FollowNet combina criptografia WireGuard ou IKEv2, conexão automática opcional, DNS personalizado e uma Política de Privacidade publicada.',
    sections: [
      { title: 'Camadas de proteção', body: 'A VPN criptografa o tráfego até o servidor VPN. A conexão automática liga a VPN no Wi‑Fi público ou na rede móvel sem você tocar em nada. Os perfis de DNS podem acrescentar resolvedores com bloqueio ou focados em privacidade. Juntos, deixam o uso diário do iPhone mais robusto em redes não confiáveis.' },
      { title: 'Boas práticas de segurança', body: 'Mantenha o iOS atualizado, use um código forte ou Face ID, ative a conexão automática em Wi‑Fi público e leia a Política de Privacidade do FollowNet. Premium não significa «mais criptografia» — ele libera capacidade e servidores.' },
    ],
    bullets: ['Protocolos modernos: WireGuard, IKEv2, AmneziaWG', 'Conexão automática no Wi‑Fi ou 4G', 'DNS predefinidos personalizados', 'Revisão da App Store e extensão VPN isolada'],
    cta: CTA,
    faq: [
      { q: 'O FollowNet é seguro para usar o banco no iPhone?', a: 'A VPN acrescenta criptografia de transporte, mas use os apps oficiais do banco e sites HTTPS. O FollowNet não substitui os cuidados de segurança do aparelho.' },
      { q: 'VPN segura significa «nível militar»?', a: 'Termos de marketing variam. O FollowNet usa protocolos VPN modernos e padronizados — veja nossa documentação e a Política de Privacidade para os detalhes.' },
      { q: 'A VPN protege contra phishing?', a: 'Não. A VPN criptografa o tráfego; ela não bloqueia links maliciosos nem páginas de login falsas.' },
    ],
  },
  'hysteria2-vpn-ios': {
    h1: 'VPN Hysteria2 no iOS — outro caminho quando a rede trava os túneis',
    lead:
      'O FollowNet inclui o Hysteria2 no iPhone e no iPad junto com WireGuard, IKEv2 e AmneziaWG. Use manualmente ou deixe o Smart Connect escolher o protocolo quando sua rede perde pacotes ou é hostil ao tráfego VPN clássico.',
    sections: [
      { title: 'Quando o Hysteria2 ajuda no iOS', body: 'Algumas conexões de hotel, chips de viagem e operadoras com filtros degradam o WireGuard ou travam o estabelecimento da conexão. O Hysteria2 é um caminho alternativo prático dentro da pilha VPN do FollowNet — não é uma rede de mistura nem garante acesso em todo lugar.' },
      { title: 'Como ativar o Hysteria2', body: 'Abra Ajustes → Protocolo e escolha Hysteria2, ou deixe o Smart Connect ligado para a escolha automática. Depois de trocar, rode o Speed Test no mesmo Wi‑Fi ou 4G para comparar números reais em vez de adivinhar.' },
    ],
    bullets: ['Hysteria2 junto com WireGuard, IKEv2 e AmneziaWG', 'O Smart Connect pode escolhê-lo em redes difíceis', 'Escolha manual sempre disponível', 'Funciona com o limite semanal Free e o Premium'],
    cta: CTA,
    faq: [
      { q: 'O Hysteria2 é melhor que o WireGuard?', a: 'Nem sempre. Em redes tranquilas o WireGuard costuma ser o mais rápido; o Hysteria2 ajuda quando esses caminhos falham. Meça com o Speed Test.' },
      { q: 'O Smart Connect inclui o Hysteria2?', a: 'O Smart Connect avalia as condições da rede e pode escolher entre os protocolos suportados pelo FollowNet, incluindo o Hysteria2 quando faz sentido.' },
      { q: 'O Hysteria2 está no Free?', a: 'Os protocolos disponíveis seguem o seu plano no app. O Free usa o mesmo conjunto de protocolos modernos dentro do limite semanal.' },
    ],
  },
  'vpn-chrome-extension': {
    h1: 'Extensão VPN FollowNet para Chrome — navegação no computador, mesma conta',
    lead:
      'Precisa do FollowNet fora do iPhone? A extensão do Chrome cobre o tráfego do navegador no Chrome do computador, com a mesma conta e limites honestos de Free e Premium — enquanto o app de iOS continua sendo a VPN de sistema do aparelho inteiro.',
    sections: [
      {
        title: 'Para que serve a extensão',
        body:
          'A extensão do Chrome protege a navegação no Chrome (ou em navegadores Chromium compatíveis) no computador. Entre com seu código de e-mail do FollowNet, escolha um local do seu plano e mantenha o popup simples. É um proxy do navegador — não uma VPN de sistema completa para todos os apps do macOS ou Windows.',
      },
      {
        title: 'O que ela não cobre',
        body:
          'O tráfego fora do navegador compatível — apps de desktop, outros navegadores, atualizações do sistema — não é protegido pela extensão. Para cobrir o celular ou tablet inteiro, use o app FollowNet para iOS com Network Extension.',
      },
      {
        title: 'Como ela complementa o iPhone',
        body:
          'Use o app de iOS para conexão automática, widgets, rede móvel, perfis de rede e VPN para todos os apps. Use o Chrome quando estiver no computador. Uma conta une os dois; o tráfego semanal Free, o Premium e as vagas de aparelhos acompanham a conta.',
      },
      {
        title: 'Kill Switch, listas de anúncios e roteamento',
        body:
          'O Kill Switch tenta impedir que o Chrome vaze tráfego se o proxy cair (só no navegador, não no sistema todo). Listas opcionais no estilo EasyList / AdGuard reduzem anúncios e rastreadores. O roteamento por site pode mandar alguns domínios pelo proxy enquanto as outras abas seguem direto — sempre só no Chrome.',
      },
      {
        title: 'Configuração em poucos passos',
        body:
          'Instale a extensão FollowNet pela Chrome Web Store, entre com o mesmo código de e-mail do iOS, escolha um servidor entre os locais do seu plano e conecte. Se algo falhar, confirme que você está logado e que ainda há tráfego semanal Free.',
      },
      {
        title: 'Free semanal ou Premium',
        body:
          'O Free inclui um limite de tráfego semanal para você avaliar a navegação no computador antes de pagar. O Premium remove o limite conforme a sua assinatura. Nenhum plano transforma a extensão em uma VPN de sistema para o computador.',
      },
    ],
    bullets: [
      'A mesma conta FollowNet do iOS',
      'Proxy do navegador + Kill Switch — não uma VPN para o computador inteiro',
      'Bloqueio de anúncios opcional no estilo EasyList / AdGuard',
      'Tráfego semanal Free para avaliação',
      'Premium opcional para tráfego ilimitado nas condições atuais',
    ],
    cta: 'Instalar a extensão do Chrome',
    faq: [
      { q: 'A extensão do Chrome substitui o app do iPhone?', a: 'Não. A VPN do iOS cobre o celular inteiro; o Chrome cobre o tráfego do navegador no computador.' },
      { q: 'Posso usar o Free no Chrome?', a: 'Sim. O Free inclui tráfego semanal para avaliação; o Premium remove o limite conforme a sua assinatura.' },
      { q: 'A extensão protege Slack, Zoom ou outros apps de desktop?', a: 'Não. Ela cobre só o tráfego do navegador compatível. Para todos os apps, use uma VPN de sistema — no celular, é o app FollowNet para iOS.' },
      { q: 'Existe app de VPN para macOS?', a: 'Sim. A mesma app FollowNet da App Store funciona no Mac como VPN de sistema para todas as apps, com a mesma conta e Premium. A extensão do Chrome continua disponível se você só precisa do navegador.' },
    ],
  },
  'vpn-widgets-ios': {
    h1: 'Widgets de VPN para iOS — o status do FollowNet na Tela de Início',
    lead:
      'Os widgets do FollowNet mostram o status da conexão de relance no iPhone e no iPad, para você saber se o túnel está ativo sem abrir o app toda vez.',
    sections: [
      { title: 'Por que widgets de VPN ajudam', body: 'Wi‑Fi público e conexão automática só funcionam se você perceber quando a VPN não ligou. Os widgets mostram o status ao lado dos seus outros blocos — o status primeiro, não um mini painel de métricas de marketing.' },
      { title: 'Combine widgets com a conexão automática', body: 'Configure a conexão automática como Só Wi‑Fi, Só 4G ou Sempre nos Ajustes e use os widgets para confirmar o túnel depois de entrar em uma rede. A escolha do protocolo continua nos Ajustes ou no Smart Connect.' },
    ],
    bullets: ['Status na Tela de Início sem abrir o app', 'Combina com os hábitos de conexão automática', 'App nativo de iOS na App Store', 'Grátis para testar — Premium opcional'],
    cta: CTA,
    faq: [
      { q: 'Quais versões do iOS suportam os widgets do FollowNet?', a: 'O suporte a widgets segue os requisitos da versão atual na App Store — mantenha o FollowNet e o iOS atualizados.' },
      { q: 'Posso conectar só pelo widget?', a: 'Os widgets priorizam o status e um atalho rápido para o app. Os controles completos ficam no FollowNet e nos avisos de VPN do sistema.' },
      { q: 'Os widgets gastam bateria extra?', a: 'Widgets são blocos de status leves; o consumo de bateria da VPN vem do túnel ativo, não do bloco.' },
    ],
  },
  'how-to-setup-vpn-iphone': {
    h1: 'Como configurar VPN no iPhone: app ou manual',
    lead:
      'Para configurar uma VPN no iPhone, baixe um app, toque em Conectar e permita a configuração. No modo manual, você precisa do servidor e do login.',
    sections: [
      {
        title: 'App ou configuração manual: qual é o seu caso?',
        body:
          'Para ter privacidade no Wi‑Fi público e em viagens, use um app. Ele cria a configuração de VPN sozinho, e você troca de servidor com um toque. A configuração manual serve para uma VPN à qual você já tem acesso: a rede da empresa ou da faculdade, ou um servidor seu. Se ninguém passou um endereço de servidor e um login, não há o que digitar nesses campos. Nesse caso, vá de app.',
        image: 'connect',
        imageCaption: 'Um toque em Conectar liga a VPN.',
      },
      {
        title: 'O que preencher na VPN manual',
        body:
          'Abra Ajustes → Geral → VPN e Gerenciamento de Dispositivo → VPN e adicione uma configuração de VPN. Escolha o tipo que o administrador informou: IKEv2, IPSec ou L2TP. A descrição pode ser qualquer nome. O servidor é um endereço como vpn.example.com. O IKEv2 também pede um ID remoto, muitas vezes igual ao endereço do servidor, além de usuário e senha ou um certificado. O L2TP pede ainda um segredo compartilhado. WireGuard e OpenVPN não aparecem na lista: eles precisam de um app.',
      },
      {
        title: 'Cuidado com “configurações de VPN grátis” da internet',
        body:
          'Alguns sites publicam endereços de servidor e senhas para copiar no iPhone. Melhor não usar. Quem controla o servidor consegue ver a quais sites você se conecta, e você não sabe quem é. O mesmo vale para perfis de configuração de páginas desconhecidas: um perfil pode mudar mais coisas além da VPN. Se a ideia é não pagar, escolha um app da App Store com desenvolvedor identificado.',
      },
      {
        title: 'Por que o iOS pede para adicionar configurações de VPN',
        body:
          'O aviso aparece na primeira conexão com qualquer app de VPN. O iOS alerta que a atividade de rede pode ser filtrada ou monitorada, porque todo o seu tráfego passa pela VPN. Por isso, permita só para um app em que você confia. Tocou em Não Permitir sem querer? Toque em Conectar de novo e o aviso volta.',
      },
      {
        title: 'Como ativar a VPN automaticamente',
        body:
          'No FollowNet, abra Ajustes → Conexão automática e escolha Só Wi‑Fi, só dados móveis ou sempre. Só Wi‑Fi atende a maioria das pessoas e ainda ajuda o plano Free a render: ele tem um limite semanal de tráfego que zera toda segunda-feira. Ligue Ajustes → Kill switch se quiser que a internet fique bloqueada quando a VPN cair sem aviso.',
        image: 'autoconnect',
        imageCaption: 'A Conexão automática define quando a VPN liga.',
      },
      {
        title: 'Configurou, mas a VPN não conecta?',
        body:
          'No app: veja se a internet funciona sem a VPN e conclua a página de login do Wi‑Fi, se houver. Depois deixe Ajustes → Protocolo VPN em Smart e teste outro servidor. Na VPN manual, o motivo costuma ser um erro de digitação no servidor, no ID remoto ou na senha, ou o tipo errado. Confira cada campo com os dados que você recebeu. O iPhone usa uma VPN desse tipo por vez, então desconecte a outra antes.',
        image: 'protocol',
        imageCaption: 'O Smart escolhe um protocolo que funciona na rede atual.',
      },
    ],
    steps: {
      title: 'Como configurar VPN no iPhone pelo app',
      items: [
        'Baixe o FollowNet na App Store.',
        'Abra o app e continue como convidado ou entre com Apple, Google ou um código enviado por e-mail.',
        'Toque em Conectar. O servidor já vem escolhido: o Local ideal usa o de menor ping.',
        'Toque em Permitir quando o iOS pedir para adicionar configurações de VPN e confirme com código, Face ID ou Touch ID.',
        'Confira o ícone VPN na barra de status ou na Central de Controle.',
        'Deixe Ajustes → Conexão automática em Só Wi‑Fi se você usa muito Wi‑Fi público.',
      ],
    },
    table: {
      title: 'VPN no iPhone: app ou configuração manual',
      head: ['Comparação', 'App de VPN', 'Manual nos Ajustes'],
      rows: [
        ['O que você precisa', 'Do app da App Store', 'Endereço do servidor, login e, às vezes, segredo ou certificado'],
        ['Indicado para', 'Wi‑Fi público, viagens, dia a dia', 'Empresa, faculdade, servidor próprio'],
        ['Trocar de servidor', 'Escolher na lista', 'Editar a configuração ou criar outra'],
        ['Protocolos', 'Depende do app; o FollowNet tem IKEv2, WireGuard e outros', 'IKEv2, IPSec, L2TP'],
        ['Se não funcionar', 'Trocar protocolo ou servidor no app', 'Conferir cada campo ou falar com o administrador'],
      ],
    },
    bullets: [
      'O app configura a VPN para você',
      'No modo manual, é preciso ter servidor e login',
      'Não copie configurações de VPN de sites desconhecidos',
      'Permita uma vez; depois é só tocar em Conectar',
      'Plano grátis com limite semanal que zera na segunda',
    ],
    cta: CTA,
    faq: [
      { q: 'Onde ficam as configurações de VPN no iPhone?', a: 'Em Ajustes → Geral → VPN e Gerenciamento de Dispositivo. Lá aparecem os apps de VPN e as configurações feitas à mão.' },
      { q: 'Dá para configurar VPN grátis no iPhone?', a: 'Sim. O FollowNet Free oferece servidores básicos e um limite semanal de tráfego que zera toda segunda-feira. Você pode começar como convidado, sem conta.' },
      { q: 'Dá para configurar VPN no iPhone sem app?', a: 'Sim, se você tiver um endereço de servidor e um login, por exemplo da empresa. O iOS traz o cliente de VPN, mas não um servidor próprio.' },
      { q: 'O que colocar em servidor e ID remoto?', a: 'O que o administrador ou o provedor da VPN informou. O ID remoto muitas vezes é igual ao endereço do servidor, mas nem sempre. Não tente adivinhar.' },
      { q: 'Como ativar e desativar a VPN no iPhone?', a: 'Toque em Conectar ou Desconectar no app, ou use o botão de VPN nos Ajustes do iPhone. Depois de desconectar à mão, a internet funciona normalmente.' },
      { q: 'Como remover uma VPN do iPhone?', a: 'Apague o app. Se a VPN foi criada à mão, abra Ajustes → Geral → VPN e Gerenciamento de Dispositivo → VPN, toque no botão de informações ao lado dela e apague a configuração.' },
      { q: 'É melhor deixar a VPN do iPhone ligada ou desligada?', a: 'Ligada no Wi‑Fi dos outros. Em casa, você decide. Ela não impede phishing, malware nem o rastreamento por contas em que você entrou.' },
    ],
  },
  'vpn-for-gaming-iphone': {
    h1: 'VPN para jogos no iPhone — latência, protocolos e quando dispensar',
    lead:
      'Use o FollowNet no iPhone quando quiser jogar com criptografia em redes não confiáveis — e meça a latência com o Speed Test para saber se o WireGuard ou outro protocolo vale a pena.',
    sections: [
      { title: 'Quando uma VPN para jogos ajuda', body: 'Wi‑Fi público, chips de viagem e sessões sensíveis à privacidade são bons motivos para passar o tráfego do jogo por um túnel. O WireGuard costuma ser a primeira tentativa pelo overhead baixo; o IKEv2 ajuda quando você alterna entre 4G e Wi‑Fi no meio da partida.' },
      { title: 'Quando desligar a VPN', body: 'Se o Speed Test mostrar um grande salto de latência até um servidor distante, jogar com VPN pode ficar pior. Escolha uma saída mais próxima, tente o Smart Connect ou desconecte em redes de casa confiáveis. O FollowNet não inventa uma rota melhor que a sua conexão de base.' },
    ],
    bullets: ['WireGuard primeiro pelo overhead baixo', 'Smart Connect quando as redes filtram VPN', 'Speed Test para checar a latência real', 'O mesmo modelo Free e Premium do uso diário'],
    cta: CTA,
    faq: [
      { q: 'O FollowNet reduz o ping?', a: 'Às vezes uma saída melhor ajuda; muitas vezes a VPN acrescenta overhead. Meça com o Speed Test em vez de supor.' },
      { q: 'O AmneziaWG é bom para jogos?', a: 'Use quando o WireGuard comum estiver bloqueado. A camuflagem pode trocar um pouco de desempenho por alcance.' },
      { q: 'Dá para jogar com o Free?', a: 'Sim, dentro do limite semanal. Para jogar competitivo o dia todo, geralmente é preciso Premium.' },
    ],
  },
};
