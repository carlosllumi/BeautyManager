
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Empleado {
  id_empleado: number;
  id_usuario: number;
  especialidad: string;
  activo: boolean;
}

export interface EmpleadoNuevo {
  id_usuario: number;
  especialidad: string;
}

export interface UsuarioEstilista {
  id_usuario: number;
  nombre: string;
  correo: string;
}

export interface EstilistaNuevo {
  nombre: string;
  correo: string;
  clave: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/empleados';

  private usuariosUrl = 'http://localhost:3000/api/usuarios/estilistas';

  listar(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.apiUrl);
  }

  listarEstilistas(): Observable<UsuarioEstilista[]> {
    return this.http.get<UsuarioEstilista[]>(this.usuariosUrl);
  }

  crear(datos: EmpleadoNuevo): Observable<any> {
    return this.http.post(this.apiUrl, datos);
  }

  actualizar(id: number, datos: EmpleadoNuevo): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, datos);
  }

  desactivar(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/desactivar`, {});
  }

  registrarEstilista(datos: EstilistaNuevo): Observable<any> {
    return this.http.post('http://localhost:3000/api/usuarios/estilistas', datos);
  }
}
