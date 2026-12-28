// Qué parte del día es según el reloj del equipo: el inicio cambia de paisaje con la hora.
/** 'dia' de 7:00 a 17:59, 'tarde' de 18:00 a 20:59 y 'noche' el resto. */
export function momentoDelDia(fecha = new Date()) {
  const hora = fecha.getHours();
  if (hora >= 7 && hora < 18) return 'dia';
  if (hora >= 18 && hora < 21) return 'tarde';
  return 'noche';
}
