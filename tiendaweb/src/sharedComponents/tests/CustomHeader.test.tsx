import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CustomHeader } from '../CustomHeader';

describe('CustomHeader Component', () => {
    
    it('debería renderizar el título correctamente', () => {
        render(<CustomHeader title="Hola Mundo" />);
        
        // Verificamos que el texto esté en el documento
        const titleElement = screen.getByText('Hola Mundo');
        expect(titleElement).toBeInTheDocument();
        
        // Verificamos que sea un H1
        expect(titleElement.tagName).toBe('H1');
    });

    it('debería renderizar el texto opcional si se provee', () => {
        render(<CustomHeader title="Titulo" text="Subtitulo de prueba" />);
        
        const subtitle = screen.getByText('Subtitulo de prueba');
        expect(subtitle).toBeInTheDocument();
    });

    it('NO debería renderizar el párrafo si no hay texto opcional', () => {
        const { container } = render(<CustomHeader title="Solo Titulo" />);
        
        // Buscamos etiquetas <p> dentro del componente
        const paragraphs = container.querySelectorAll('p');
        expect(paragraphs.length).toBe(0);
    });
});