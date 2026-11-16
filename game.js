const readline = require("node:readline/promises");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Завдання 1. Змінні для зберігання характеристик персонажа
let playerName = "";
let health = 100;
let attackPower = 20;
let gold = 0;
let isGameOver = false;

// Завдання 2. Функція виведення інформації про персонажа
function showPlayerInfo() {
  console.log("\n--- Характеристики героя ---");
  console.log("Ім'я: " + playerName);
  console.log("Здоров'я: " + health);
  console.log("Сила атаки: " + attackPower);
  console.log("Золото: " + gold);
  console.log("----------------------------\n");
}

// Завдання 5. Функція бою з монстром (цикл while)
function fightMonster() {
  let monsterHealth = 60;
  const monsterAttack = 10;
  let round = 1;

  console.log("Починається бій із монстром! (Здоров'я монстра: 60, атака: 10)");

  while (health > 0 && monsterHealth > 0) {
    console.log("\nРаунд " + round + ":");

    // 1-2. Гравець атакує монстра
    monsterHealth -= attackPower;
    if (monsterHealth < 0) monsterHealth = 0;
    console.log(playerName + " атакує і завдає " + attackPower + " шкоди.");

    // 3. Якщо монстр живий, він атакує у відповідь
    if (monsterHealth > 0) {
      health -= monsterAttack;
      if (health < 0) health = 0;
      console.log("Монстр атакує у відповідь і завдає " + monsterAttack + " шкоди.");
    }

    // Виведення поточного здоров'я після кожного раунду
    console.log("Поточне здоров'я — " + playerName + ": " + health + " | Монстр: " + monsterHealth);
    round++;
  }

  // 5. Перевірка результату бою
  if (health > 0) {
    console.log("\nВи перемогли монстра і отримали 30 золота!");
    gold += 30;
  } else {
    console.log("\nМонстр виявився сильнішим. Ви загинули в бою...");
    isGameOver = true;
  }
}

// Завдання 6. Функція перевірки результату гри
function checkGameResult() {
  console.log("\n=== РЕЗУЛЬТАТ ГРИ ===");
  if (health > 0 && !isGameOver) {
    console.log("Вітаємо, " + playerName + "! Ви вижили та успішно пройшли всі кімнати!");
  } else {
    console.log("На жаль, " + playerName + " зазнав поразки. Гру закінчено.");
  }
  console.log("Зібрано золота: " + gold);
}

// Головна функція запуску гри
async function main() {
  // Введення імені через консоль
  playerName = await rl.question("Введіть ім'я героя: ");

  console.log("Вітаємо, " + playerName + "!");
  console.log("Ваша пригода починається!");

  showPlayerInfo();

  // Завдання 3. Масив із трьох кімнат
  const rooms = ["Темний коридор", "Кімната монстра", "Скарбниця"];

  // Послідовне проходження кімнат за допомогою циклу for
  for (let i = 0; i < rooms.length; i++) {
    // Якщо герой загинув у попередній кімнаті, зупиняємо гру
    if (health <= 0 || isGameOver) {
      break;
    }

    console.log("\n>>> Ви входите у кімнату №" + (i + 1) + ": " + rooms[i] + " <<<");

    // Завдання 4. Події в кімнатах (розгалуження)
    if (i === 0) {
      // 1. Темний коридор
      console.log("Ви наступили на приховану пастку! Втрачено 15 здоров'я.");
      health -= 15;
      if (health <= 0) {
        health = 0;
        isGameOver = true;
      }
    } else if (i === 1) {
      // 2. Кімната монстра
      fightMonster();
    } else if (i === 2) {
      // 3. Скарбниця
      console.log("Ви знайшли старовинну скриню зі скарбами! Отримано 100 золота.");
      gold += 100;
    }

    showPlayerInfo();
  }

  // Фінальна перевірка перемоги
  checkGameResult();
}

main().finally(() => rl.close());