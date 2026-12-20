const lijst = document.getElementById("producten");

// Eenvoudige CSV-lezer (ondersteunt aanhalingstekens)
function leesCsv(tekst) {
  const rijen = [];
  let rij = [], veld = "", tussen = false;
  for (let i = 0; i < tekst.length; i++) {
    const c = tekst[i];
    if (tussen) {
      if (c === '"' && tekst[i + 1] === '"') { veld += '"'; i++; }
      else if (c === '"') tussen = false;
      else veld += c;
    } else if (c === '"') tussen = true;
    else if (c === ",") { rij.push(veld); veld = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && tekst[i + 1] === "\n") i++;
      rij.push(veld); veld = "";
      if (rij.some(v => v.trim() !== "")) rijen.push(rij);
      rij = [];
    } else veld += c;
  }
  rij.push(veld);
  if (rij.some(v => v.trim() !== "")) rijen.push(rij);

  const kop = rijen.shift().map(k => k.trim().toLowerCase());
  return rijen.map(r => Object.fromEntries(kop.map((k, i) => [k, (r[i] || "").trim()])));
}

// Zet een Google Drive-deellink om naar een afbeelding die op de site werkt
function fotoLink(url) {
  url = (url || "").trim();
  const m = url.match(/^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]+)/i);
  return m ? "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w1000" : url;
}

function maakKaart(p) {
  const kaart = document.createElement("article");
  kaart.className = "kaart";
  p.foto = fotoLink(p.foto);

  // Alleen eigen afbeeldingen (images/...) of https-links toestaan
  const fotoOk = /^(https:\/\/|images\/)/i.test(p.foto || "");
  if (fotoOk) {
    const img = document.createElement("img");
    img.src = p.foto;
    img.referrerPolicy = "no-referrer";
    img.alt = p.naam;
    img.loading = "lazy";
    kaart.appendChild(img);
  } else {
    const leeg = document.createElement("div");
    leeg.className = "geen-foto";
    leeg.textContent = "★";
    kaart.appendChild(leeg);
  }

  const tekst = document.createElement("div");
  tekst.className = "kaart-tekst";
  const h3 = document.createElement("h3");
  h3.textContent = p.naam;
  const om = document.createElement("p");
  om.textContent = p.omschrijving;
  const prijs = document.createElement("p");
  prijs.className = "prijs";
  prijs.textContent = p.prijs || "Prijs op aanvraag";
  const knop = document.createElement("a");
  knop.className = "knop klein";
  knop.href = "mailto:info@maarten-boelens.com?subject=" + encodeURIComponent("Aanvraag: " + p.naam);
  knop.textContent = "Vraag aan";
  tekst.append(h3, om, prijs, knop);
  kaart.appendChild(tekst);
  return kaart;
}

function toon(items) {
  lijst.innerHTML = "";
  items
    .filter(p => p.naam && (p.beschikbaar || "ja").toLowerCase() !== "nee")
    .forEach(p => lijst.appendChild(maakKaart(p)));
}

function melding(tekst) {
  lijst.innerHTML = "";
  const p = document.createElement("p");
  p.className = "melding";
  p.textContent = tekst;
  lijst.appendChild(p);
}

if (SHEET_URL) {
  // Geen vaste lijst tonen: enkel wat in het sheet staat
  melding("Producten laden...");
  fetch(SHEET_URL, { cache: "no-store" })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(t => {
      const items = leesCsv(t).filter(p => p.naam && (p.beschikbaar || "ja").toLowerCase() !== "nee");
      if (items.length) toon(items);
      else melding("Er zijn momenteel geen producten beschikbaar. Contacteer ons gerust voor meer info.");
    })
    .catch(() => melding("De producten konden niet geladen worden. Bel of mail ons gerust, we helpen je graag verder."));
} else {
  toon(PRODUCTEN);
}
