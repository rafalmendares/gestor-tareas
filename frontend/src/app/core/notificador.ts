import { InjectionToken } from '@angular/core';

export interface Notificador {
    notificar(mensaje: string): void;
}

export const NOTIFICADOR = new InjectionToken<Notificador>('NOTIFICADOR');

export class NotificadorConsola implements Notificador {

    notificar(mensaje: string): void {
        console.log('Notificación:', mensaje);
    }
}