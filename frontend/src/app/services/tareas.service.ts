import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Store } from '@ngrx/store';

import { Tarea } from '../models/tarea';
import { AppDatabase } from '../database/app.database';
import { agregarTarea } from '../store/tareas.actions';
import { APP_CONFIG, AppConfig } from '../core/app-config';

@Injectable({
    providedIn: 'root'
})
export class TareasService {

    private apiUrl: string;

    constructor(
        private http: HttpClient,
        private store: Store<{ tareas: Tarea[] }>,
        private database: AppDatabase,
        @Inject(APP_CONFIG) private config: AppConfig
    ) {
        this.apiUrl = this.config.apiUrl + '/tareas';
    }

    obtenerTareas(): Observable<Tarea[]> {
        return this.http.get<Tarea[]>(this.apiUrl);
    }

    agregarTarea(tarea: Omit<Tarea, 'id' | 'completada'>): Observable<any> {
        return this.http.post<any>(this.apiUrl, tarea).pipe(
            tap(respuesta => {
                const nuevaTarea = respuesta.tarea as Tarea;

                this.store.dispatch(agregarTarea({ tarea: nuevaTarea }));

                this.database.tareas.put(nuevaTarea).catch(error => {
                    console.error('Error al guardar en IndexedDB:', error);
                });
            })
        );
    }
}