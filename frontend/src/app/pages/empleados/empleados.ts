
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  EmpleadoService,
  Empleado,
  EmpleadoNuevo,
  UsuarioEstilista,
  EstilistaNuevo
} from '../../services/empleado';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empleados.html',
  styleUrl: './empleados.scss'
})
export class Empleados implements OnInit {

  private empleadoService = inject(EmpleadoService);

  empleados: Empleado[] = [];
  usuarios: UsuarioEstilista[] = [];

  mensaje = '';
  error = '';
  cargando = false;

  mostrarRegistroEstilista = false;
  editando = false;
  idEditar: number | null = null;

  nuevoEstilista: EstilistaNuevo = {
    nombre: '',
    correo: '',
    clave: ''
  };

  nuevoEmpleado: EmpleadoNuevo = {
    id_usuario: 0,
    especialidad: ''
  };

  ngOnInit(): void {
    this.cargarUsuarios();
    this.cargarEmpleados();
  }

  // Registrar usuario estilista
  registrarEstilista(): void {
    this.mensaje = '';
    this.error = '';

    if (
      !this.nuevoEstilista.nombre.trim() ||
      !this.nuevoEstilista.correo.trim() ||
      !this.nuevoEstilista.clave
    ) {
      this.error = 'Completa todos los campos del estilista';
      return;
    }

    if (this.nuevoEstilista.clave.length < 8) {
      this.error = 'La contraseña debe tener mínimo 8 caracteres';
      return;
    }

    this.empleadoService.registrarEstilista(
      this.nuevoEstilista
    ).subscribe({
      next: (respuesta) => {
        this.mensaje = respuesta.mensaje ||
          'Estilista registrado correctamente';

        this.nuevoEstilista = {
          nombre: '',
          correo: '',
          clave: ''
        };

        this.mostrarRegistroEstilista = false;
        this.cargarUsuarios();
      },
      error: (err) => {
        this.error = err.error?.mensaje ||
          'Error al registrar estilista';
      }
    });
  }

  // Consultar usuarios estilistas
  cargarUsuarios(): void {
    this.empleadoService.listarEstilistas().subscribe({
      next: (datos) => {
        this.usuarios = datos;
      },
      error: () => {
        this.error = 'Error al cargar usuarios estilistas';
      }
    });
  }

  // Consultar empleados
  cargarEmpleados(): void {
    this.cargando = true;

    this.empleadoService.listar().subscribe({
      next: (datos) => {
        this.empleados = datos;
        this.cargando = false;
      },
      error: () => {
        this.error = 'Error al cargar empleados';
        this.cargando = false;
      }
    });
  }

  obtenerNombreUsuario(id: number): string {
    const usuario = this.usuarios.find(
      u => u.id_usuario === id
    );

    return usuario ? usuario.nombre : `Usuario #${id}`;
  }

  // Registrar o actualizar empleado
  guardarEmpleado(): void {
    this.mensaje = '';
    this.error = '';

    if (!this.nuevoEmpleado.id_usuario) {
      this.error = 'Debes seleccionar un usuario estilista';
      return;
    }

    if (!this.nuevoEmpleado.especialidad.trim()) {
      this.error = 'Debes ingresar una especialidad';
      return;
    }

    const operacion =
      this.editando && this.idEditar !== null
        ? this.empleadoService.actualizar(
            this.idEditar,
            this.nuevoEmpleado
          )
        : this.empleadoService.crear(this.nuevoEmpleado);

    operacion.subscribe({
      next: (respuesta) => {
        this.mensaje = respuesta?.mensaje ||
          'Empleado guardado correctamente';

        this.limpiar();
        this.cargarEmpleados();
        this.cargarUsuarios();
      },
      error: (err) => {
        this.error = err.error?.mensaje ||
          'No se pudo guardar el empleado';
      }
    });
  }

  editar(empleado: Empleado): void {
    this.editando = true;
    this.idEditar = empleado.id_empleado;

    this.nuevoEmpleado = {
      id_usuario: empleado.id_usuario,
      especialidad: empleado.especialidad
    };

    this.mensaje = '';
    this.error = '';
  }

  desactivar(id: number): void {
    if (!window.confirm('¿Deseas desactivar este empleado?')) {
      return;
    }

    this.empleadoService.desactivar(id).subscribe({
      next: (respuesta) => {
        this.mensaje = respuesta?.mensaje ||
          'Empleado desactivado correctamente';

        this.cargarEmpleados();
      },
      error: (err) => {
        this.error = err.error?.mensaje ||
          'No se pudo desactivar el empleado';
      }
    });
  }

  limpiar(): void {
    this.editando = false;
    this.idEditar = null;

    this.nuevoEmpleado = {
      id_usuario: 0,
      especialidad: ''
    };
  }
}
