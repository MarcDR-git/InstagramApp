document.addEventListener('DOMContentLoaded', function() {
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const errorDiv = document.querySelector('.error_logs');
    const registerBtn = document.getElementById('registerBtn');

    registerBtn.addEventListener('click', function() {
        errorDiv.textContent = ''; // Limpiar errores anteriores

        // Función para aplicar shake
        function shakeInput(input) {
            input.classList.add('shake');
            setTimeout(() => input.classList.remove('shake'), 300);
            input.focus();
        }

        // Validar username
        if (!usernameInput.value.trim()) {
            errorDiv.textContent = 'El campo username no puede estar vacío.';
            errorDiv.style.color = 'red';
            shakeInput(usernameInput);
            return;
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            errorDiv.textContent = 'El formato de email no es correcto.';
            errorDiv.style.color = 'red';
            shakeInput(emailInput);
            return;
        }

        // Validar si las contraseñas están vacías
        if (!passwordInput.value) {
            errorDiv.textContent = 'La contraseña no puede estar vacía.';
            errorDiv.style.color = 'red';
            shakeInput(passwordInput);
            return;
        }

        if (!confirmPasswordInput.value) {
            errorDiv.textContent = 'La confirmación de contraseña no puede estar vacía.';
            errorDiv.style.color = 'red';
            shakeInput(confirmPasswordInput);
            return;
        }

        // Validar que las contraseñas coincidan
        if (passwordInput.value !== confirmPasswordInput.value) {
            errorDiv.textContent = 'Las contraseñas no coinciden.';
            errorDiv.style.color = 'red';
            shakeInput(passwordInput);
            shakeInput(confirmPasswordInput);
            return;
        }

        // Si pasa todas las validaciones, guardamos los datos
        const userData = {
            username: usernameInput.value,
            email: emailInput.value,
            password: passwordInput.value
        };

        console.log('Usuario registrado:', userData);
        alert('Registro exitoso');

        // Limpiar formulario
        usernameInput.value = '';
        emailInput.value = '';
        passwordInput.value = '';
        confirmPasswordInput.value = '';
    });
});

