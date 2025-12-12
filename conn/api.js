// const URL = "http://192.168.29.42"
// const PORT = 8080

const URL = "https://bfds-backend.onrender.com"

export async function login(email, password) {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/x-www-form-urlencoded");

    const urlencoded = new URLSearchParams();
    urlencoded.append("email", email);
    urlencoded.append("password", password);

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: urlencoded,
        redirect: "follow",
        credentials: "include",
    };

    const response = await fetch(`${URL}/login/`, requestOptions);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || data.message || 'Login failed');
    }

    return data;
}

export async function logout() {
    const requestOptions = {
        method: "POST",
        credentials: "include"
    };



    const response = await fetch(`${URL}/logout`, requestOptions);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || data.message || 'Logout failed');
    }

    return data;
}

export async function authState() {
    const requestOptions = {
        method: "GET",
        credentials: "include",
    };

    const response = await fetch(`${URL}/protected/`, requestOptions);
    return response;
}
