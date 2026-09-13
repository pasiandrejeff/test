// HUOM: yle.fi ei ole tavoitettavissa tämän ympäristön verkkorajoitusten
// vuoksi (myös GitHubin API vaatii tässä sandboxissa autentikoinnin, joten
// senkään kautta ei voi demota). Tämä versio hakee esimerkkidatan sallitulta
// npm-rekisterihostilta samalla periaatteella (fetch + tulosta 3 kpl).
// Korvaa URL yle.fi:n uutisrajapinnalla/RSS-syötteellä ympäristössä, jossa
// se on sallittu.
const response = await fetch("https://registry.npmjs.org/-/v1/search?text=react&size=3");
const data = await response.json();

for (const { package: pkg } of data.objects) {
  console.log(`${pkg.name}: ${pkg.description}`);
}
