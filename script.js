// Беремо наш "папір" за допомогою його імені
const canvas = document.getElementById("canvas");

// Ось ця команда дає нам спеціальні інструменти для малювання в 2D (або 3D)
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

ctx.fillStyle = "lightblue"; // Вибираємо колір

ctx.fillRect(0, 0, canvas.width, canvas.height); // Заповнюємо весь аркуш


// // Завдання 1
// ctx.lineWidth = 2;
// // 1
// ctx.strokeStyle = "blue";
// ctx.beginPath();
// ctx.moveTo(50, 50);
// ctx.lineTo(550, 50);
// ctx.stroke();

// // 2
// ctx.strokeStyle = "red";
// ctx.beginPath();
// ctx.moveTo(50, 100);
// ctx.lineTo(500, 150);
// ctx.stroke();

// // 3
// ctx.strokeStyle = "purple";
// ctx.beginPath();
// ctx.moveTo(100, 20);
// ctx.lineTo(100, 300);
// ctx.stroke();

// // 4
// ctx.strokeStyle = "yellow";
// ctx.beginPath();
// ctx.moveTo(50, 200);
// ctx.lineTo(300, 200);
// ctx.stroke();

// // 5
// ctx.strokeStyle = "green";
// ctx.beginPath();
// ctx.moveTo(200, 350);
// ctx.lineTo(350, 50);
// ctx.stroke();

// // 6
// ctx.strokeStyle = "violet";
// ctx.beginPath();
// ctx.moveTo(400, 300);
// ctx.lineTo(550, 150);
// ctx.stroke();

// // 7
// ctx.strokeStyle = "orange";
// ctx.beginPath();
// ctx.moveTo(150, 250);
// ctx.lineTo(300, 280);
// ctx.stroke();
// // Завдання 1


// // Завдання 2
// ctx.fillStyle = "Blue"; // Встановлюємо колір заповнення на блакитний
// ctx.beginPath(); // Починаємо новий шлях
// ctx.moveTo(130, 90); // Починаємо малювати з точки (100, 100)
// ctx.lineTo(100, 60); // Малюємо лінію до точки (100, 60)
// ctx.lineTo(130, 30); // Малюємо лінію до точки (130, 30)
// ctx.lineTo(160, 60); // Малюємо лінію до точки (160, 60)
// ctx.closePath(); // Закриваємо шлях, забезпечуючи замкнутість фігури
// ctx.fill(); // Заповнюємо фігуру кольором, визначеним в ctx.fillStyle (в даному випадку - SkyBlue) (скопіювати код)
// // Завдання 2


// // Завдання 3
// ctx.strokeStyle = "Green"; // Встановлюємо колір обрису на рожевий
// ctx.lineWidth = 3; // Встановлюємо товщину лінії на 2 пікселя
// ctx.strokeRect(20, 20, 100, 40); // Малюємо обрис прямокутника
// // Завдання 3


// // Завдання 4
// ctx.strokeStyle = "Pink"; // Встановлюємо колір обрису на рожевий
// ctx.lineWidth = 10; // Встановлюємо товщину лінії на 2 пікселя
// ctx.strokeRect(0, 0, canvas.width, canvas.height); // Малюємо обрис прямокутника
// // Завдання 4


// // Завдання 5

//   ctx.strokeStyle = "black";
//   ctx.lineWidth = 3;

//   // Голова 
//   ctx.strokeRect(110, 20, 80, 80);

//   // Шия
//   ctx.beginPath();
//   ctx.moveTo(150, 100);
//   ctx.lineTo(150, 130);
//   ctx.stroke();

//   // Руки
//   ctx.beginPath();
//   ctx.moveTo(150, 130);
//   ctx.lineTo(90, 170);
//   ctx.moveTo(150, 130);
//   ctx.lineTo(210, 170);
//   ctx.stroke();

//   // Тіло
//   ctx.beginPath();
//   ctx.moveTo(150, 130);
//   ctx.lineTo(150, 230);
//   ctx.stroke();

//   // Ноги
//   ctx.beginPath();
//   ctx.moveTo(150, 230);
//   ctx.lineTo(100, 320);
//   ctx.moveTo(150, 230);
//   ctx.lineTo(200, 320);
//   ctx.stroke();
// // Завдання 5


//ДОДАТКОВЕ ЗАВДАННЯ
  // Небо
  ctx.fillStyle = "pink";
  ctx.fillRect(0, 0, 600, 400);

  // Сонце
  ctx.fillStyle = "yellow";
  ctx.beginPath();
  ctx.arc(80, 80, 30, 0, Math.PI * 2);
  ctx.fill();

  // Промені сонця
  for (let i = 0; i < 8; i++) {
    let angle = i * Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(80, 80);
    ctx.lineTo(
      80 + Math.cos(angle) * 50,
      80 + Math.sin(angle) * 50
    );
    ctx.strokeStyle = "yellow";
    ctx.stroke();
  }

  // Земля
  ctx.fillStyle = "green";
  ctx.fillRect(0, 300, 600, 100);

  // Будинок
  ctx.fillStyle = "brown";
  ctx.fillRect(250, 220, 100, 80);

  // Дах
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.moveTo(240, 220);
  ctx.lineTo(300, 170);
  ctx.lineTo(360, 220);
  ctx.closePath();
  ctx.fill();

  // Вікно
  ctx.fillStyle = "lightblue";
  ctx.fillRect(285, 245, 30, 30);
  ctx.strokeStyle = "black";
  ctx.strokeRect(285, 245, 30, 30);

  ctx.beginPath();
  ctx.moveTo(300, 245);
  ctx.lineTo(300, 275);
  ctx.moveTo(285, 260);
  ctx.lineTo(315, 260);
  ctx.stroke();
//ДОДАТКОВЕ ЗАВДАННЯ