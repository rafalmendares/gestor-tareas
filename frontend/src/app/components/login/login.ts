import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
    selector: 'app-login',
    standalone: false,
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class LoginComponent {

    usuario = '';
    clave = '';
    error = '';

    constructor(
        private authService: AuthService,
        private router: Router
    ) {}

    iniciarSesion(): void {
        if (this.authService.login(this.usuario, this.clave)) {
            this.router.navigate(['/tareas']);
        } else {
            this.error = 'Usuario o contraseña incorrectos';
        }
    }
}