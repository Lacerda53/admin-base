function generateLocationLink(address: string) {
  const addressEncoded = encodeURIComponent(address + "Jacundá, PA, Brasil");
  return `https://www.google.com/maps/search/?api=1&query=${addressEncoded}`;
}
