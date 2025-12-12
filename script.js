import { login } from './conn/api.js';
import { checkAuthState } from './router/appRouter.js';

const loginForm = document.querySelector('form');
const errorMessage = document.querySelector(".error-message");
const submitButton = loginForm?.querySelector('button[type="submit"]');

document.addEventListener('DOMContentLoaded', async () => {
    // Check if user is already logged in
    await checkAndRedirect();

    loginForm.onsubmit = async (e) => {
        e.preventDefault();

        // Clear previous errors
        errorMessage.style.display = 'none';

        // Disable button to prevent double submission
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'Logging in...';
        }

        const email = loginForm.email.value.trim();
        const password = loginForm.password.value.trim();

        try {
            const result = await login(email, password);

            if (result.ok) {
                console.log('LOGIN SUCCESS');
                // Redirect to dashboard
                window.location.href = "./dashboard/index.html";
            }
        } catch (error) {
            // Show error message
            errorMessage.textContent = error.message || 'Login failed. Please try again.';
            errorMessage.style.display = 'block';
            console.error(`[LOGIN FAIL]: ${error}`);

            // Re-enable button
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = 'Login';
            }
        }
    };
});

// Check if user is already authenticated and redirect
async function checkAndRedirect() {
    try {
        const response = await authState();
        if (response.ok) {
            // User is already logged in, redirect to dashboard
            window.location.href = "./dashboard/index.html";
        }
    } catch (error) {
        // User not logged in, stay on login page
        console.log('Not authenticated');
    }
}
