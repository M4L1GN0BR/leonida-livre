'use strict';

// Descrições em português e indicações de jogo para os pontos do mapa público da GTABase.
function pontoDeInteresse(title, summary, ...steps) {
  return { title, summary, ...(steps.length ? { steps } : {}) };
}

function cartazDoNoFlushers(title, ponto) {
  return pontoDeInteresse(title,
    'Um cartaz do No Flushers pode iniciar a missão opcional The Final Flush pelo celular do jogo.',
    `${ponto} Procure o cartaz e escaneie o QR code com o WAiNK.`,
    'Se chegar a mensagem da Automated Machine, responda TRUTH e siga a indicação para o Frank’s Waffles em Tequesta. O encontro pode pedir o código 00-00-02.');
}

Object.assign(window.leonidaEggGuides, {
  'easter-egg-164': {
    title: 'Esvaziar o reservatório de Kalaga',
    summary: 'A sala de controle da barragem Dawson permite baixar o nível da água. Com o lago baixo, dá para alcançar o carro afundado e a pistola Patriarch DRX a pé.',
    steps: [
      { title: 'Entre pelo telhado', text: 'Vá à pequena construção de controle junto à barragem. Contorne o prédio, suba pelo equipamento amarelo e entre pela escotilha do telhado.', places: [{ label: 'Sala de controle da barragem', id: 'easter-egg-164' }] },
      { title: 'Baixe o nível', text: 'Selecione Low no painel e puxe a alavanca. A corrente abaixo da barragem ganha força. Volte depois de alguns dias no jogo. O esvaziamento pode levar cerca de uma semana.' },
      { title: 'Encontre a Patriarch DRX', text: 'Procure o carro afundado pelo lado sudoeste do reservatório, perto das malas na margem. Se ainda houver água, você pode mergulhar até o carro.', places: [{ label: 'Carro afundado e pistola', id: 'unique-weapon-008' }] },
    ],
    source: { url: 'https://www.youtube.com/watch?v=-ZuthVSla-Y', label: 'Ver a barragem no vídeo do UR Gaming' },
  },
  'easter-egg-casa-rosa': {
    title: 'Casa rosa de Vinewood Beach',
    summary: 'A garagem da mansão rosa tem o Albany Cotton Candy Devanity e uma carta colecionável. A decoração lembra a casa da Barbie.',
    steps: [
      { title: 'Procure a mansão rosa', text: 'Vá ao extremo de Vinewood Beach voltado para Flamingo Island. A casa fica no pequeno pátio cor-de-rosa.', places: [{ label: 'Mansão rosa no mapa', id: 'easter-egg-casa-rosa' }] },
      { title: 'Confira a garagem', text: 'Entre na garagem e escaneie o Devanity com o WAiNK. Pegue a carta que fica atrás do carro.', places: [{ label: 'Ponto do Cotton Candy Devanity', id: 'standout-vehicle-198' }] },
    ],
    source: { url: 'https://www.youtube.com/watch?v=WdM2yHq6sj4', label: 'Ver a garagem no vídeo de GriMzvX' },
  },
  'easter-egg-113': pontoDeInteresse('Ossos do Leviatã', 'Um esqueleto gigante pode ser visto no fundo do mar.', 'Pegue um barco e navegue até o pino.', 'Equipe o equipamento de mergulho e desça até localizar a ossada.'),
  'easter-egg-121': pontoDeInteresse('Pizza no telhado de Breaking Bad', 'Uma pizza deixada sobre o telhado faz referência à série.', 'Vá à casa do marcador em Ambrosia.', 'Da rua, procure um ângulo de onde dê para ver a pizza em cima da casa.'),
  'easter-egg-131': pontoDeInteresse('Carro de Jurassic Park', 'A pintura amarela e verde lembra os carros de passeio do filme.', 'Vá ao pino e procure o utilitário com a pintura verde e amarela.'),
  'easter-egg-133': pontoDeInteresse('Miado perto do cemitério', 'Um miado forte indica que você está perto do percurso do gato preto de Grayson.', 'Passe pelo pino a pé e escute. Abra o roteiro Gato Preto de Grayson para seguir os encontros na ordem.'),
  'easter-egg-134': pontoDeInteresse('O gato preto na trilha do cemitério', 'O gato pode surgir neste trecho e guiar Jason para a clareira.', 'Aproxime-se e acompanhe o gato a pé até ele desaparecer. Vá ao altar indicado no roteiro do cemitério.'),
  'easter-egg-135': pontoDeInteresse('Avistamento do gato preto perto da oficina', 'Um dos relatos registra o gato preto na rua perto da oficina de motos de Grayson.', 'Caminhe pela rua marcada e acompanhe o gato na direção da oficina. Se ele sumir, retome o roteiro principal no próximo avistamento.'),
  'easter-egg-140': {
    title: 'Cartaz do Kirk e a caçada ao Skunk Ape',
    summary: 'O cartaz tem o número de Kirk e abre caminho para a investigação do Skunk Ape.',
    steps: [
      { title: 'Ache o cartaz', text: 'Procure o cartaz no ponto indicado. Leia o número no jogo.', places: [{ label: 'Local do cartaz', id: 'easter-egg-140' }] },
      { title: 'Ligue para Kirk', text: 'Use o telefone do jogo. Depois siga a indicação da missão para encontrar Kirk em Skeeter’s, em Hamlet.' },
    ],
  },
  'random-event-805': {
    title: 'Bandeira e fogos no Mount Kalaga',
    summary: 'A bandeira dos Estados Unidos libera uma queima de fogos quando é plantada no cume.',
    steps: [
      { title: 'Com a bandeira no inventário', text: 'Leve a bandeira até o pino no topo do Mount Kalaga. À noite os fogos ficam mais fáceis de ver.', places: [{ label: 'Cume no mapa', id: 'random-event-805' }] },
      { title: 'Plante no cume', text: 'Interaja com o ponto no topo e aguarde a queima de fogos.' },
    ],
  },
});

Object.assign(window.leonidaEggGuides, {
  'easter-egg-104': pontoDeInteresse('Laboratório submerso de Watson Bay', 'Uma instalação debaixo d’água tem um computador e um cofre reforçado.', 'Navegue até o ponto e mergulhe.', 'Ao encontrar a base, procure o computador e o cofre reforçado.'),
  'easter-egg-069': pontoDeInteresse('Festa de aniversário da pizza', 'Um esconderijo montado para uma festa tem pizza e um kit médico.', 'Vá ao pino em Watson Bay e procure a área da festa. O kit está lá dentro.'),
  'easter-egg-079': pontoDeInteresse('Grafite do Leviatã', 'Uma pichação levanta a possibilidade de existir um Leviatã em Leonida.', 'Chegue ao pino de Watson Bay e examine o grafite no local.'),
  'waink-curiosity-038': cartazDoNoFlushers('QR code do No Flushers perto de Key Lento', 'Vá ao ponto na região de Key Lento.'),
  'hidden-package-072': pontoDeInteresse('Pista atrás da casa da Mandy', 'Um barril de plástico ao lado de terra remexida sugere uma cena de crime.', 'Em Key Lento, contorne a casa da Mandy pelos fundos e procure o barril junto à terra.'),
  'waink-curiosity-039': pontoDeInteresse('Dolores, a cobra', 'A cobra Dolores aparece junto aos ovos perto da casa.', 'Depois do capítulo 1, vá a Key Lento e olhe embaixo da escada indicada pelo pino.'),
  'easter-egg-083': pontoDeInteresse('Portal de Vice City — ponto roxo de Key Lento', 'O botão roxo neste ponto faz parte do enigma das subestações.', 'Use o pino para achar a estação de Key Lento e acerte a sequência da ficha Portal para Vice City de 2002. Neste ponto, a marca roxa identifica o botão.'),
  'waink-curiosity-070': pontoDeInteresse('Labrador rabiscado', 'Um Labrador com desenhos no pelo perambula perto da casa de Key Lento.', 'Caminhe ao redor da casa do pino e observe o cachorro. A fonte descreve o encontro como uma referência visual.'),
  'easter-egg-081': pontoDeInteresse('Portal de Vice City — início na torre', 'A torre de Key Lento é o ponto de partida do enigma que liga as subestações.', 'Entre na torre. Puxe a alavanca de energia atrás da porta e acione o botão da TV próximo ao local da carta.', 'Anote a pista que aparecer e abra a ficha Portal para Vice City de 2002 para continuar.'),
  'easter-egg-078': pontoDeInteresse('Casa com pistas de um crime', 'O interior tem manchas e marcações de uma investigação.', 'No ponto de Key Lento, procure a casa e observe as marcações no interior.'),
  'easter-egg-072': pontoDeInteresse('Cool Dog — encontro no mar', 'Um cachorro pilotando um jet ski pode recolher o personagem em alto-mar.', 'Parta da costa oeste indicada no mapa e nade mar adentro.', 'Espere o latido e use a concentração quando o cachorro se aproximar.'),
  'hidden-package-018': pontoDeInteresse('Caranguejo gigante — códigos e galpão', 'O posto de Gullet Marsh tem um laboratório, um cofre e uma recompensa no galpão de barcos.', 'Ligue o disjuntor do lado de fora. Use CLEAVES no computador e examine os arquivos.', 'Use 0072 no cofre da casa. No galpão ao fim da passarela, digite 0212 e procure o equipamento.'),
  'easter-egg-063': pontoDeInteresse('Cena dos jacarés em Watson Bay', 'A comunidade marcou uma cena no pântano com um corpo suspenso e dois jacarés.', 'Vá ao marcador em Watson Bay e observe a cena pela margem.'),
  'waink-curiosity-043': cartazDoNoFlushers('QR code Truth Seeker de Watson Bay', 'Entre no edifício indicado pelo pino e procure o código pendurado.'),
  'waink-curiosity-071': cartazDoNoFlushers('Cartaz No Flushers de Hamlet', 'Procure o cartaz no ponto de Hamlet.'),
  'easter-egg-067': pontoDeInteresse('Prótese com sapato de borracha', 'Uma prótese de pé com um sapato de borracha aparece como detalhe de cenário.', 'Localize o ponto de Hamlet e procure a prótese no cenário.'),
  'easter-egg-085': pontoDeInteresse('Portal de Vice City — entrada final', 'O portal no Reator 2 leva à Vice City de 2002 quando o enigma das subestações é concluído.', 'Complete o circuito descrito na ficha Portal para Vice City de 2002.', 'Procure o Reator 2 da usina LPL Turtle Head a leste de Hamlet, entre 19h e 6h no jogo. Atravesse quando o portal estiver aberto.'),
  'hidden-package-022': cartazDoNoFlushers('Cartaz Stop! Don’t Flush de Hamlet', 'No marcador de Hamlet, procure o cartaz de aviso do No Flushers.'),
  'easter-egg-061': pontoDeInteresse('Jacarés tranquilos na margem', 'Vários jacarés ficam parados no trecho de rio marcado. A comunidade os descreve como dóceis nesse encontro.', 'Aproxime-se pela margem em Watson Bay e observe os animais na água.'),
  'easter-egg-102': pontoDeInteresse('Carro com porta-malas de bananas', 'O carro do ladrão de bananas tem a carga escondida no porta-malas.', 'Localize o veículo no pino de Watson Bay e verifique o porta-malas.'),
  'easter-egg-086': pontoDeInteresse('Sinal #SendBeer na praia', 'Latas e garrafas formam uma mensagem na areia da ilhota do SOS.', 'Chegue de barco à ilhota e olhe a faixa de areia. O celular do SOS é outro ponto do mesmo local.'),
  'easter-egg-105': pontoDeInteresse('Barco do cartel em Capri', 'A comunidade marcou uma embarcação com dinheiro e contrabando a bordo.', 'Vá por água até o pino e procure a embarcação marcada.'),
  'easter-egg-100': pontoDeInteresse('Banheiro com bola de discoteca', 'Um banheiro improvisado guarda vestígios de festa, com bebidas e uma bola espelhada.', 'No ponto de Capri, procure a pequena montagem de festa indicada pela imagem.'),
  'waink-curiosity-072': cartazDoNoFlushers('Cartaz No Flushers no banheiro de Capri', 'Procure o papel na área do banheiro masculino de Capri.'),
  'easter-egg-060': pontoDeInteresse('Celular do acampamento de Capri', 'Um celular abandonado registra o ataque a uma pessoa no acampamento.', 'Encontre o acampamento no pino e procure o celular para ver o vídeo.'),
  'hidden-package-076': pontoDeInteresse('Ninho com ovo no alto do mastro', 'Um ninho escondido no topo da torre rende uma cena e um ovo arremessável.', 'Suba a torre inteira usando as escadas.', 'Ao chegar ao topo, examine o ninho e use o comando do jogo para pegar o ovo.'),
  'easter-egg-082': pontoDeInteresse('Portal de Vice City — ponto roxo no centro', 'A estação elétrica de Downtown tem um botão do enigma do portal.', 'No ponto de Downtown, encontre o controle marcado em roxo.', 'Consulte o roteiro do portal para confirmar a ordem antes de acionar o controle.'),
  'easter-egg-097': cartazDoNoFlushers('QR code do vestiário da Zenith Gym', 'Entre no banheiro do vestiário da Zenith Gym, em Vice City.'),
  'waink-curiosity-042': pontoDeInteresse('Revista Pout no terraço', 'Escanear a revista Pout libera uma opção de maquiagem para Lucia.', 'Em Vice Beach, suba à área de descanso da varanda no alto do prédio e procure a revista.', 'Aponte o WAiNK para a revista até concluir a leitura.'),
  'easter-egg-080': pontoDeInteresse('Figura submersa junto ao Kraken', 'Uma figura foi registrada perto da escultura do Kraken no fundo do mar.', 'Use um barco para chegar ao pino perto de Gloriana Key e mergulhe até a escultura.'),
  'waink-curiosity-059': pontoDeInteresse('Manhole Tags e o QG dos No Flushers', 'A coleção de símbolos de privada em Vice Beach leva ao QG e a pistas sobre o Truffade Thrax de Andrew Node.', 'Escaneie com o WAiNK dez marcas de privada na região de Vice Beach.', 'No QG, procure a anotação junto ao teclado e verifique o verso. Use 8554013 se corresponder à pista.', 'Leia o endereço no computador. A investigação segue para Starfish Island.'),
  'easter-egg-065': pontoDeInteresse('Piano com temas dos GTAs antigos', 'Um piano de garagem alterna trechos de temas de GTA Vice City e GTA IV.', 'Encontre a garagem do pino em Vice City, entre e interaja com o piano.'),
  'easter-egg-094': pontoDeInteresse('Esconderijo na mansão de Vice Beach', 'A comunidade marcou a mansão por um espaço usado como esconderijo e pela decoração temática.', 'Vá à mansão de Vice Beach mostrada no mapa. A fonte descreve o cenário, com detalhes de acesso ainda escassos.'),
  'easter-egg-089': cartazDoNoFlushers('QR code no chuveiro de Vice City', 'Entre no prédio marcado e vá ao chuveiro do lado esquerdo.'),
  'easter-egg-084': pontoDeInteresse('Teclado com músicas de GTA Vice City e GTA IV', 'As faixas de demonstração do teclado fazem referência às aberturas de dois jogos anteriores.', 'Procure o teclado no pino de Emerald Springs e alterne as faixas de demonstração.'),
  'waink-curiosity-044': cartazDoNoFlushers('QR code no banheiro feminino de Capri', 'Entre no banheiro feminino no ponto de Capri.'),
  'easter-egg-087': pontoDeInteresse('Carro dos Caça-Fantasmas em Capri', 'O Declasse Ghost Exposed Parkland faz referência ao Ecto-1 e fica junto à casa de Halloween.', 'Procure o carro na entrada da casa decorada em Capri.', 'A partir do capítulo 2, depois de liberar a oficina de Moses, tente entrar no carro e dirigir para registrar a pintura.'),
  'easter-egg-109': pontoDeInteresse('Casa com manchas em Capri', 'Uma casa com manchas no cenário aparece no catálogo comunitário. A fonte ainda tem poucos detalhes sobre a referência.', 'Use o pino em Capri para localizar o imóvel e comparar a fachada com a foto.'),
  'easter-egg-108': pontoDeInteresse('Vila que lembra Braithwaite Manor', 'Uma vila em Capri é apontada por jogadores como referência à propriedade dos Braithwaite de Red Dead Redemption 2.', 'Vá à propriedade do pino e observe o conjunto de construções.'),
  'easter-egg-106': pontoDeInteresse('Cachorro que busca a bola', 'Um cachorro no ponto de Port Gellhorn brinca de buscar a minibola.', 'Procure o cachorro perto do carro no marcador. Jogue a minibola e espere que ele traga de volta.'),
  'easter-egg-091': pontoDeInteresse('Anão de jardim do Tommy Vercetti', 'Um anão usa uma estampa inspirada na camisa de Tommy, diante de três patos de borracha.', 'Em Port Gellhorn, olhe para a unidade de ar-condicionado no telhado do prédio marcado.'),
  'waink-curiosity-041': cartazDoNoFlushers('Cartaz Stop! Don’t Flush de Emerald Springs', 'Procure o cartaz dentro do banheiro masculino.'),
  'easter-egg-090': cartazDoNoFlushers('QR code no banheiro feminino de Emerald Springs', 'Entre no banheiro feminino indicado no mapa.'),
  'easter-egg-107': pontoDeInteresse('Kyle, o Hulk Vermelho', 'O fazendeiro Kyle passa por uma transformação após um experimento com produtos químicos.', 'Leia a mensagem de Kyle no jogo e vá à fazenda McKittrick, em Frogswater.', 'Procure Kyle e acompanhe os objetivos. As escolhas da missão podem mudar o desfecho.'),
  'waink-curiosity-040': cartazDoNoFlushers('QR code do Thirsty Wolf', 'Em Ambrosia, procure o cartaz no banheiro do Thirsty Wolf.'),
  'easter-egg-093': {
    title: 'Voz no capim alto',
    summary: 'À noite, uma voz de criança chama no canavial ao norte de Belville. A referência remete a In the Tall Grass.',
    steps: [
      { title: 'Chegue à noite', text: 'Vá até a borda do canavial ao norte de Belville. Tente entre 23h e 4h no horário do jogo.', places: [{ label: 'Área do canavial', id: 'easter-egg-093' }] },
      { title: 'Escute no campo', text: 'Saia do carro e caminhe em direção à voz. Use a lanterna para se orientar. A voz muda de direção durante o encontro.' },
    ],
    source: { url: 'https://gta6map.city/secrets/in-the-tall-grass-voice-cane-fields-north-of-belville/', label: 'Ver registros do encontro' },
  },
  'easter-egg-088': pontoDeInteresse('Casa de manequins', 'O local tem manequins no interior e dois cavalos de exposição fora da casa.', 'Em Belville, procure a casa do ponto e use os cavalos como referência para reconhecer a entrada.'),
  'easter-egg-059': cartazDoNoFlushers('Cartaz do banheiro masculino de Waning Sands', 'No ponto de Waning Sands, visite o banheiro masculino.'),
  'waink-curiosity-045': cartazDoNoFlushers('Cartaz Stop! Don’t Flush de Port Gellhorn', 'Procure o cartaz no local marcado em Port Gellhorn.'),
  'waink-curiosity-048': cartazDoNoFlushers('Cartaz No Flushers no mural da igreja', 'No ponto de Port Gellhorn, procure o mural do lado de fora da igreja.'),
  'easter-egg-076': pontoDeInteresse('Hovercraft encalhado', 'Um hovercraft foi encontrado na ponta de uma ilha perto de uma loja e de um acampamento.', 'Vá à ponta da ilha marcada em Port Gellhorn e procure o hovercraft perto da margem.'),
  'easter-egg-099': pontoDeInteresse('Globo do Monumento dos Quatro Cavalos', 'O monumento guarda um globo que, segundo o relato, reage a uma tempestade com raios.', 'Volte ao monumento durante uma tempestade com raios e observe o globo pelo visor do local.', 'O relato também descreve uma aproximação aérea. Confira a fonte antes de tentar reproduzir essa parte.'),
  'waink-curiosity-047': pontoDeInteresse('Revista da tatuagem Zombie Deer', 'A revista debaixo da mesa do Benson Rentals libera a tatuagem Zombie Deer para Jason.', 'Faça os avistamentos descritos na ficha Gato Preto de Grayson.', 'Após a porta do escritório abrir, escaneie a revista sob a mesa com o WAiNK.'),
  'easter-egg-070': pontoDeInteresse('Sala do Benson Rentals', 'O escritório revela símbolos nas paredes e faz parte do percurso do gato fantasma de Grayson.', 'Após os avistamentos do Gato Preto de Grayson, procure a varanda da Stone Hill e entre pelo acesso do Benson Rentals quando abrir.'),
  'easter-egg-066': pontoDeInteresse('Casa que pega fogo', 'A comunidade relata que a casa pode pegar fogo e aparece sendo reconstruída em visitas posteriores.', 'Visite o pino em Port Gellhorn em momentos diferentes para observar o estado da casa.'),
  'easter-egg-101': pontoDeInteresse('Avistamento do gato perto da igreja', 'O mapa comunitário registra um gato que se aproxima perto de uma igreja e desaparece. O ponto faz parte dos relatos de aparições do gato fantasma.', 'Caminhe pela área da igreja marcada e escute o miado. Use a ficha do Gato Preto de Grayson para o percurso da revista e do cemitério.'),
  'easter-egg-096': pontoDeInteresse('Ilha secreta dos cachorros', 'O cachorro do jet ski leva Jason a uma praia com outros cães e itens junto ao abrigo.', 'Nade no golfo à noite e espere o Cool Dog se aproximar.', 'Quando chegar à praia, procure o abrigo iluminado para interagir com os cães e vasculhar os itens.'),
  'easter-egg-062': pontoDeInteresse('Celular debaixo da ponte', 'Uma gravação ficou no celular encontrado perto de um homem debaixo da ponte.', 'Desça até a parte inferior da ponte marcada em Ambrosia e procure o celular ao lado da pessoa.'),
  'easter-egg-103': pontoDeInteresse('Telefone na torre de caça', 'Um relato associa uma chamada de telefone à torre de caça marcada em Ambrosia.', 'Suba à torre do ponto indicado e procure o telefone. A condição para a chamada ainda tem poucos detalhes.'),
  'easter-egg-110': pontoDeInteresse('Vídeo da abdução do ciclista', 'Um celular deixado perto de uma bicicleta contém uma gravação de abdução.', 'No ponto de Ambrosia, procure uma bicicleta na grama e examine o celular próximo.'),
  'waink-curiosity-069': cartazDoNoFlushers('QR code no bloco de banheiros de Ambrosia', 'Procure junto à entrada esquerda do bloco marcado.'),
  'easter-egg-092': pontoDeInteresse('Caverna da festa escondida', 'Uma passagem baixa entre pedras leva a uma caverna escondida em Ambrosia.', 'Procure a abertura perto do pino e agache para passar por baixo das pedras.'),
  'easter-egg-071': pontoDeInteresse('Trailer com dois corpos', 'A comunidade registrou uma cena com duas pessoas mortas perto do trailer marcado em Ambrosia.', 'Use o marcador e a foto para localizar o trailer. A fonte cataloga a cena como descoberta visual.'),
  'easter-egg-098': pontoDeInteresse('Viagem do cogumelo', 'Interagir com o cogumelo marcado pode iniciar uma sequência de alucinação no jogo.', 'Vá ao ponto da trilha. Procure o cogumelo e use a interação quando aparecer.'),
  'easter-egg-095': pontoDeInteresse('Bueiro das Tartarugas Ninja', 'Gosma verde, caixas de pizza e pequenos animais fazem referência às Tartarugas Ninja.', 'Siga o canal de escoamento ao norte de Millport, perto de Tallaloko.', 'Procure a parede rachada com gosma verde e escaneie a substância com o WAiNK.'),
  'waink-curiosity-067': pontoDeInteresse('Gato pintado com as cores da bandeira', 'Um gato aparece com o pelo pintado com as cores dos Estados Unidos no ponto de Waning Sands.', 'Vá à área marcada e observe o animal quando estiver visível.'),
  'easter-egg-077': cartazDoNoFlushers('QR code no banheiro de um bar em Waning Sands', 'Entre no banheiro do bar indicado pelo pino.'),
  'easter-egg-074': pontoDeInteresse('Diário na casa dos fantasmas', 'O diário na casa dá continuidade à história do farol e ajuda a liberar o encontro com o navio.', 'Veja primeiro a cena do Farol St. Lucia à noite.', 'Depois vá à casa indicada e procure o diário, na faixa noturna relatada entre 22h e 4h.'),
  'easter-egg-073': pontoDeInteresse('Fantasmas do Farol St. Lucia', 'À noite, dois fantasmas aparecem no alto do farol. É o começo da investigação do navio fantasma.', 'Vá de barco ao Farol St. Lucia em Little Hardin Island depois das 22h do jogo.', 'Suba ao topo e espere a aparição. Em seguida procure o diário na ficha Casa dos fantasmas.'),
  'easter-egg-075': pontoDeInteresse('Navio fantasma de St. Lucia',
    'O farol e o diário dão pistas para encontrar a Cursed Knife ao largo de Little Hardin Island.',
    { text: 'Vá ao Farol St. Lucia à noite e acompanhe a aparição dos fantasmas. Leia o diário na casa próxima.', places: [{ label: 'Farol St. Lucia', id: 'waink-landmark-007', kind: 'waink' }] },
    { text: 'Saia de barco na direção leste. Por volta de 1h30 no jogo, mergulhe no ponto marcado e procure a faca no pequeno barco afundado.', places: [{ label: 'Naufrágio da Cursed Knife', id: 'unique-weapon-076', kind: 'weapon' }] }),
  'easter-egg-064': pontoDeInteresse('Bunker com teclado em Ambrosia', 'Um bunker marcado em Ambrosia tem uma porta com teclado. O código registrado na fonte é 3612.', 'Procure a entrada no pino e verifique o teclado. Se o acesso estiver disponível, teste 3612.'),
  'easter-egg-068': pontoDeInteresse('Bunker dos clones', 'O ponto do bunker foi associado a cópias dos personagens depois da missão The Final Flush.', 'Conclua The Final Flush. Se quiser ver a descoberta, acompanhe a pista até o bunker marcado.'),
});

// Resumos das fichas que já têm um roteiro separado da descrição.
const descricoes = {
  'waink-curiosity-008': 'Um gato que desaparece nas ruas de Grayson leva a uma revista escondida e a um cemitério de animais, numa referência a Cemitério Maldito.',
  'hidden-package-091': 'A aproximação de uma baleia encalhada dispara uma cena e deixa itens espalhados pela praia.',
  'hidden-package-105': 'Um porão esconde um cenário de filmagem sob a casa.',
  'hidden-package-107': 'Uma casa pouco visível no mapa esconde um sapo com uma interação especial.',
  'hidden-package-123': 'A construção reproduz a casa fotografada em GTA San Andreas: The Definitive Edition e esconde anotações de um morador.',
  'hidden-package-128': 'Um experimento no posto de Gullet Marsh deu origem a um caranguejo gigante.',
  'hidden-package-129': 'Um bebedouro de pedra em Capri dá um bônus temporário às três barras do personagem.',
  'easter-egg-002': 'O celular caído junto à pescadora guarda uma gravação do encontro com a píton.',
  'easter-egg-003': 'O Trinity Apartments e o barco ao lado do píer recriam detalhes reconhecíveis da série Dexter.',
  'easter-egg-004': 'Uma gravação dentro de uma cabana mostra o ataque do Skunk Ape, o Pé-Grande de Leonida.',
  'easter-egg-005': 'Uma reunião de metaleiros em Port Gellhorn leva a uma missão surreal e à escopeta Hellspawn.',
  'easter-egg-010': 'Portas, manequins e luzes estranhas fazem do Marbelle Hotel uma referência a Silent Hill. O prédio também tem um cofre.',
  'easter-egg-011': 'Essa torre de vigia faz parte de um mistério que se manifesta à noite por meio do rádio.',
  'easter-egg-012': 'Uma pilha de restos ao lado de uma escada quebrada diferencia essa galeria das outras partes da mina.',
  'easter-egg-015': 'O computador da base submarina dá pistas sobre outras instalações no mar.',
  'easter-egg-018': 'Uma garagem esconde uma sala de descanso decorada com flamingos no teto.',
  'easter-egg-019': 'Uma porta com teclado e um painel de luzes escondem um encontro paranormal no prédio abandonado.',
  'easter-egg-021': 'A instalação sob uma boia amarela inicia a busca pelos meteoritos em cofres submarinos.',
  'easter-egg-022': 'Esta base sob uma boia amarela tem um cofre com meteorito.',
  'easter-egg-023': 'Uma boia amarela marca uma das instalações submarinas espalhadas pelo mapa.',
  'easter-egg-024': 'Esta instalação faz parte da rede de bases sinalizadas por boias amarelas.',
  'easter-egg-026': 'Um robô doméstico de GTA Vice City Stories reaparece em Salton e guarda um relógio.',
  'easter-egg-027': 'Um desenho de pássaro domina uma sala ligada às mensagens do culto nos prédios ao redor.',
  'easter-egg-028': 'Um aviso na parede aponta para o cenário do culto no prédio do outro lado.',
  'easter-egg-031': 'Um cão de jet ski pode buscar o jogador em alto-mar e levá-lo a uma ilha escondida.',
  'easter-egg-032': 'A casa concentra gatos que podem ser estudados para a coleção de animais.',
  'easter-egg-033': 'A cadeira no telhado da Spaceship House é o ponto de observação de uma nave que aparece à noite.',
  'easter-egg-036': 'Religar o laboratório do pântano dá início a um enigma com computador, cofre e galpão de barcos.',
  'easter-egg-037': 'Um cartaz no banheiro da Ajax Gym pode iniciar The Final Flush pelo WAiNK.',
  'easter-egg-038': 'Uma bebida escondida em depósitos dispara uma cena quando o jogador interage com ela.',
  'easter-egg-041': 'Um urso está preso num recinto atrás da porta lateral de um prédio.',
  'easter-egg-042': 'Uma aparição na estrada perto de Grayson começa com neblina e um carro que para de funcionar.',
  'easter-egg-043': 'Chegar sozinho a Hyde Island pode disparar uma caçada de sobrevivência e dar acesso a uma arma especial.',
  'easter-egg-044': 'Um bloco no alto das ruínas de Moreau libera bonés inspirados em Mario e Luigi.',
  'easter-egg-046': 'Jogadores relatam um caminho por glitch até o porão de Dante usando um carro e o celular do jogo.',
  'easter-egg-047': 'O panfleto adiciona Kirk aos contatos e dá início à busca pelo Skunk Ape.',
  'easter-egg-049': 'Jason e Lucia podem gravar as iniciais numa árvore para ganhar um bônus de relacionamento.',
  'easter-egg-050': 'Jogadores relatam que um personagem perto da torre resiste aos ataques comuns e passa a perseguir quem o observa.',
  'easter-egg-051': 'Um esqueleto de animal de grandes dimensões repousa no fundo do mar.',
  'easter-egg-053': 'O cargueiro no fundo do mar esconde um fragmento de meteorito no interior.',
  'easter-egg-054': 'Os controles da torre ativam uma animação na televisão do topo.',
  'easter-egg-056': 'A garagem guarda bilhetes de um personagem convencido de que vive em uma simulação.',
  'easter-egg-058': 'O casco de um submarino afundado esconde um fragmento de meteorito.'
};

for (const [id, summary] of Object.entries(descricoes)) window.leonidaEggGuides[id].summary = summary;

Object.assign(window.leonidaEggGuides['easter-egg-007'], {
  summary: 'Um ponto no mar ao redor de Gloriana Key registra um encontro com uma orca.',
  note: 'A fonte fornece o pino e uma captura. As condições do encontro ainda não estão documentadas.',
});
Object.assign(window.leonidaEggGuides['easter-egg-009'], {
  summary: 'Uma ilhota tem um pedido de socorro montado na areia e um celular que guarda um vídeo.',
  steps: ['Chegue de barco à ilhota marcada e procure as letras SOS na praia.', 'Procure o celular abandonado perto do sinal e abra a gravação.'],
  source: { label: 'Guia do SOS', url: 'https://gtamap.gg/easter-eggs/sos-phone-video/' },
});
Object.assign(window.leonidaEggGuides['easter-egg-048'], cartazDoNoFlushers('QR code No Flushers do posto de Grayson', 'No posto indicado em Grayson, procure o QR code do No Flushers.'));
Object.assign(window.leonidaEggGuides['hidden-package-097'], {
  summary: 'A casa decorada em Capri pode ser escaneada com o WAiNK. Na entrada fica um carro inspirado nos Caça-Fantasmas.',
  steps: ['Vá à área residencial de Capri ao sul de Tortoise Lake e procure a casa decorada.', 'Escaneie a casa com o WAiNK. Veja também a ficha Carro dos Caça-Fantasmas em Capri para a pintura.'],
  note: 'O carro está ligado ao acesso à oficina de Moses no capítulo 2.',
  source: { label: 'Referência da Halloween House', url: 'https://gta6.house/library/locations/halloween-house' },
});

for (const guide of Object.values(window.leonidaEggGuides)) {
  if (!guide.summary && guide.note && !guide.steps) {
    guide.summary = guide.note;
    delete guide.note;
  }
}

const extras = {
  'guia-portal-vice-city': {
    title: 'Portal para Vice City de 2002', area: 'Key Lento, Downtown e Hamlet', pin: 'easter-egg-081', referenceId: 'easter-egg-081',
    summary: 'Uma sequência de energia leva Jason ao Malibu Club de Vice City de 2002 e libera a camisa e a moto do Tommy Vercetti.',
    steps: [
      { title: 'Ligue a torre em Key Lento', text: 'Suba à sala da torre Badger R&D. Ligue a energia e use o botão da TV até aparecer o símbolo do Malibu Club.', places: [{ label: 'Torre em Key Lento', id: 'easter-egg-081' }] },
      'Jogue toda a sequência como Jason e evite viagem rápida. Comece em Downtown (D), passe por Balsero (D) e volte a Key Lento (ponto).',
      'Em seguida, visite a estação atrás do hospital no norte de Vice Beach (A), a parede externa no norte de Vice City (ponto e alavanca) e a estação de Port Gellhorn (A e alavanca).',
      'Continue por Hamlet (A), Gloriana Key (A) e o oeste de Hamlet (ponto e alavanca).',
      'Finalize no leste de Port Gellhorn (W e alavanca), na estação final de Hamlet (D e alavanca) e perto de Breakwater Quarry (W e alavanca). Use o guia no rodapé para distinguir as estações de Hamlet.',
      { title: 'Atravesse o portal da usina', text: 'Depois da mensagem U-235 REACTOR2 19-06, vá ao Reator 2 da usina LPL Turtle Head, a leste de Hamlet, entre 19h e 6h. Atravesse o portal e suba a escada dos fundos do Malibu Club para reencontrar Kent Paul.', places: [{ label: 'Reator 2', id: 'easter-egg-085' }] },
    ], source: '/pt/portal-vice-city-2002/',
  },
  'guia-abducao-ovni': {
    title: 'Abdução por OVNI e resgate do alienígena', area: 'Kelly County e norte de Capri', pin: 'random-event-815',
    summary: 'Um encontro noturno com um OVNI vira uma investigação em três partes, com um sonho e um laboratório subterrâneo.',
    steps: [
      { title: 'Ache o carro abandonado', text: 'Depois do capítulo 2, procure à noite um carro ligado de portas abertas apontado para a mata. Há registros em dois pontos.', places: [{ label: 'Perto de Port Gellhorn', id: 'random-event-815' }, { label: 'Ao norte de Capri', id: 'random-event-819' }] },
      'Siga as roupas deixadas no chão até as luzes e conclua a cena inicial.',
      'Durma em casa nos dias seguintes com o personagem do encontro. No sonho, siga pelo corredor, evite se aproximar demais dos ovos e memorize a pista do local.',
      'Use o lugar indicado no sonho para achar o laboratório e siga as pistas até libertar o alienígena. A fonte do guia detalha o labirinto e o equipamento do bunker.',
    ], source: { label: 'Roteiro do PC Gamer', url: 'https://www.pcgamer.com/games/grand-theft-auto-6/gta-6-alien-ufo-location/' },
  },
  'guia-pennywise': {
    title: 'Pennywise no elevador', area: 'Ocean Beach, Vice Beach', pin: 'random-event-186',
    summary: 'Um elevador com um balão vermelho dispara uma cena de susto inspirada em It.',
    steps: ['Procure o elevador com um balão vermelho na porta em Vice Beach. Há um relato noturno junto a um hotel em Ocean Beach.', 'Entre e espere as luzes piscarem para ver a aparição.'],
    source: '/pt/palhaco-pennywise/',
  },
  'guia-backrooms': {
    title: 'Backrooms de Tallaloko', area: 'Ponto de referência na margem leste do lago Tallaloko', pin: 'easter-egg-098',
    summary: 'Um item num contêiner laranja leva a um labirinto. Sair dele pode dar um bônus permanente de fôlego.',
    steps: [
      'Na obra da margem sudeste do lago, entre no contêiner laranja aberto e interaja com o item da mesa.',
      'No labirinto, use a alavanca no beco sem saída. Volte pelos troncos e siga pelos corredores com luz rosa e depois vermelha.',
      'Atravesse os contêineres pela parte de cima, passando pela abertura azul. Continue até cair no túnel alagado.',
      'Siga a luz vermelha e verde para sair da água. Passe pelo contêiner em chamas e pule quando o jogo indicar.',
    ], source: '/pt/backrooms/',
  },
  'guia-tenebrae-lux': {
    title: 'Tenebrae Lux no JoySystem', area: 'Casa do Jason', pin: 'safehouse-001',
    summary: 'O jogo do console de Jason esconde uma série de enigmas. O código do telefone varia entre saves.',
    steps: [
      'Conheça o jogo na missão Feng Shui. Para concluir o desafio, volte mais tarde ao JoySystem da casa de Jason.',
      'Resolva os tabuleiros das cabanas e junte as seis pistas do telefone. Converta as pistas em números e coloque-as em ordem de data antes de discar com #.',
      'Continue pelos enigmas da ponte e das portas. Use as soluções individuais da fonte caso trave num tabuleiro.',
    ], source: '/pt/tenebrae-lux/',
  },
  'guia-carro-paul-walker': {
    title: 'Carro do Paul Walker', area: 'Vespucci Island, Vice City', pin: 'standout-vehicle-086',
    summary: 'Um Maibatsu Penumbra verde homenageia o carro do Brian em Velozes e Furiosos.',
    steps: ['Procure a garagem branca da mansão no meio de Vespucci Island, atrás das cercas vivas.', 'Use as interações do jogo para entrar, desligar o alarme no painel e levar o carro verde. Registre o veículo se quiser guardá-lo.'],
    source: '/pt/carro-paul-walker/',
  },
  'guia-chapeu-arthur': {
    title: 'Chapéu do Arthur Morgan', area: 'Sul de Port Gellhorn', pin: 'random-event-028',
    summary: 'O Genuine Cowboy Hat faz referência ao chapéu de Arthur Morgan em Red Dead Redemption 2.',
    steps: ['Com Lucia no capítulo 2, procure o bazar de garagem na área sul de Port Gellhorn.', 'No sofá perto do estojo de violão, compre o Genuine Cowboy Hat por US$ 35 no jogo.'],
    source: '/pt/chapeu-arthur-morgan/',
  },
  'guia-bunker-presidente': {
    title: 'Bunker secreto do presidente', area: 'Downtown, Sharktooth Island e Big Pine', pin: 'waink-landmark-020',
    summary: 'Um veterano de Downtown inicia uma busca por dois bunkers com recompensas e pistas escondidas.',
    steps: [
      { title: 'Encontre Jose e visite o quarto', text: 'Fale com Jose Bermudez no memorial Friends of Freedom em Downtown. Depois visite o quarto dele e confira a fita e a foto.', places: [{ label: 'Memorial em Downtown', id: 'waink-landmark-020' }, { label: 'Quarto de Jose', id: 'easter-egg-149' }] },
      { title: 'Entre no bunker de Sharktooth Island', text: 'Entre com 010317, religue a energia e investigue a mesa do presidente. Atenda o telefone para ouvir a pista do cofre.', places: [{ label: 'Bunker de Sharktooth Island', id: 'easter-egg-151' }] },
      'Abra o cofre com 2975. Use a pista da foto e o código 085355 na próxima parte do trajeto, perto de Big Pine. A fonte mostra a ordem entre os dois bunkers.',
    ], source: '/pt/bunker-secreto/',
  },
  'guia-tunel-looney-tunes': {
    title: 'Túnel pintado dos Looney Tunes', area: 'Ponto de referência na NE 17th St, Decor District', pin: 'bus-stop-017',
    summary: 'Um túnel pintado parece uma entrada de verdade e reproduz a piada do Coiote.',
    steps: ['Parta da NE 17th St em Decor District. A parede fica a cerca de 160 metros a sudeste da loja Fufu, em direção ao posto, num entroncamento sob a rodovia.', 'Observe o túnel desenhado na parede. Dá para ver a pintura da rua.'],
    source: { label: 'Local e vídeo do túnel', url: 'https://leonidaarchive.com/en/guide/painted-tunnel/' },
  },
};

Object.assign(window.leonidaEggGuides, extras);
