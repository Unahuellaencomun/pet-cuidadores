export function getFotoCuidador(nombre) {
  const seed = encodeURIComponent(nombre.trim().toLowerCase().replace(/\s+/g, '-'));
  const index = (seed.length * 7) % 100;
  const gender = seed.charCodeAt(0) % 2 === 0 ? 'women' : 'men';
  return `https://randomuser.me/api/portraits/med/${gender}/${index}.jpg`;
}

export function getAvatarFallback(nombre) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(nombre)}&background=2563EB&color=fff&size=128&bold=true&rounded=true`;
}
