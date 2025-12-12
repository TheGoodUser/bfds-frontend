import { authState } from '../conn/api.js';

export async function checkAuthState() {
    try {
        const response = await authState();
        const data = await response.json();

        if (response.ok && data.ok) {
            return {
                isAuthenticated: true,
                user: data
            };
        } else {
            return {
                isAuthenticated: false,
                user: null
            };
        }
    } catch (error) {
        console.error('Auth check failed:', error);
        return {
            isAuthenticated: false,
            user: null
        };
    }
}

// Protect dashboard pages - add this to dashboard pages
export async function requireAuth() {
    const authData = await checkAuthState();

    if (!authData.isAuthenticated) {
        // Redirect to login if not authenticated
        window.location.href = "../index.html";
        return null;
    }

    return authData.user;
}