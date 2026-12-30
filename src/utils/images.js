const MAX_SIDE = 1600;

// Réduit une photo avant l'envoi : moins de données mobiles consommées.
// Le nouveau fichier ne contient plus les métadonnées d'origine, dont la position GPS.
export async function shrinkImage(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error(`« ${file.name} » n’est pas une image lisible par ce navigateur.`);
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext('2d');
  // Le JPEG n'a pas de transparence : fond blanc au lieu de noir.
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  if (!blob) throw new Error(`« ${file.name} » n’a pas pu être préparée.`);
  return blob;
}
