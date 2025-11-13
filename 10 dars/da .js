// 1. Foydalanuvchidan rangni so‘rash
let color = prompt("enter body backgroundColor");

// 2. Foydalanuvchidan matn rangini so‘rash
let textColor = prompt("enter text color");

// 3. Foydalanuvchidan matnni o‘zi
let message = prompt("enter message to display");

// 4. Kirilgan qiymatlar asosida sahifani o‘zgartirish
if (color) document.body.style.backgroundColor = color;
if (textColor) document.body.style.color = textColor;
if (message) document.body.innerHTML = `<h1>${message}</h1>`;
