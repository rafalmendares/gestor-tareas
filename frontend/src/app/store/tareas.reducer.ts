import { createReducer, on } from '@ngrx/store';
import { Tarea } from '../models/tarea';
import { agregarTarea, cargarTareas } from './tareas.actions';

export const estadoInicial: Tarea[] = [];

export const tareasReducer = createReducer(
    estadoInicial,

    on(cargarTareas, (estado, { tareas }) => tareas),

    on(agregarTarea, (estado, { tarea }) => [
        ...estado,
        tarea
    ])
);