function validateFullName() {
    const input = document.getElementById('fullName');
    const status = document.getElementById('fullNameStatus');
    const value = input.value.trim();
    if (!value) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Поле для ввода пустует';
        return false;
    }
    const words = value.split(' ').filter(word => word.length > 0);
    if (words.length !== 2) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Про пробел не забудь';
        return false;
    }
    if (words[0].length < 2 || words[1].length < 2) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Имя и фамилия должны быть не короче 2 символов';
        return false;
    }
    const nameRegex = /^[A-Za-zА-Яа-яЁё\-]+$/;
    if (!nameRegex.test(words[0]) || !nameRegex.test(words[1])) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Используй только буквы, пробелы и дефисы';
        return false;
    }
    input.className = 'valid';
    status.className = 'status';
    status.textContent = 'Фамилия и имя введены правильно (Возможно)';
    return true;
}
function validateLogin() {
    const input = document.getElementById('login');
    const status = document.getElementById('loginStatus');
    const value = input.value.trim();
    if (!value) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Поле для ввода пустует';
        return false;
    }
    if (value.length < 2 || value.length > 20) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Логин должен быть от 2 до 20 символов';
        return false;
    }
    const loginRegex = /^[A-Za-z0-9]+$/;
    if (!loginRegex.test(value)) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Используй только латинские буквы и цифры';
        return false;
    }  
    input.className = 'valid';
    status.className = 'status';
    status.textContent = 'Похоже на логин';
    return true;
}
function validateOrderCode() {
    const input = document.getElementById('orderCode');
    const status = document.getElementById('orderCodeStatus');
    const value = input.value.trim(); 
    if (!value) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Поле для ввода пустует';
        return false;
    }
    const orderCodeRegex = /^\d{16}$/;
    if (!orderCodeRegex.test(value)) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Код заказа содержит ровно 16 цифр (без букв и прочих символов)';
        return false;
    }     
    input.className = 'valid';
    status.className = 'status';
    status.textContent = 'Код заказа правильный';
    return true;
}
function validatePassword() {
    const input = document.getElementById('password');
    const status = document.getElementById('passwordStatus');
    const value = input.value;  
    if (!value) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Поле для ввода пустует';
        return false;
    }

    if (value.length < 4) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Пароль содержит минимум 4 символа';
        return false;
    }
            
    input.className = 'valid';
    status.className = 'status';
    status.textContent = 'Пароль правильный';
    return true;
}
function validateConfirmPassword() {
    const input = document.getElementById('confirmPassword');
    const passwordInput = document.getElementById('password');
    const status = document.getElementById('confirmPasswordStatus');
    const value = input.value;
    const passwordValue = passwordInput.value; 
    if (!value) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Поле для ввода пустует';
        return false;
    } 
    if (value !== passwordValue) {
        input.className = 'invalid';
        status.className = 'error';
        status.textContent = 'Пароли не совпадают';
        return false;
    }
    input.className = 'valid';
    status.className = 'status';
    status.textContent = 'Пароли совпадают';
    return true;
}
function getRandomDeliveryDays() {
    return Math.floor(Math.random() * 366);
}
function submitForm() {
    const validations = [validateFullName(), validateLogin(), validateOrderCode(), validatePassword(), validateConfirmPassword()];
    if (validations.every(v => v)) {
        displayOrderResult();
    } else {
        alert('Что-то неправильно :/');
    }
}
function displayOrderResult() {
    const deliveryDays = getRandomDeliveryDays();
    const fullName = document.getElementById('fullName').value;
    const login = document.getElementById('login').value;
    const orderCode = document.getElementById('orderCode').value;
    const message = `Заказ отправлен пользователю: "${login}", "${fullName}", номер заказа "${orderCode}".\nЗаказ будет доставлен через ${deliveryDays} день/дня/дней.`;
    alert(message);
}
function changeInputBackground(inputElement) {
    const colors = ['#ff9292ff', '#97ff97ff', '#9d9dffff', '#ffff8dff', '#ff90ffff', '#82fffdff', '#bd91ffff', '#ffffffff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    inputElement.style.backgroundColor = randomColor;
}
function toggleForm() {
    const form = document.querySelector('.header4');
    if (form.style.display === 'none') {
        form.style.display = 'block';
    } else {
        form.style.display = 'none';
    }
}