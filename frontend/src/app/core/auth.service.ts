import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    login(usuario: string, clave: string): boolean {
        if (usuario === 'admin' && clave === '1234') {
            sessionStorage.setItem('sesionIniciada', 'true');
            return true;
        }

        return false;
    }

    estaAutenticado(): boolean {
        return sessionStorage.getItem('sesionIniciada') === 'true';
    }

    cerrarSesion(): void {
        sessionStorage.removeItem('sesionIniciada');
    }
}