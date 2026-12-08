
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Cliente {
  id_cliente: number;
  nombre: string;
  telefono: string;
  id_usuario?: number | null;
}

export interface ClienteNuevo {
  nombre: string;
  telefono: string;
  id_usuario: number | null;
}

export interface Usuario {
  id_usuario: number;
  nombre: string;
  correo: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  private http = inject(HttpClient);

  private apiUrl =
    'https://beautymanager-backend.vercel.app/api/clientes';

  private usuariosApiUrl =
    'https://beautymanager-backend.vercel.app/api/usuarios/clientes';

  listarClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.apiUrl);
  }

  listarUsuariosClientes(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.usuariosApiUrl);
  }

  crearCliente(cliente: ClienteNuevo): Observable<unknown> {
    return this.http.post(this.apiUrl, cliente);
  }

  actualizarCliente(
    id: number,
    cliente: ClienteNuevo
  ): Observable<unknown> {
    return this.http.put(`${this.apiUrl}/${id}`, cliente);
  }

  eliminarCliente(id: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
