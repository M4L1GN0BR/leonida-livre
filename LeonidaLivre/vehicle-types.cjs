const modelTypes = {
  helicopters: /\b(?:helicopters?|volatus|supervolito|swift|maverick|buzzard|sea sparrow|decker crake)\b/i,
  planes: /\b(?:seaplanes?|fighter jets?|dodo|mallard|mammatus|shamal|nimbus|meteor duster|stolen valor 300-h)\b/i,
  motorcycles: /\b(?:manchez|verus|avarus|carbos rs|zombie bobber|cliffhanger|sanchez|sovereign|lectro|street blazer|double-t|alvino|nightblade|fcr 1000|cb69|thicc esskey|enduro|taci ragno)\b/i,
  bicycles: /\b(?:erode|scorcher|bmx|ghost cruiser)\b/i,
  boats: /\b(?:bombora|airboats?|airgator|seashark|squalo|nagasaki (?:rudolph )?tao|speedboats?|kayaks?|jet skis?|cargo ship|lure predator|calder .*dibnah|rugger .*rhode)\b/i,
  heavy: /\b(?:phantom|rental bus|truck|waste ?lander|osprey .*journey|brute .*boxville|marshall)\b/i,
  other: /\b(?:tanks?|hauners ridgway|airtug|caddy|boomazoom|vapid .*golfer|mer-can (?:blast|outlaw)|swamp blaster)\b/i,
};

module.exports = function getVehicleTypes(name) {
  const matches = Object.entries(modelTypes)
    .filter(([, pattern]) => pattern.test(name))
    .map(([type]) => type);
  // Some pins list more than one vehicle, such as seaplanes and helicopters at the same island.
  return matches.length ? matches : ['cars'];
};
