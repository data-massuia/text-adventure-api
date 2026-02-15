const { rooms, items } = require("../data/dungeon");

// Deep clone the dungeon so each game session gets fresh data
function cloneDungeon() {
  return JSON.parse(JSON.stringify(rooms));
}

// Create a new game session
function createGame() {
  return {
    currentRoom: "entrance",
    rooms: cloneDungeon(),
    player: {
      hp: 100,
      maxHp: 100,
      attack: 10,
      defense: 5,
      xp: 0,
      inventory: [],
    },
    log: ["You stand before the dungeon entrance. Type a command to begin your adventure."],
    gameOver: false,
    won: false,
  };
}

// Look around the current room
function look(game) {
  const room = game.rooms[game.currentRoom];
  const messages = [];

  messages.push(`📍 ${room.name}`);
  messages.push(room.description);

  // Show exits
  const exitDirs = Object.keys(room.exits);
  messages.push(`Exits: ${exitDirs.join(", ")}`);

  // Show items on the ground
  if (room.items.length > 0) {
    const itemNames = room.items.map((id) => items[id].name);
    messages.push(`You see: ${itemNames.join(", ")}`);
  }

  // Show monster
  if (room.monster && !room.monster.defeated) {
    messages.push(`⚔️ A ${room.monster.name} blocks your path! (HP: ${room.monster.hp}/${room.monster.maxHp})`);
  }

  return messages;
}

// Move to another room
function move(game, direction) {
  const room = game.rooms[game.currentRoom];

  // Check if monster blocks the way
  if (room.monster && !room.monster.defeated) {
    return [`The ${room.monster.name} blocks your path! Defeat it first.`];
  }

  // Check if exit exists
  const nextRoomId = room.exits[direction];
  if (!nextRoomId) {
    return [`You can't go ${direction}. Exits: ${Object.keys(room.exits).join(", ")}`];
  }

  // Move to the next room
  game.currentRoom = nextRoomId;
  return [`You move ${direction}...`, ...look(game)];
}

// Pick up an item
function pickup(game, itemName) {
  const room = game.rooms[game.currentRoom];

  // Find the item in the room (case-insensitive partial match)
  const itemIndex = room.items.findIndex((id) =>
    items[id].name.toLowerCase().includes(itemName.toLowerCase())
  );

  if (itemIndex === -1) {
    return ["There's nothing like that here to pick up."];
  }

  const itemId = room.items[itemIndex];
  const item = items[itemId];

  // Remove from room, add to inventory
  room.items.splice(itemIndex, 1);
  game.player.inventory.push(itemId);

  const messages = [`You picked up: ${item.name} — ${item.description}`];

  // Apply weapon bonus
  if (item.type === "weapon") {
    game.player.attack += item.attackBonus;
    messages.push(`Your attack increased to ${game.player.attack}!`);
  }

  // Check win condition
  if (itemId === "dragon_treasure") {
    game.won = true;
    game.gameOver = true;
    messages.push("🏆 You found the Dragon Treasure! YOU WIN!");
  }

  return messages;
}

// Use an item from inventory
function useItem(game, itemName) {
  const itemIndex = game.player.inventory.findIndex((id) =>
    items[id].name.toLowerCase().includes(itemName.toLowerCase())
  );

  if (itemIndex === -1) {
    return ["You don't have that item."];
  }

  const itemId = game.player.inventory[itemIndex];
  const item = items[itemId];

  if (item.type === "healing") {
    game.player.inventory.splice(itemIndex, 1);
    const healed = Math.min(item.healAmount, game.player.maxHp - game.player.hp);
    game.player.hp += healed;
    return [`You used ${item.name} and restored ${healed} HP! (HP: ${game.player.hp}/${game.player.maxHp})`];
  }

  return [`You can't use ${item.name} right now.`];
}

// Fight the monster in the current room
function fight(game) {
  const room = game.rooms[game.currentRoom];

  if (!room.monster || room.monster.defeated) {
    return ["There's nothing to fight here."];
  }

  const monster = room.monster;
  const messages = [];

  // Player attacks
  const playerDamage = Math.max(1, game.player.attack - monster.defense + Math.floor(Math.random() * 5));
  monster.hp -= playerDamage;
  messages.push(`You strike the ${monster.name} for ${playerDamage} damage!`);

  // Check if monster is dead
  if (monster.hp <= 0) {
    monster.hp = 0;
    monster.defeated = true;
    game.player.xp += monster.xpReward;
    messages.push(`💀 The ${monster.name} is defeated! (+${monster.xpReward} XP)`);
    return messages;
  }

  messages.push(`${monster.name} HP: ${monster.hp}/${monster.maxHp}`);

  // Monster attacks back
  const monsterDamage = Math.max(1, monster.attack - game.player.defense + Math.floor(Math.random() * 4));
  game.player.hp -= monsterDamage;
  messages.push(`The ${monster.name} strikes you for ${monsterDamage} damage!`);
  messages.push(`Your HP: ${game.player.hp}/${game.player.maxHp}`);

  // Check if player is dead
  if (game.player.hp <= 0) {
    game.player.hp = 0;
    game.gameOver = true;
    messages.push("💀 You have been slain! Game Over.");
  }

  return messages;
}

// Show inventory
function inventory(game) {
  if (game.player.inventory.length === 0) {
    return ["Your inventory is empty."];
  }
  const itemList = game.player.inventory.map((id) => `  - ${items[id].name}: ${items[id].description}`);
  return ["🎒 Inventory:", ...itemList];
}

// Show player stats
function stats(game) {
  const p = game.player;
  return [
    `❤️ HP: ${p.hp}/${p.maxHp}  ⚔️ ATK: ${p.attack}  🛡️ DEF: ${p.defense}  ✨ XP: ${p.xp}`,
  ];
}

// Process a text command
function processCommand(game, input) {
  if (game.gameOver) {
    return game.won
      ? ["You already won! Start a new game."]
      : ["You are dead. Start a new game."];
  }

  const parts = input.trim().toLowerCase().split(/\s+/);
  const command = parts[0];
  const arg = parts.slice(1).join(" ");

  switch (command) {
    case "look":
      return look(game);
    case "go":
    case "move":
    case "north":
    case "south":
    case "east":
    case "west":
      // Allow "go north" or just "north"
      const direction = command === "go" || command === "move" ? arg : command;
      return move(game, direction);
    case "pickup":
    case "grab":
    case "take":
      return pickup(game, arg);
    case "use":
      return useItem(game, arg);
    case "fight":
    case "attack":
    case "hit":
      return fight(game);
    case "inventory":
    case "inv":
    case "bag":
      return inventory(game);
    case "stats":
    case "status":
      return stats(game);
    case "help":
      return [
        "Available commands:",
        "  look — Examine your surroundings",
        "  go <direction> — Move (north, south, east, west)",
        "  fight — Attack the monster in the room",
        "  pickup <item> — Pick up an item",
        "  use <item> — Use an item from your inventory",
        "  inventory — Check your items",
        "  stats — View your character stats",
        "  help — Show this help message",
      ];
    default:
      return [`Unknown command: "${command}". Type "help" for available commands.`];
  }
}

module.exports = { createGame, processCommand };
