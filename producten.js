// ---------------------------------------------------------------
// PRODUCTEN
//
// Optie A (aanbevolen, alles via gsm): zet hieronder de link van het
// Google Sheet (zie handleiding). Producten toevoegen = een rij
// toevoegen in de Google Sheets-app.
//
// Optie B: laat SHEET_URL leeg, dan worden de producten hieronder gebruikt.
// ---------------------------------------------------------------

const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQyxV9LFvFGnUdPT0PgXZEmc1ukWGDfDQosZlsVNWul3siB0txPdUI0Qz30pb8qsUYuIpH_RucTCVjj/pub?output=csv";

const PRODUCTEN = [
  {
    naam: "Koelwagen",
    omschrijving: "7 m³ koelruimte op een aanhangwagen. Ideaal voor eetfestijnen, evenementen, privéfeesten en bedrijfsfeesten. Flexibele huurperiodes.",
    prijs: "",
    foto: "images/koelwagen.png",
    beschikbaar: "ja"
  },
  {
    naam: "Staantafels met hoezen",
    omschrijving: "Staantafels, inclusief hoezen.",
    prijs: "",
    foto: "",
    beschikbaar: "ja"
  },
  {
    naam: "Guirlandelampen",
    omschrijving: "Sfeervolle lichtsnoeren, per meter te huur.",
    prijs: "",
    foto: "",
    beschikbaar: "ja"
  },
  {
    naam: "Terrasverwarmer",
    omschrijving: "Terrasverwarmer op gas (champignonmodel).",
    prijs: "",
    foto: "",
    beschikbaar: "ja"
  }
];
