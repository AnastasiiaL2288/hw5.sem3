let drink = "Чай";

switch (drink) {
    case "Кава":
        console.log("Ви обрали каву");
        break;
    case "Чай":
        console.log("Ви обрали чай");
        break;
    case "Сік":
        console.log("Ви обрали сік");
        break;
    default:
        console.log("Такого напою немає");
}





let day = "Субота";

if (day === "Понеділок" || day === "Вівторок" || day === "Середа" || day === "Четвер" || day === "Пʼятниця") {
    console.log(day + " — робочий день");
} else if (day === "Субота" || day === "Неділя") {
    console.log(day + " — вихідний");
} else {
    console.log("Невірний день тижня");
}





let month = 4;

if (month === 12 || month === 1 || month === 2) {
    console.log("Зима");
} else if (month === 3 || month === 4 || month === 5) {
    console.log("Весна");
} else if (month === 6 || month === 7 || month === 8) {
    console.log("Літо");
} else if (month === 9 || month === 10 || month === 11) {
    console.log("Осінь");
} else {
    console.log("Невірний номер місяця");
}





let color = "жовтий";

switch (color) {
    case "червоний":
        console.log("Стоп");
        break;
    case "зелений":
        console.log("Йти");
        break;
    case "жовтий":
        console.log("Чекати");
        break;
    default:
        console.log("Невідомий колір");
}





let num1 = 10;
let num2 = 0;
let operator = "/";

switch (operator) {
    case "+":
        console.log(num1 + num2);
        break;
    case "-":
        console.log(num1 - num2);
        break;
    case "*":
        console.log(num1 * num2);
        break;
    case "/":
        if (num2 === 0) {
            console.log("Помилка: ділення на нуль!");
        } else {
            console.log(num1 / num2);
        }
        break;
    default:
        console.log("Невірний оператор");
}