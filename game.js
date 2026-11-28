const readline = require("node:readline/promises");

// Базовий клас Character
class Character {
  #name;
  #health;
  #maxHealth;
  #attackPower;

  constructor(name, health, attackPower) {
    if (new.target === Character) {
      throw new Error("Неможливо створити екземпляр абстрактного класу Character напряму.");
    }
    this.#name = name;
    this.#health = health;
    this.#maxHealth = health;
    this.#attackPower = attackPower;
  }

  // Геттери для безпечного доступу до приватних полів
  get name() {
    return this.#name;
  }

  get health() {
    return this.#health;
  }

  get attackPower() {
    return this.#attackPower;
  }

  // Перевірка, чи живий персонаж
  isAlive() {
    return this.#health > 0;
  }

  // Отримання шкоди
  takeDamage(damage) {
    this.#health -= damage;
    if (this.#health < 0) {
      this.#health = 0;
    }
  }

  // Базовий метод атаки
  attack(target) {
    target.takeDamage(this.#attackPower);
    console.log(`${this.#name} атакує і завдає ${this.#attackPower} шкоди.`);
  }

  // Відображення інформації про персонажа
  showInfo() {
    console.log(`Ім'я: ${this.#name} | Здоров'я: ${this.#health}/${this.#maxHealth} | Атака: ${this.#attackPower}`);
  }
}

// Клас гравця
class Player extends Character {
  #gold;

  constructor(name, health = 100, attackPower = 20) {
    super(name, health, attackPower);
    this.#gold = 0;
  }

  get gold() {
    return this.#gold;
  }

  addGold(amount) {
    this.#gold += amount;
  }

  // Поліморфізм: перевизначення методу атаки
  attack(target) {
    target.takeDamage(this.attackPower);
    console.log(`${this.name} атакує і завдає ${this.attackPower} шкоди.`);
  }

  // Поліморфізм: перевизначення методу відображення інформації
  showInfo() {
    console.log("\n--- Характеристики героя ---");
    console.log("Ім'я: " + this.name);
    console.log("Здоров'я: " + this.health);
    console.log("Сила атаки: " + this.attackPower);
    console.log("Золото: " + this.#gold);
    console.log("----------------------------\n");
  }
}

// Клас монстра (Наслідування від Character)
class Monster extends Character {
  #rewardGold;

  constructor(name = "Монстр", health = 60, attackPower = 10, rewardGold = 30) {
    super(name, health, attackPower);
    this.#rewardGold = rewardGold;
  }

  get rewardGold() {
    return this.#rewardGold;
  }

  // Поліморфізм: власна поведінка атаки монстра
  attack(target) {
    target.takeDamage(this.attackPower);
    console.log(`${this.name} атакує у відповідь і завдає ${this.attackPower} шкоди.`);
  }
}

// Клас керування ігровим процесом
class Game {
  #player;
  #rooms;
  #rl;

  constructor() {
    this.#rooms = ["Темний коридор", "Кімната монстра", "Скарбниця"];
    this.#rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  // Бій із монстром
  #fightMonster() {
    const monster = new Monster("Монстр", 60, 10, 30);
    let round = 1;

    console.log(`Починається бій із монстром! (Здоров'я монстра: ${monster.health}, атака: ${monster.attackPower})`);

    while (this.#player.isAlive() && monster.isAlive()) {
      console.log("\nРаунд " + round + ":");

      // Гравець атакує монстра
      this.#player.attack(monster);

      // Якщо монстр живий, він атакує у відповідь
      if (monster.isAlive()) {
        monster.attack(this.#player);
      }

      console.log(`Поточне здоров'я — ${this.#player.name}: ${this.#player.health} | ${monster.name}: ${monster.health}`);
      round++;
    }

    if (this.#player.isAlive()) {
      console.log(`\nВи перемогли монстра і отримали ${monster.rewardGold} золота!`);
      this.#player.addGold(monster.rewardGold);
    } else {
      console.log("\nМонстр виявився сильнішим. Ви загинули в бою...");
    }
  }

  // Перевірка фінального результату
  #checkGameResult() {
    console.log("\n=== РЕЗУЛЬТАТ ГРИ ===");
    if (this.#player.isAlive()) {
      console.log(`Вітаємо, ${this.#player.name}! Ви вижили та успішно пройшли всі кімнати!`);
    } else {
      console.log(`На жаль, ${this.#player.name} зазнав поразки. Гру закінчено.`);
    }
    console.log("Зібрано золота: " + this.#player.gold);
  }

  // Запуск гри
  async start() {
    try {
      const playerName = await this.#rl.question("Введіть ім'я героя: ");
      this.#player = new Player(playerName);

      console.log("Вітаємо, " + this.#player.name + "!");
      console.log("Ваша пригода починається!");

      this.#player.showInfo();

      for (let i = 0; i < this.#rooms.length; i++) {
        if (!this.#player.isAlive()) {
          break;
        }

        console.log(`\n>>> Ви входите у кімнату №${i + 1}: ${this.#rooms[i]} <<<`);

        if (i === 0) {
          console.log("Ви наступили на приховану пастку! Втрачено 15 здоров'я.");
          this.#player.takeDamage(15);
        } else if (i === 1) {
          this.#fightMonster();
        } else if (i === 2) {
          console.log("Ви знайшли старовинну скриню зі скарбами! Отримано 100 золота.");
          this.#player.addGold(100);
        }

        this.#player.showInfo();
      }

      this.#checkGameResult();
    } finally {
      this.#rl.close();
    }
  }
}

// Створення екземпляра гри та запуск
const game = new Game();
game.start();
