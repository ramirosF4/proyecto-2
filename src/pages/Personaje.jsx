import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import Error from './Error';

const DetallePersonaje = () => {
  const { id } = useParams();
  const [personaje, setPersonaje] = useState(null);
  const [noEncontrado, setNoEncontrado] = useState(false);

  useEffect(() => {
    if (!id) return;

    setNoEncontrado(false);

    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('Personaje no encontrado');
        }
        return respuesta.json();
      })
      .then((respuestaJSON) => {
        setPersonaje(respuestaJSON);
      })
      .catch((err) => {
        console.log(err);
        setNoEncontrado(true);
      });

  }, [id]);

  if (noEncontrado) {
    return <Error />;
  }

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg border-0 rounded-4" style={{ maxWidth: '400px' }}>
        <img  src={personaje?.image}  className="card-img-top rounded-top-4"  alt={personaje?.name}/>
        <div className="card-body text-center p-4">
          <span className="badge bg-primary mb-2">ID #{personaje?.id}</span>
          <h2 className="card-title fw-bold">{personaje?.name}</h2>
          <p className="text-muted mb-1"><strong>Estado:</strong> {personaje?.status}</p>
          <p className="text-muted mb-1"><strong>Especie:</strong> {personaje?.species}</p>
          <p className="text-muted mb-4"><strong>Origen:</strong> {personaje?.origin?.name}</p>
          <NavLink to="/" className="btn btn-outline-primary rounded-pill w-100">
            <i className="fas fa-arrow-left me-2"></i>
            Volver
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default DetallePersonaje;