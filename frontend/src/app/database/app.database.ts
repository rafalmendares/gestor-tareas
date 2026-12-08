import Dexie, { Table } from 'dexie';
import { Injectable } from '@angular/core';
import { Tarea } from '../models/tarea';

@Injectable({
    providedIn: 'root'
})
export class AppDatabase extends Dexie {

    tareas!: Table<Tarea, number>;

    constructor() {
        super('GestorTareasDB');

        this.version(1).stores({
            tareas: 'id, titulo, completada'
        });
    }
}