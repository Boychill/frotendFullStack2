import type { LoginRequest, RegisterRequest, AuthResponse } from '../interfaces/auth.interfaces';

// NOTA: Ya no ponemos "http://localhost:8080", el proxy de vite lo maneja
const API_URL = '/api/auth'; 

export const loginUser = async (credentials: LoginRequest): Promise<AuthResponse> => {
    
    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
    });

    if (!response.ok) {
        // Intentamos leer el mensaje de error del backend si existe
        const errorBody = await response.text(); 
        throw new Error(errorBody || `Error al iniciar sesión: ${response.status}`);
    }

    const data: AuthResponse = await response.json();
    return data;
}

export const registerUser = async (userData: RegisterRequest): Promise<AuthResponse> => {

    const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    });

    if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(errorBody || `Error al registrar usuario: ${response.status}`);
    }

    const data: AuthResponse = await response.json();
    return data;
}