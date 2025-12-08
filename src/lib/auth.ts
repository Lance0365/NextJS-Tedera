export const TOKEN_KEY = "access_token";

export function saveToken(token: string) {

    if (typeof window !== "undefined") {
        localStorage.setItem(TOKEN_KEY, token);
    }
}

export function getUser() {
    if (typeof window === "undefined") return null;
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
}


export function getToken(): string | null {

    if (typeof window !== "undefined") {
        return localStorage.getItem(TOKEN_KEY);
    }

    return null;
}

export function logoutUser() {

    if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
}