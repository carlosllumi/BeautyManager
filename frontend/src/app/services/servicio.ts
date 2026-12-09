
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Servicio {
  id_servicio: number;
  nombre: string;
  precio: number;
  duracion_min: number;
  activo: boolean;
}

export interface ServicioNuevo {
  nombre: string;
  precio: number;
  duracion_min: number;
}

@Injectable({
  providedIn: 'root'
})
export class ServicioService {

  private http = inject(HttpClient);

  // Backend local
  private apiUrl = 'http://localhost:3000/api/servicios';

  listar(): Observable<Servicio[]> {
    return this.http.get<Servicio[]>(this.apiUrl);
  }

  crear(datos: ServicioNuevo): Observable<any> {
    return this.http.post(this.apiUrl, datos);
  }

  actualizar(id: number, datos: ServicioNuevo): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, datos);
  }

  desactivar(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/desactivar`, {});
  }
}
