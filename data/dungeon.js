// The dungeon is a map of rooms connected by exits.
// Each room can have a monster, items, and exits to other rooms.

const rooms = {
  entrance: {
    name: "Dungeon Entrance",
    description: "A cold stone archway leads into darkness. Torches flicker on the walls. The air smells of damp earth.",
    exits: { north: "hallway" },
    items: ["torch"],
    monster: null,
  },
  hallway: {
    name: "Dimly Lit Hallway",
    description: "A narrow corridor stretches before you. You hear scratching sounds from the east and see a faint glow to the west.",
    exits: { south: "entrance", east: "goblin_den", west: "library", north: "armory" },
    items: [],
    monster: null,
  },
  goblin_den: {
    name: "Goblin Den",
    description: "A filthy cave littered with bones and scraps of food. Something moves in the shadows.",
    exits: { west: "hallway" },
    items: ["gold_coins"],
    monster: {
      name: "Goblin",
      hp: 30,
      maxHp: 30,
      attack: 8,
      defense: 3,
      xpReward: 20,
      defeated: false,
    },
  },
  library: {
    name: "Ancient Library",
    description: "Dusty bookshelves line the walls from floor to ceiling. A strange humming comes from a crystal on the desk.",
    exits: { east: "hallway" },
    items: ["magic_scroll", "old_key"],
    monster: null,
  },
  armory: {
    name: "Abandoned Armory",
    description: "Rusted weapons hang on the walls. Most are useless, but one sword still gleams.",
    exits: { south: "hallway", north: "throne_room" },
    items: ["iron_sword"],
    monster: {
      name: "Skeleton Guard",
      hp: 45,
      maxHp: 45,
      attack: 12,
      defense: 6,
      xpReward: 35,
      defeated: false,
    },
  },
  throne_room: {
    name: "Throne Room",
    description: "A grand chamber with a crumbling throne. A massive dragon skull hangs above it. The final boss awaits.",
    exits: { south: "armory" },
    items: ["dragon_treasure"],
    monster: {
      name: "Dark Knight",
      hp: 80,
      maxHp: 80,
      attack: 18,
      defense: 10,
      xpReward: 100,
      defeated: false,
    },
  },
};

// Item definitions
const items = {
  torch: { name: "Torch", description: "A burning torch that lights your way.", type: "utility" },
  gold_coins: { name: "Gold Coins", description: "A pouch of 50 gold coins.", type: "treasure" },
  magic_scroll: { name: "Magic Scroll", description: "A scroll that restores 30 HP.", type: "healing", healAmount: 30 },
  old_key: { name: "Old Key", description: "A rusty key. Might unlock something.", type: "key" },
  iron_sword: { name: "Iron Sword", description: "A sharp sword. Doubles your attack power.", type: "weapon", attackBonus: 10 },
  dragon_treasure: { name: "Dragon Treasure", description: "The legendary treasure of the dungeon! You win!", type: "treasure" },
};

module.exports = { rooms, items };
