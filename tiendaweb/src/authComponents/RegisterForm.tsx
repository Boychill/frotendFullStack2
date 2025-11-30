// src/authComponents/RegisterForm.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../actions';

export const RegisterForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            const data = await registerUser(formData);
            console.log("Registro exitoso:", data);
            // Guardar sesión y redirigir
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));
            navigate('/');
        } catch (err) {
            console.error(err);
            setError("Error al registrar. Verifique los datos.");
        }
    }

    return (
        <div className="content-center">
            <h2>Crear Cuenta</h2>
            <form onSubmit={handleSubmit} className="search-container" style={{flexDirection: 'column'}}>
                <input 
                    name="firstName"
                    type="text" 
                    placeholder="Nombre"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                />
                <input 
                    name="lastName"
                    type="text" 
                    placeholder="Apellido"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                />
                <input 
                    name="email"
                    type="email" 
                    placeholder="Correo electrónico"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input 
                    name="password"
                    type="password" 
                    placeholder="Contraseña"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Registrarse</button>
            </form>
            {error && <p style={{color: 'red'}}>{error}</p>}
            <button onClick={() => navigate('/login')} style={{marginTop: '10px', background: 'transparent', border: 'none', color: 'white', textDecoration: 'underline'}}>
                ¿Ya tienes cuenta? Inicia sesión
            </button>
        </div>
    )
}