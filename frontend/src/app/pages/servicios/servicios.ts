
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ServicioService,
  Servicio,
  ServicioNuevo
} from '../../services/servicio';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.scss'
})
export class Servicios implements OnInit {

  private servicioService = inject(ServicioService);

  servicios: Servicio[] = [];
  mensaje = '';
  error = '';
  cargando = false;

  editando = false;
  idEditar: number | null = null;

  nuevoServicio: ServicioNuevo = {
    nombre: '',
    precio: 0,
    duracion_min: 30
  };

  ngOnInit(): void {
    this.cargarServicios();
  }

  cargarServicios(): void {
    this.cargando = true;
    this.error = '';

    this.servicioService.listar().subscribe({
      next: (datos) => {
        this.servicios = datos;
        this.cargando = false;
      },
      error: (err) => {
        this.error = err.error?.mensaje || 'Error al cargar servicios';
        this.cargando = false;
      }
    });
  }

  guardar(): void {
    this.mensaje = '';
    this.error = '';

    if (!this.nuevoServicio.nombre.trim()) {
      this.error = 'Ingrese el nombre del servicio';
      return;
    }

    if (this.nuevoServicio.precio < 0 ||
        this.nuevoServicio.duracion_min <= 0) {
      this.error = 'Revise el precio y la duración del servicio';
      return;
    }

    const operacion = this.editando && this.idEditar !== null
      ? this.servicioService.actualizar(this.idEditar, this.nuevoServicio)
      : this.servicioService.crear(this.nuevoServicio);

    operacion.subscribe({
      next: (respuesta) => {
        this.mensaje = respuesta?.mensaje ||
          (this.editando ? 'Servicio actualizado correctamente' :
            'Servicio registrado correctamente');

        this.limpiar();
        this.cargarServicios();
      },
      error: (err) => {
        this.error = err.error?.mensaje ||
          'No se pudo guardar el servicio';
      }
    });
  }

  editar(servicio: Servicio): void {
    this.editando = true;
    this.idEditar = servicio.id_servicio;

    this.nuevoServicio = {
      nombre: servicio.nombre,
      precio: Number(servicio.precio),
      duracion_min: servicio.duracion_min
    };

    this.mensaje = '';
    this.error = '';
  }

  desactivar(id: number): void {
    const confirmar = window.confirm(
      '¿Estás seguro de que deseas desactivar este servicio?'
    );

    if (!confirmar) return;

    this.servicioService.desactivar(id).subscribe({
      next: (respuesta) => {
        this.mensaje = respuesta?.mensaje ||
          'Servicio desactivado correctamente';
        this.cargarServicios();
      },
      error: (err) => {
        this.error = err.error?.mensaje ||
          'No se pudo desactivar el servicio';
      }
    });
  }

  limpiar(): void {
    this.editando = false;
    this.idEditar = null;

    this.nuevoServicio = {
      nombre: '',
      precio: 0,
      duracion_min: 30
    };
  }
}
