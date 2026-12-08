import { createAction, props } from '@ngrx/store';
import { Tarea } from '../models/tarea';

export const agregarTarea = createAction(
    '[Tareas] Agregar tarea',
    props<{ tarea: Tarea }>()
);

export const cargarTareas = createAction(
    '[Tareas] Cargar tareas',
    props<{ tareas: Tarea[] }>()
);