// src/authComponents/LoginForm.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../actions';

export const LoginForm = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        
        try {
            const data = await loginUser({ email, password });
            console.log("Login exitoso:", data);
            // Aquí podrías guardar el token en localStorage o Context
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));
            
            navigate('/'); // Redirigir al home
        } catch (err) {
            console.error(err);
            setError("Credenciales inválidas o error en el servidor");
        }
    }

    return (
        <div className="content-center">
            <h2>Iniciar Sesión</h2>
            <form onSubmit={handleSubmit} className="search-container" style={{flexDirection: 'column'}}>
                <input 
                    type="email" 
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input 
                    type="password" 
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Ingresar</button>
            </form>
            {error && <p style={{color: 'red'}}>{error}</p>}
            <button onClick={() => navigate('/register')} style={{marginTop: '10px', background: 'transparent', border: 'none', color: 'white', textDecoration: 'underline'}}>
                ¿No tienes cuenta? Regístrate aquí
            </button>
        </div>
    )
}