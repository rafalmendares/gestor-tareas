import { Injectable } from '@angular/core';

@Injectable()
export class RegistroServicio {

    registrar(mensaje: string): void {
        console.log('Registro:', mensaje);
    }
}

export abstract class RegistroBase {
    abstract registrar(mensaje: string): void;
}