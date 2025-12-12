import { requireAuth } from '../router/appRouter.js';
import { logout } from '../conn/api.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Protect this page - redirect if not authenticated
    const user = await requireAuth();

    if (user) {
        console.log('Welcome:', user.username);
        // Display user info
        document.querySelector('.username')?.textContent = user.username;
    }

    // Logout handler
    const logoutBtn = document.querySelector('#logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            try {
                await logout();
                window.location.href = "../index.html";
            } catch (error) {
                console.error('Logout failed:', error);
            }
        });
    }
});