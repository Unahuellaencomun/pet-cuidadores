/**
 * Ordena cuidadores según cuántos criterios del propietario cumplen.
 * Recibe la lista ya filtrada y los criterios usados para buscar.
 * Retorna la lista ordenada de mayor a menor puntaje.
 */
export function priorizarCuidadores(cuidadores, criterios) {
  const { ciudad, disponibilidad, tamaño, actividad } = criterios;

  const puntuados = cuidadores.map((c) => {
    let puntaje = 0;

    if (ciudad        && c.ciudad.toLowerCase().includes(ciudad.toLowerCase()))         puntaje += 3;
    if (disponibilidad && c.disponibilidad === disponibilidad)                           puntaje += 2;
    if (tamaño        && (c.tamañosAceptados === tamaño || c.tamañosAceptados === 'Todos los tamaños')) puntaje += 3;
    if (actividad     && c.nivelActividad === actividad)                                 puntaje += 2;

    if (c.experiencia === '3 a 5 años' || c.experiencia === 'Más de 5 años') puntaje += 1;
    if (c.espacioCuidado === 'Casa con jardín' || c.espacioCuidado === 'Finca')          puntaje += 1;

    return { ...c, puntaje };
  });

  return puntuados.sort((a, b) => b.puntaje - a.puntaje);
}
