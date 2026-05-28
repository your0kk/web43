"use strict";
/*
  Самостоятельная работа №1
  Тема: Введение в TypeScript: базовые типы, настройка проекта, преимущества типизации
  Студент: Ушаков Юрий Сергеевич
  Группа: ПР-25.106
*/
console.log("=== 1. Базовые типы ===");
// number - числовой тип данных.
let id = 5;
// string - строковый тип данных.
let company = "Corporation";
// boolean - логический тип данных.
let isPublished = true;
// string[] - массив строк.
let tags = ["TypeScript", "JavaScript"];
// union внутри массива: элемент может быть строкой или числом.
let mixedValues = ["lesson", 43, "typescript"];
// unknown безопаснее any: перед использованием нужно проверить тип.
let unknownValue = "строка с неизвестным типом";
if (typeof unknownValue === "string") {
    console.log(`unknown после проверки типа: ${unknownValue.toUpperCase()}`);
}
// any отключает строгую проверку типа, поэтому использовать его нужно осторожно.
let x = 10;
x = "теперь это строка";
console.log({ id, company, isPublished, tags, mixedValues, x });
console.log("\n=== 2. Интерфейсы, опциональные поля и типы функций ===");
const user = {
    id: 1,
    name: "Anna",
    greet: (message) => console.log(message),
};
console.log(user.age === undefined ? "No age of the user" : user.age);
user.greet("Hello from User.greet()");
const concatValues = (a, b) => {
    return a + " " + b;
};
console.log(concatValues("hello", "world"));
// Функция с типизированными параметрами и типом возвращаемого значения.
function multiply(a, b) {
    return a * b;
}
console.log(`multiply(6, 7) = ${multiply(6, 7)}`);
console.log("\n=== 3. Union: объединение типов ===");
function printId(value) {
    if (typeof value === "string") {
        console.log(`ID is equal to ${value.toUpperCase()}`);
    }
    else {
        console.log(`ID is equal to ${value}`);
    }
}
printId("ID_123");
printId(123);
console.log("\n=== 4. Intersection: склейка двух интерфейсов ===");
function signContract(employee) {
    console.log(`Contract signed by ${employee.name}, email: ${employee.email}, creditScore: ${employee.creditScore}`);
}
signContract({
    name: "Anna",
    creditScore: 800,
    id: 23,
    email: "anna@gmail.com",
});
console.log("\n=== 5. Enum: перечисление ===");
// Enum задает набор именованных констант.
var LoginError;
(function (LoginError) {
    LoginError["Unauthorized"] = "unauthorized";
    LoginError["NoUser"] = "no_user";
    LoginError["WrongCredentials"] = "wrong_credentials";
    LoginError["Internal"] = "internal";
})(LoginError || (LoginError = {}));
function printLoginErrorMessage(error) {
    switch (error) {
        case LoginError.Unauthorized:
            console.log("User not authorized");
            return;
        case LoginError.NoUser:
            console.log("No user was found with that username");
            return;
        case LoginError.WrongCredentials:
            console.log("Wrong credentials");
            return;
        default:
            console.log("Internal error");
            return;
    }
}
printLoginErrorMessage(LoginError.Unauthorized);
printLoginErrorMessage(LoginError.NoUser);
printLoginErrorMessage(LoginError.WrongCredentials);
printLoginErrorMessage(LoginError.Internal);
console.log("\n=== 6. Generics: обобщенные типы ===");
// Generic-класс работает с разными типами данных, сохраняя типобезопасность.
class StorageContainer {
    contents = [];
    addItem(item) {
        this.contents.push(item);
    }
    getItem(index) {
        return this.contents[index];
    }
    getAll() {
        return this.contents;
    }
}
const usernames = new StorageContainer();
usernames.addItem("Anna");
usernames.addItem("Echo BR");
console.log(usernames.getItem(0));
console.log(usernames.getAll());
const friendCounts = new StorageContainer();
friendCounts.addItem(23);
friendCounts.addItem(56);
console.log(friendCounts.getItem(1));
console.log("\n=== 7. Readonly: только для чтения ===");
const emp = {
    employeeId: 1,
    name: "Anna",
    startDate: new Date("2026-01-15"),
    department: "Finance",
};
// Изменять обычное поле можно.
emp.name = "Jessica";
// А readonly-поля изменять нельзя: TypeScript выдаст ошибку на этапе компиляции.
// emp.employeeId = 2;
// emp.startDate = new Date();
console.log(emp);
console.log("\n=== Работа выполнена успешно ===");
