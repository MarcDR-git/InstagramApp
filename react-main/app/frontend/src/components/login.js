document.addEventListener('DOMContentLoaded', function() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorDiv = document.querySelector('.error_logs');
    const loginBtn = document.getElementById('loginBtn');

    loginBtn.addEventListener('click', function() {
        errorDiv.textContent = '';

        function shakeInput(input) {
            input.classList.add('shake');
            setTimeout(() => input.classList.remove('shake'), 300);
            input.focus();
        }

        // Validar username
        if (!usernameInput.value.trim()) {
            errorDiv.textContent = 'El campo "username" no puede estar vacío.';
            errorDiv.style.color = 'red';
            shakeInput(usernameInput);
            return;
        }

        // Validar password
        if (!passwordInput.value) {
            errorDiv.textContent = 'El campo "password" no puede estar vacío.';
            errorDiv.style.color = 'red';
            shakeInput(passwordInput);
            return;
        }

        // Login simulado
        const loginData = {
            username: usernameInput.value,
            password: passwordInput.value
        };

        console.log('Login:', loginData);
        alert('Login exitoso');

        // Limpiar formulario
        usernameInput.value = '';
        passwordInput.value = '';
    });
});
