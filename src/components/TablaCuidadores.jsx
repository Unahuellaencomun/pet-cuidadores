import { useState } from 'react';
import { getFotoCuidador, getAvatarFallback } from '../services/fotosService';
import './TablaCuidadores.css';

const MASCOTAS_ICONS = ['🐶', '🐱', '🐾', '🦮', '🐩'];

function iconMascota(index) {
  return MASCOTAS_ICONS[index % MASCOTAS_ICONS.length];
}

function CardCuidador({ cuidador, index }) {
  const [imgError, setImgError] = useState(false);
  const fotoUrl    = getFotoCuidador(cuidador.nombre);
  const fallbackUrl = getAvatarFallback(cuidador.nombre);

  return (
    <article className="card-cuidador">
      <div className="card-foto-wrapper">
        <img
          className="card-foto"
          src={imgError ? fallbackUrl : fotoUrl}
          alt={`Foto de ${cuidador.nombre}`}
          onError={() => setImgError(true)}
        />
        <span className="card-mascota-icon" aria-hidden="true">
          {iconMascota(index)}
        </span>
      </div>

      <div className="card-body">
        <h3 className="card-nombre">{cuidador.nombre}</h3>

        <div className="card-tags">
          <span className="tag tag-ciudad">📍 {cuidador.ciudad}</span>
          <span className="tag tag-edad">🎂 {cuidador.edad} años</span>
          {cuidador.experiencia && (
            <span className="tag tag-exp">⭐ {cuidador.experiencia}</span>
          )}
        </div>

        <div className="card-info">
          {cuidador.disponibilidad && (
            <div className="card-info-row">
              <span className="info-icon">🕐</span>
              <span>{cuidador.disponibilidad}</span>
            </div>
          )}
          {cuidador.servicios && (
            <div className="card-info-row">
              <span className="info-icon">🛎️</span>
              <span>{cuidador.servicios}</span>
            </div>
          )}
          {cuidador.espacioCuidado && (
            <div className="card-info-row">
              <span className="info-icon">🏠</span>
              <span>{cuidador.espacioCuidado}</span>
            </div>
          )}
          {cuidador.celular && (
            <div className="card-info-row">
              <span className="info-icon">📞</span>
              <span>{cuidador.celular}</span>
            </div>
          )}
        </div>

        {(cuidador.tamañosAceptados || cuidador.nivelActividad) && (
          <div className="card-perros">
            <p className="card-perros-title">🦮 Perros que acepta</p>
            <div className="card-tags">
              {cuidador.tamañosAceptados && (
                <span className="tag tag-tamaño">📏 {cuidador.tamañosAceptados}</span>
              )}
              {cuidador.nivelActividad && (
                <span className="tag tag-actividad">⚡ Actividad {cuidador.nivelActividad}</span>
              )}
            </div>
          </div>
        )}

        <a
          className="btn-contactar"
          href={`https://wa.me/57${cuidador.celular.replace(/\D/g, '')}`}
          target="_blank"
          rel="noreferrer"
          aria-label={`Contactar a ${cuidador.nombre} por WhatsApp`}
        >
          Contactar por WhatsApp
        </a>
      </div>
    </article>
  );
}

export default function TablaCuidadores({ cuidadores }) {
  if (!cuidadores || cuidadores.length === 0) {
    return (
      <div className="sin-resultados">
        <span className="sin-resultados-icon">🐾</span>
        <p>No encontramos cuidadores con ese filtro.</p>
        <p className="sin-resultados-hint">Intenta con otra combinación de filtros.</p>
      </div>
    );
  }

  return (
    <div className="cards-grid">
      {cuidadores.map((c, index) => (
        <CardCuidador key={c.id || index} cuidador={c} index={index} />
      ))}
    </div>
  );
}
