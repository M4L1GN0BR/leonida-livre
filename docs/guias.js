'use strict';

// Guias em português adaptados dos registros de Open GTA 6 Map (CC BY 4.0).
// As páginas complementares e as imagens de referência aparecem junto à ficha.
const crabOutpostPhoto = {
  src: 'https://askgtavi.com/api/images/f15efcdb910489112600f8a478d75812',
  alt: 'Quadro de luz na parede externa de madeira do posto de pesquisa de Gullet Marsh, ao lado de uma mangueira verde.',
  credit: 'GamerHour via Ask GTA VI',
  source: 'https://askgtavi.com/discoveries/giant-crab-encounter',
};
const circlesOfHellHouse = [{ label: 'Circles of Hell House', id: 'easter-egg-005', kind: 'other' }];
const hellspawnCampsite = [{ label: 'Acampamento da Hellspawn', id: 'unique-weapon-006', kind: 'weapon' }];
const hydeShore = [{ label: 'Início da caçada', id: 'easter-egg-043', kind: 'other' }];
const hydeHunter = [{ label: 'Área da Island Poacher', id: 'unique-weapon-072', kind: 'weapon' }];
const crabOutpost = [{ label: 'Posto de pesquisa de Gullet Marsh', id: 'easter-egg-036', kind: 'other' }];

window.leonidaEggGuides = {
  'waink-curiosity-008': {
    title: 'Gato Preto de Grayson e o Cemitério de Animais',
    steps: [
      {
        title: 'Loja de iscas',
        text: 'Com Jason, procure o gato preto em frente à Jojo’s Bait Shop, a loja de iscas de Grayson. Aproxime-se até ele miar e sumir.',
        places: [{ label: 'Jojo’s Bait Shop no mapa', title: 'Jojo’s Bait Shop', view: '5/331.6/302.5' }],
        photo: {
          src: 'https://www.gta6tracker.org/img/gtadb/L4457.jpg?v=1795690144',
          alt: 'Fachada da Jojo’s Bait Shop, com a placa grande no telhado e a baía à esquerda.',
          credit: 'GTADB.ORG via GTA6 Tracker',
          source: 'https://www.gta6tracker.org/l/jojos-bait-shop',
        },
      },
      {
        title: 'Segundo avistamento',
        text: 'Procure o segundo avistamento perto da loja de bikes. A frente do Pay ’n’ Spray é outro ponto relatado. Se o gato não aparecer, saia de Grayson, durma no jogo e volte.',
        places: [
          { label: 'Avistamento perto da oficina de motos', id: 'easter-egg-135', kind: 'easteregg' },
          { label: 'Pay ’n’ Spray no mapa', id: 'pay-n-spray-018', kind: 'fence' },
        ],
        photo: {
          src: 'https://gta6wiki.eu/media/loc-ledford-motorcycle-workshop-960.webp',
          alt: 'Entrada da oficina Ledford, com motos estacionadas diante da garagem.',
          credit: 'GTABase via GTA6Wiki',
          source: 'https://gta6wiki.eu/map/vehicle-mod-shop/ledford-motorcycle-workshop/',
        },
      },
      {
        title: 'Escritório do Benson Rentals',
        text: 'Reencontre o gato no Benson Rentals, a nordeste da loja de iscas. Procure a varanda coberta e a placa Stone Hill. Com a porta aberta, entre e escaneie a revista embaixo da mesa com o WAiNK para liberar a tatuagem Zombie Deer do Jason.',
        places: [{ label: 'Benson Rentals no mapa', title: 'Benson Rentals', id: 'waink-curiosity-047', kind: 'waink' }],
        photo: {
          src: 'https://gtaculture.com/media/wiki/gta-6-pet-cemetery-grayson-stone-hill-20261124.jpg',
          alt: 'Entrada do Benson Rentals sob a varanda, com a placa Stone Hill à direita e o gato perto da porta.',
          credit: 'Gator Keys via GTA Culture',
          source: 'https://gtaculture.com/guides/gta-6-pet-cemetery-grayson',
        },
      },
      {
        title: 'Cemitério de animais',
        text: 'Siga o gato pela subida até a mata ao sul de Grayson, perto da SR-73. Escaneie o altar com o WAiNK para registrar Pet Cemetery. Se o jogo oferecer a interação, acenda a última vela para ver a cena do gato.',
        places: [
          { label: 'Pista do gato na trilha', id: 'easter-egg-134', kind: 'easteregg' },
          { label: 'Cemitério no mapa', title: 'Cemitério de animais', id: 'waink-curiosity-008', kind: 'waink' },
        ],
        photo: {
          src: 'https://gtaculture.com/media/wiki/gta-6-pet-cemetery-grayson-ritual-ring-20261124.jpg',
          alt: 'Altar do cemitério de Grayson, com um círculo de velas acesas na clareira.',
          credit: 'Gator Keys via GTA Culture',
          source: 'https://gtaculture.com/guides/gta-6-pet-cemetery-grayson',
        },
      },
    ],
    note: 'Os dois avistamentos na rua podem acontecer em qualquer ordem. O reencontro no Benson Rentals vem depois. Se a porta continuar trancada, tente revisitar os pontos em outro horário.',
    source: { label: 'Guia do The Click', url: 'https://www.theclick.gg/gta-6-ghost-cat-location/' },
  },
  'hidden-package-091': { title: 'Baleia encalhada', steps: [
    'Localize a baleia na praia indicada pelo mapa e se aproxime para disparar a cena.',
    'Depois da explosão, procure os itens espalhados pela areia.',
  ] },
  'hidden-package-093': { title: 'Sala secreta na garagem', note: 'A comunidade localiza a sala dentro da garagem da casa marcada.' },
  'hidden-package-097': { title: 'Casa de Halloween', note: 'Procure a decoração de Halloween na casa marcada. O registro menciona uma pintura de carro desbloqueável, com requisitos ainda sem detalhes.' },
  'hidden-package-105': { title: 'Estúdio no porão', steps: ['Procure o acesso ao porão na lateral da casa marcada.', 'Desça ao porão para ver o cenário.'], skipPhoto: true },
  'hidden-package-107': { title: 'Sapo escondido', steps: ['Use os itens na varanda para reconhecer a casa marcada.', 'Procure o sapo no recipiente de plástico e use a interação que aparecer.'] },
  'hidden-package-123': { title: 'A casa da foto de San Andreas', steps: [
    'Vá à casa marcada em Belville, referência a uma foto escondida em GTA San Andreas: The Definitive Edition.',
    'Entre pela garagem e procure as anotações do morador. Há um meteorito debaixo da cama.',
  ], source: '/pt/segredos-easter-eggs/' },
  'hidden-package-128': { title: 'Caranguejo mutante', steps: [
    'Vá ao posto de pesquisa de Gullet Marsh e procure o tanque grande no laboratório atrás da casa.',
    'Confira a prancheta do tanque. A ficha Enigma do laboratório do caranguejo tem a sequência para abrir o cofre e o galpão.',
  ], photo: crabOutpostPhoto, source: '/pt/caranguejo-gigante/' },
  'hidden-package-129': { title: 'Fonte da Juventude', steps: ['No sul de Capri, procure a fonte sob o coreto perto da loja de armas.', 'Beba da fonte para receber um bônus temporário de saúde, resistência e Focus.'], photo: {
    src: 'https://api.gta6zoom.com/wp-content/uploads/2026/11/gta6zoom-ee-fountain-boosts.webp',
    alt: 'Bebedouro de pedra que fica sob o coreto de Capri, junto à praça com os canteiros de flores.',
    credit: 'IGN via GTA6Zoom',
    source: 'https://www.gta6zoom.com/en/easter-eggs/gta-6-capri-easter-eggs-fountain-of-youth-breaking-bad-house/',
  }, source: '/pt/segredos-easter-eggs/' },
  'easter-egg-001': { title: 'Mensagem na cabana', note: 'Procure a inscrição na parede da cabana. A comunidade associa a mensagem ao Skunk Ape, o Pé-Grande do jogo.' },
  'easter-egg-002': { title: 'Pescadora e a píton', steps: ['No ponto marcado, procure o celular caído perto da pescadora e da cobra.', 'Interaja com o celular para ver o último vídeo.'] },
  'easter-egg-003': { title: 'Apartamento do Dexter', steps: [
    'Vá ao ponto marcado em Washington Island, no nordeste de Vice City.',
    'Procure o prédio à beira d’água e observe o barco junto ao píer. São as referências à série que você consegue ver do lado de fora.',
  ], photo: {
    src: 'https://gtaculture.com/media/wiki/gta-6-dexter-easter-eggs-trinity-sign-20261121.jpg',
    alt: 'Placa Trinity Apartments na parede branca acima da cerca viva na entrada do estacionamento.',
    credit: 'GTA Culture',
    source: 'https://gtaculture.com/guides/gta-6-dexter-easter-eggs',
  }, note: 'Há relatos de ferramentas no terraço. Comece pela orla, que é o ponto de referência mais fácil de reconhecer.', source: '/pt/segredos-easter-eggs/' },
  'easter-egg-004': { title: 'Vídeo do ataque do Pé-Grande', steps: ['Entre na cabana do pântano indicada pelo mapa.', 'Procure o celular no chão e abra o vídeo gravado no local.'] },
  'easter-egg-005': { title: 'Satã e o inferno', steps: [
    { text: 'A partir do capítulo 2, visite a Circles of Hell House, ao norte de Port Gellhorn, entre 0h e 4h no jogo.', places: circlesOfHellHouse },
    { text: 'Na garagem, fale com os metaleiros, escolha Rock On e embarque quando a van aparecer.', places: circlesOfHellHouse },
    { text: 'No acampamento, segure L2 no PS5 ou LT no Xbox olhando para a fogueira para iniciar a sequência.', places: hellspawnCampsite },
    { text: 'Avance até o chefe. Derrube um dos inimigos explosivos invocados por ele para abrir uma janela de ataque. Repita até vencer.', places: hellspawnCampsite },
    { text: 'De volta ao acampamento, pegue a Hellspawn Comshot 12 perto do trono de madeira.', places: hellspawnCampsite },
  ], photo: {
    src: 'https://media.dexerto.com/media/grand%20theft%20auto%20VI%20GTA%206%20satan%20easter%20egg%201%20circles%20of%20hell%20house.jpg?format=auto&quality=75&width=1200',
    alt: 'Casa de esquina Circles of Hell à noite, com a garagem aberta e iluminada de vermelho.',
    credit: 'Dexerto',
    source: 'https://www.dexerto.com/wikis/gta-6/easter-eggs/satan-easter-egg/',
  }, source: '/pt/sata-inferno/' },
  'easter-egg-006': { title: 'Lucia possuída', note: 'O mapa aponta uma fábrica abandonada e menciona um evento paranormal. A condição que inicia a cena ainda está em aberto na fonte.' },
  'easter-egg-007': { title: 'Orca' },
  'easter-egg-008': { title: 'Galpão de bonecas infláveis', note: 'A referência é o cenário dentro do galpão marcado no mapa.' },
  'easter-egg-009': { title: 'Vídeo de SOS no celular' },
  'easter-egg-010': { title: 'Hotel Marbelle assombrado', steps: [
    'Vá ao Marbelle Hotel, ao sul de Crosstown, e use a entrada dos fundos.',
    'Suba pelo hotel até uma porta se abrir sozinha. Explore o corredor para ver a sequência.',
    'Quando liberar o acesso ao terraço, procure o bilhete Old Note e volte ao cofre no andar de baixo. A senha indicada é 955214.',
  ], source: '/pt/segredos-easter-eggs/' },
  'easter-egg-011': { title: 'Torre de vigia de Moreau', steps: ['Vá à torre de vigia indicada no mapa durante a noite no jogo.', 'Procure o rádio da torre e escute o áudio.'] },
  'easter-egg-012': { title: 'Galeria da mina', steps: ['Entre na galeria marcada no mapa.', 'Procure a escada quebrada. A cena fica junto dela.'] },
  'easter-egg-013': { title: 'QR code que abre uma página', note: 'A comunidade encontrou no local um QR code que aponta para uma página externa.' },
  'easter-egg-014': { title: 'Van Bugstar', note: 'Procure a van de Los Santos junto à tenda de dedetização.' },
  'easter-egg-015': { title: 'Base submarina 2', steps: ['Mergulhe no ponto marcado e entre na base.', 'Leia o computador. Ele dá pistas sobre outras bases sinalizadas por boias amarelas.'] },
  'easter-egg-016': { title: 'Garagem do Dexter', note: 'Procure, na garagem marcada, a montagem com plástico e ferramentas que remete à série Dexter.' },
  'easter-egg-017': { title: 'Semissubmersível abandonado', note: 'A escotilha da embarcação é o ponto a observar.' },
  'easter-egg-018': { title: 'Garagem dos flamingos', steps: ['Use a interação de entrada da garagem marcada.', 'Olhe para o teto da sala para ver os flamingos pendurados.'] },
  'easter-egg-019': { title: 'Encontro alienígena', steps: [
    'Entre no prédio abandonado marcado e localize a porta que pede um código.',
    'A fonte relata variações dos dígitos 1, 2, 3 e 4, como 1243 e 4312. A combinação pode variar.',
    'Uma vez dentro, resolva o painel de luzes até todas ficarem azuis.',
  ], note: 'Alguns jogadores relatam que a sequência funciona após o evento de abdução e o sonho.' },
  'easter-egg-020': { title: 'Outro jacaré de chapéu', note: 'A comunidade aponta o galpão trancado como o local do jacaré. A forma de abrir o galpão ainda está em aberto na fonte.' },
  'easter-egg-021': { title: 'Base submarina 5', steps: ['Encontre a boia amarela no ponto marcado.', 'Mergulhe diretamente abaixo dela. Essa base é apontada como o início da busca pelos meteoritos em cofres.'] },
  'easter-egg-022': { title: 'Base submarina 1', steps: ['Ache a boia amarela e mergulhe até a instalação.', 'Procure o cofre dentro da base e use 80085 para pegar o meteorito.'] },
  'easter-egg-023': { title: 'Base submarina 4', steps: ['Navegue até a boia amarela no marcador.', 'Mergulhe abaixo da boia para achar a instalação.'] },
  'easter-egg-024': { title: 'Base submarina 3', steps: ['Navegue até a boia amarela no marcador.', 'Mergulhe abaixo da boia para achar a instalação.'] },
  'easter-egg-025': { title: 'Casa de Brian e Lori', note: 'A casa em Key Lento é apontada como uma possível referência ao final de Hey Arnold!.' },
  'easter-egg-026': { title: 'Domestobot', steps: [
    'Procure, sob a rodovia em Salton, a porta do galpão perto da Ammu-Nation.',
    'Entre e localize o robô. Faça o gesto de provocação diante dele para abrir o compartimento no peito e pegar o relógio.',
  ], source: '/pt/segredos-easter-eggs/' },
  'easter-egg-027': { title: 'Ritual do culto dos pássaros', steps: ['Veja o que está escrito na parede à esquerda da entrada.', 'Entre e examine o desenho de pássaro no centro do cômodo.'] },
  'easter-egg-028': { title: 'Pista do culto dos pássaros', steps: ['Entre no cômodo marcado e procure a mensagem sobre os pássaros na parede.', 'Olhe também o prédio em frente, onde fica a cena do ritual.'] },
  'easter-egg-029': { title: 'Depois da festa', note: 'O ponto registra o cenário de uma festa de adolescentes, com um cachorro no local.' },
  'easter-egg-030': { title: 'Barco do Michael de GTA V', note: 'O barco no marcador lembra o que Michael perde na missão Father/Son de GTA V.' },
  'easter-egg-031': { title: 'Cool Dog e a ilha dos cachorros', steps: ['Nade para longe da costa e fique em alto-mar no jogo.', 'Espere o cachorro de jet ski aparecer. O encontro leva você à ilha.'], source: '/pt/segredos-easter-eggs/' },
  'easter-egg-032': { title: 'Casa dos gatos', steps: ['Entre na casa marcada e procure os gatos dentro dela.', 'Use a opção de estudar os animais se estiver completando sua coleção.'] },
  'easter-egg-033': { title: 'Avistamento de nave', steps: ['À noite, suba ao telhado da Spaceship House.', 'Sente-se na cadeira e espere alguns segundos para ver a nave.'] },
  'easter-egg-034': { title: 'Cachorro rosa', note: 'Procure o cachorro com manchas de leopardo perto da casinha em formato de mansão.' },
  'easter-egg-035': { title: 'Referência a Jogos Mortais', note: 'O relato descreve um ataque seguido por uma cena automática. O gatilho específico deste marcador ainda está em aberto na fonte.' },
  'easter-egg-036': { title: 'Enigma do laboratório do caranguejo', steps: [
    { text: 'Chegue de barco à estação de pesquisa de Gullet Marsh, em Pelican Valley. Ligue a energia no quadro do lado de fora da casa.', places: crabOutpost },
    { text: 'No computador da sala principal, use CLEAVES e leia os arquivos. Ao sair da tela, siga o comando que aparecer para escapar do caranguejo.', places: crabOutpost },
    { text: 'Confira a prancheta ao lado do tanque. O número do espécime é 0036. Dobre esse valor e use 0072 no cofre da casa.', places: crabOutpost },
    { text: 'Siga pela passarela até o galpão de barcos e digite 0212 no teclado.', places: [{ label: 'Galpão da Crabshack VF5', id: 'weapon-spawn-024', kind: 'weapon' }] },
    { text: 'Dentro do galpão, procure a Crabshack VF5 e a bolsa ao lado do corpo.', places: [{ label: 'Ponto da Crabshack VF5', id: 'weapon-spawn-024', kind: 'weapon' }] },
  ], photo: crabOutpostPhoto, source: '/pt/caranguejo-gigante/' },
  'easter-egg-037': { title: 'Panfleto #NoFlushers', steps: ['Entre no banheiro da Ajax Gym.', 'Use o WAiNK para escanear o QR code no panfleto e iniciar a sequência.'] },
  'easter-egg-038': { title: 'Bebida roxa misteriosa', steps: ['Suba pelo elevador até os depósitos do ponto marcado.', 'Procure a bebida em um dos depósitos e interaja com ela para iniciar a cena.'] },
  'easter-egg-039': { title: 'Referência a Scarface', note: 'A comunidade encontrou uma cena com três homens levando um carro e uma cadeira de hotel. O gatilho para começar a cena ainda está em aberto na fonte.' },
  'easter-egg-040': { title: 'Set de filmagem na piscina', note: 'Observe a piscina marcada e os equipamentos de filmagem ao redor.' },
  'easter-egg-041': { title: 'Urso preso', steps: ['Encontre a porta lateral do prédio marcado.', 'Corra contra a porta para abrir o recinto onde o urso está preso.'] },
  'easter-egg-042': { title: 'Fantasma da estrada (La Llorona)', steps: [
    'No jogo, passe sozinho de carro na estrada marcada perto de Grayson entre 1h e 4h, por volta das 3h.',
    'Dirija devagar até a neblina tomar a estrada. Se a cena disparar, observe a mulher no capô.',
    'Saia do carro e interaja quando aparecer a opção. Volte ao veículo para ver o fim do encontro.',
  ], source: '/pt/segredos-easter-eggs/' },
  'easter-egg-043': { title: 'Caçada de Hyde Island', steps: [
    { text: 'Vá de barco a Hyde Island, no extremo norte de Lummox County, e caminhe pela ilha sozinho para iniciar a cena.', places: hydeShore },
    { text: 'Ao sair do contêiner, vá até a primeira luz para pegar a pistola. Siga as outras luzes para achar equipamento.', places: hydeShore },
    { text: 'Fique na ilha até vencer a caçada. Derrote o cachorro no jogo para que ele pare de rastrear você e use a cobertura para enfrentar o caçador.', places: hydeHunter },
    { text: 'Recolha a Island Poacher FF-50 do caçador. Siga até o galpão de barcos e interaja com a bolsa no barco para recuperar seu equipamento.', places: hydeHunter },
  ], photo: {
    src: 'https://gta6zero.com/api/capas/cmx0lqfr70177dnwn1697la9s',
    alt: 'Trecho da margem de Hyde Island, com chão pedregoso e árvores adiante.',
    credit: '@fatjasonbr via GTA6Zero',
    source: 'https://gta6zero.com/en/map/hyde-island-o-sequestro',
  }, source: '/pt/cacada-hyde-island/' },
  'easter-egg-044': { title: 'Bonés do Mario e do Luigi', steps: [
    'Vá às ruínas da fábrica de papel ao sul de Moreau, junto à roda-d’água.',
    'Use o bong que fica junto à roda no jogo e procure o bloco flutuando acima das ruínas.',
    'Suba pelas paredes quebradas, acerte o bloco por baixo e recolha os dois bonés que caírem.',
  ], source: '/pt/bones-mario-luigi/' },
  'easter-egg-045': { title: 'Breaking Bad e a casa dedetizada', note: 'Veja a lona de dedetização na casa marcada em Azalea St, no leste de Capri. É a referência à fachada usada na série.', source: '/pt/segredos-easter-eggs/' },
  'easter-egg-046': { title: 'Porão do Dante (glitch)', steps: [
    'Estacione bem perto e em paralelo à porta da frente da casa marcada.',
    'Suba no carro, caia no vão entre o veículo e a porta, agache e abra o celular do jogo.',
    'Se o personagem atravessar a entrada, use o elevador para descer ao porão.',
  ], note: 'É um glitch relatado pela comunidade e pode depender da versão do jogo.' },
  'easter-egg-047': { title: 'Panfleto do Pé-Grande (Skunk Ape)', steps: [
    'Encontre um panfleto do Skunk Ape. Um dos locais é o bar Skeeter’s, em Hamlet.',
    'Leia o panfleto para adicionar Kirk aos contatos e ligue para ele.',
    'Vá de noite ao marcador da missão nos pântanos de Mariana County e siga Kirk para começar a busca.',
  ], photo: {
    src: 'https://gtabites.b-cdn.net/news/gta6-bigfoot-kirk-flyer.jpg',
    alt: 'Panfleto manuscrito do Kirk sobre o Skunk Ape preso à parede.',
    credit: 'GTA Bites',
    source: 'https://www.gtabites.com/missions/gta-6-bigfoot-skunk-ape-location',
  }, source: '/pt/pe-grande-bigfoot/' },
  'easter-egg-048': { title: 'QR code #NoFlushers' },
  'easter-egg-049': { title: 'Coração na árvore Old Goliath', steps: ['Equipe uma faca. A Ammu-Nation próxima é uma opção para conseguir uma no jogo.', 'Examine a árvore marcada e escolha a interação para gravar J+L no tronco.'] },
  'easter-egg-050': { title: 'O perseguidor imortal', steps: ['Suba a torre de rádio da Badger R&D em Key Lento.', 'Observe os personagens na rua pela mira do equipamento disponível no topo. A cena pode começar quando um deles reage e passa a perseguir você.'], note: 'A forma de disparar o encontro varia entre os relatos.', source: '/pt/homem-imortal/' },
  'easter-egg-051': { title: 'Esqueleto gigante submerso', steps: ['Navegue até o marcador no mar.', 'Mergulhe até o fundo e procure o esqueleto.'] },
  'easter-egg-052': { title: 'Galpão de brinquedos adultos', note: 'A referência é o interior do pequeno galpão no local marcado.' },
  'easter-egg-053': { title: 'Navio cargueiro afundado', steps: ['Mergulhe no marcador e localize o cargueiro no fundo.', 'Procure um fragmento de meteorito no interior do navio.'] },
  'easter-egg-054': { title: 'Alavanca e botão da torre', steps: ['No ponto marcado, puxe a alavanca e pressione o botão.', 'Suba ao topo da torre para assistir à animação na TV.'] },
  'easter-egg-055': { title: 'Referência a Grove Street', note: 'Observe a rua marcada e compare o cenário com Grove Street de GTA San Andreas.' },
  'easter-egg-056': { title: 'Casa do personagem que suspeita da simulação', steps: ['Vá à casa marcada e procure a garagem.', 'Leia os bilhetes manuscritos e repare nas referências ao número 6.'] },
  'easter-egg-057': { title: 'Possível referência a Tommy Vercetti', note: 'No vinhedo, observe o senhor que bebe vinho e escute a conversa sobre o passado dele. A identidade é uma hipótese da comunidade.' },
  'easter-egg-058': { title: 'Submarino afundado', steps: ['Mergulhe até o submarino no fundo do mar.', 'Procure o fragmento de meteorito embaixo do casco.'] },
};
