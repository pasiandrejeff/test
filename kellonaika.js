const response = await fetch("https://worldtimeapi.org/api/timezone/Europe/Helsinki");
const data = await response.json();

console.log(`Kellonaika: ${data.datetime}`);
