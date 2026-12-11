const groups = {
  vehicle: 'vehicles', safe: 'safes', weapon: 'pickups', scoop: 'scoop', easteregg: 'eggs',
  card: 'collectibles', package: 'collectibles', flamingo: 'collectibles',
  meteorite: 'collectibles', treasure: 'collectibles', bottle: 'collectibles',
  bookswap: 'collectibles', magazine: 'collectibles', mural: 'collectibles',
  playlist: 'collectibles', streetart: 'collectibles', waink: 'collectibles',
  shop: 'places', civic: 'places', safehouse: 'places', food: 'places', building: 'places',
  transport: 'places', store: 'places', fence: 'places',
  leisure: 'activities', arcade: 'activities', race: 'activities', stunt: 'activities',
  bridge: 'activities', basejump: 'activities', hoop: 'activities', drone: 'activities',
  fishing: 'activities', knife: 'activities', hunting: 'activities', range: 'activities', meditation: 'activities',
  bank: 'robberies', gang: 'robberies', payday: 'robberies', smash: 'robberies', towatm: 'robberies',
  event: 'events',
};

const otherGroups = {
  'car meet': 'activities',
  helipad: 'places',
  'yellow loot box': 'collectibles',
  'scoop container': 'scoop',
  'luxury watch': 'collectibles',
  'kitty litter lab': 'robberies',
  'wyman car': 'collectibles',
  'waink noflusher': 'collectibles',
  'easter egg': 'eggs',
};

const labels = {
  vehicle: 'Veículo', safe: 'Cofre', card: 'Carta colecionável', package: 'Pacote escondido',
  flamingo: 'Flamingo', meteorite: 'Meteorito', treasure: 'Tesouro', shop: 'Loja',
  civic: 'Serviço público', safehouse: 'Esconderijo', food: 'Comida e bebida',
  transport: 'Transporte', leisure: 'Lazer', building: 'Edifício', other: 'Ponto de interesse',
  weapon: 'Arma no mapa',
};

const types = {
  'vehicle spawn': 'Veículo', 'standout vehicle': 'Veículo especial', 'vehicle request': 'Pedido de veículo',
  'weapon pickup': 'Arma no mapa', 'unique weapon': 'Arma única', 'easter egg': 'Easter egg',
  'car meet': 'Encontro de carros', helipad: 'Heliponto', 'yellow loot box': 'Caixa amarela',
  'scoop container': 'Contêiner SCOOP', 'luxury watch': 'Relógio de luxo',
  'kitty litter lab': 'Laboratório Kitty Litter', 'wyman car': 'Peça de carro do Wyman',
  'waink noflusher': 'Marcação No Flusher', 'no flusher tag': 'Marcação No Flusher',
  'hidden package': 'Pacote escondido', 'collectible card': 'Carta colecionável',
  'clothes shop': 'Loja de roupas', 'hair salon': 'Salão de cabelo', 'tattoo parlour': 'Estúdio de tatuagem',
  'mod shop': 'Oficina de veículos', 'ammu-nation': 'Ammu-Nation', electronics: 'Eletrônicos',
  'gas station': 'Posto de combustível', 'car wash': 'Lava-rápido', 'shoe shop': 'Loja de calçados',
  atm: 'Caixa eletrônico', 'ev charger': 'Carregador de veículo elétrico',
  'vehicle rental': 'Aluguel de veículos', comics: 'Loja de quadrinhos',
  'random event': 'Evento aleatório', 'food and drink': 'Comida e bebida', nightclub: 'Boate', bar: 'Bar',
  'café and takeout': 'Café e lanchonete', 'cafe takeout': 'Café e lanchonete', 'street food': 'Comida de rua',
  station: 'Estação', marina: 'Marina', airport: 'Aeroporto', ferry: 'Balsa', 'bus stop': 'Ponto de ônibus',
  'under the bridge': 'Voo sob a ponte', 'stunt jump': 'Salto acrobático', safe: 'Cofre',
  'waink curiosity': 'Curiosidade WAiNK', 'waink landmark': 'Marco WAiNK', 'waink sculpture': 'Escultura WAiNK',
  magazine: 'Revista', comic: 'Quadrinho', 'style magazine': 'Revista de estilo', meteorite: 'Meteorito',
  'basketball hoop': 'Cesta de basquete', hoop: 'Cesta de basquete', 'towable atm': 'Caixa eletrônico rebocável',
  'convenience store': 'Loja de conveniência', 'liquor store': 'Loja de bebidas',
  'ahol street art': 'Arte de rua do Ahol', landmark: 'Ponto de referência', 'city / town': 'Cidade ou povoado',
  race: 'Corrida', pool: 'Sinuca', arcade: 'Fliperama', 'mini golf': 'Minigolfe', treasure: 'Tesouro',
  'gang compound': 'Base de gangue', 'gang operation': 'Operação de gangue',
  'police station': 'Delegacia', 'fire station': 'Corpo de bombeiros', hospital: 'Hospital',
  'drone race': 'Corrida de drones', 'knife flight': 'Voo de lado', 'base jump': 'Salto BASE',
  parachuting: 'Paraquedismo', 'fishing spot': 'Ponto de pesca', "smash 'n' grab": 'Roubo rápido',
  fence: 'Receptador', "pay 'n' spray": "Pay 'n' Spray", 'cocaine flamingo': 'Flamingo de cocaína',
  safehouse: 'Esconderijo', garage: 'Garagem', bank: 'Banco', hunting: 'Caça', 'shooting range': 'Estande de tiro',
  golf: 'Golfe', gym: 'Academia', cinema: 'Cinema', 'meditation spot': 'Local de meditação',
  'book swap': 'Troca de livros', 'payday loan': 'Loja de empréstimos', 'unique playlist': 'Playlist especial',
  'message in a bottle': 'Mensagem na garrafa', '1010 mural': 'Mural da 1010',
};

const regions = {
  vice: 'Vice City', hamlet: 'Hamlet', keys: 'Leonida Keys', gellhorn: 'Port Gellhorn',
  ambrosia: 'Ambrosia', kalaga: 'Mount Kalaga', grassrivers: 'Grassrivers', watson: 'Watson Bay',
  mariana: 'Mariana County', capri: 'Capri', redhill: 'Redhill', lummox: 'Lummox County',
  kelly: 'Kelly County', leonard: 'Leonard County',
};

function categoryFor(location) {
  if (!location) return undefined;
  if (location.kind === 'other') return otherGroups[location.type?.toLowerCase().trim()];
  return groups[location.kind];
}

function labelFor({ kind, type, crate, name }) {
  const key = type?.toLowerCase().trim();
  if (key === 'scoop container' && (crate ?? /^SCOOP (?:Crates?|Box)\b/i.test(name))) return 'Caixa SCOOP';
  if (kind === 'card' && key?.endsWith(' card') && key !== 'collectible card') {
    return `Cartas · ${type.slice(0, -5)}`;
  }
  return types[key] ?? labels[kind] ?? 'Ponto de interesse';
}

function expandedName(name) {
  const prefix = name.match(/^(.+?)(?=\s+\d|\s*[:(]|$)/)?.[1];
  const translation = types[prefix?.toLowerCase()];
  return translation ? translation + name.slice(prefix.length) : name;
}

module.exports = { categoryFor, labelFor, expandedName, regions };
