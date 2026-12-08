import { Component, OnInit, Inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

import { Tarea } from '../../models/tarea';
import { TareasService } from '../../services/tareas.service';
import { AuthService } from '../../core/auth.service';
import { NOTIFICADOR, Notificador } from '../../core/notificador';
import { RegistroBase } from '../../core/registro.service';
import { cargarTareas } from '../../store/tareas.actions';

@Component({
    selector: 'app-tareas',
    standalone: false,
    templateUrl: './tareas.html',
    styleUrl: './tareas.css'
})
export class TareasComponent implements OnInit {

    tareas$: Observable<Tarea[]>;

    titulo = '';
    descripcion = '';
    error = '';

    constructor(
        private tareasService: TareasService,
        private store: Store<{ tareas: Tarea[] }>,
        private authService: AuthService,
        private router: Router,
        @Inject(NOTIFICADOR) private notificador: Notificador,
        private registro: RegistroBase
    ) {
        this.tareas$ = this.store.select('tareas');
    }

    ngOnInit(): void {
        this.tareasService.obtenerTareas().subscribe({
            next: tareas => {
                this.store.dispatch(cargarTareas({ tareas }));
            },
            error: () => {
                this.error = 'No se pudieron cargar las tareas del servidor';
            }
        });
    }

    agregarTarea(): void {
        if (!this.titulo.trim() || !this.descripcion.trim()) {
            this.error = 'Completa todos los campos';
            return;
        }

        this.tareasService.agregarTarea({
            titulo: this.titulo,
            descripcion: this.descripcion
        }).subscribe({
            next: () => {
                this.notificador.notificar('Tarea agregada correctamente');
                this.registro.registrar('Se agregó una nueva tarea');

                this.titulo = '';
                this.descripcion = '';
                this.error = '';
            },
            error: () => {
                this.error = 'No se pudo agregar la tarea';
            }
        });
    }

    cerrarSesion(): void {
        this.authService.cerrarSesion();
        this.router.navigate(['/login']);
    }
}