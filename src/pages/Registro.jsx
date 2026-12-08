import React from 'react';
import { NavLink } from 'react-router-dom';

const Registro = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 py-4">
      <div className="card shadow-lg border-0 rounded-4 p-4 p-md-5 w-100" >
        <div className="card-body">
          <div className="text-center mb-4">
            <div className="text-primary mb-2">
              <i className="fas fa-user-plus fa-4x"></i>
            </div>
            <h2 className="fw-bold text-dark">Crear Cuenta</h2>
            <p className="text-muted small">Completa tus datos para registrarte</p>
          </div>

          <form>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="registroInputNombre" className="form-label fw-semibold"> Nombre </label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <i className="fas fa-user text-muted"></i>
                  </span>
                  <input type="text" className="form-control border-start-0 ps-0" id="registroInputNombre" placeholder="Tu nombre" />
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="registroInputApellido" className="form-label fw-semibold"> Apellido </label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <i className="fas fa-user-tag text-muted"></i>
                  </span>
                  <input type="text" className="form-control border-start-0 ps-0" id="registroInputApellido" placeholder="Tu apellido" />
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="registroInputUsuario" className="form-label fw-semibold"> Usuario </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="fas fa-at text-muted"></i>
                </span>
                <input type="text" className="form-control border-start-0 ps-0" id="registroInputUsuario" placeholder="nombre_usuario"
                />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="registroInputEmail" className="form-label fw-semibold"> Correo electrónico </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="fas fa-envelope text-muted"></i>
                </span>
                <input type="email" className="form-control border-start-0 ps-0" id="registroInputEmail" placeholder="ejemplo@correo.com" />
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="registroInputPassword" className="form-label fw-semibold"> Contraseña </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="fas fa-lock text-muted"></i>
                </span>
                <input type="password" className="form-control border-start-0 ps-0" id="registroInputPassword" placeholder="••••••••" />
              </div>
            </div>
            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                <i className="fas fa-check-circle me-2"></i>
                Registrarse
              </button>
              <button type="reset" className="btn btn-outline-secondary rounded-pill">
                <i className="fas fa-eraser me-2"></i>
                Limpiar
              </button>
            </div>
          </form>
          <hr className="my-4 text-muted" />
          <div className="d-flex justify-content-between gap-2">
            <NavLink to="/" className="btn btn-light border flex-fill rounded-pill">
              <i className="fas fa-home me-2 text-primary"></i>
              Inicio
            </NavLink>
            <NavLink to="/login" className="btn btn-outline-primary flex-fill rounded-pill">
              <i className="fas fa-sign-in-alt me-2"></i>
              Iniciar Sesión
            </NavLink>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Registro;