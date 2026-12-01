const MAKS_ENERGIA: number = 10;
let pokoj: number = 1;
let energia: number = MAKS_ENERGIA;
let karta: boolean = false;
let bezpiecznik: boolean = false;
let zasilanie: boolean = false;
let koniec: boolean = false;
let wygrana: boolean = false;

let tekst: HTMLElement = document.querySelector("#tekst")!;

function start() {
  pokoj = 1;
  energia = MAKS_ENERGIA;
  karta = false;
  bezpiecznik = false;
  zasilanie = false;
  koniec = false;
  wygrana = false;
  tekst.innerHTML +=
    "<p>UCIECZKA Z SERWEROWNI. Zasilanie awaryjne wystarczy na 10 tur.</p>";
  pomoc();
  rozejrzyj();
}

function zakonczTure() {
  energia = energia - 1;
  tekst.innerHTML += "<p>Pozostala energia: " + energia + "</p>";
  if (wygrana) {
    tekst.innerHTML += "<p>WYGRANA! Drzwi otwarte. Mozesz wrocic do domu.</p>";
  } else if (energia === 0) {
    koniec = true;
    tekst.innerHTML +=
      "<p>PRZEGRANA. Zasilanie awaryjne padlo. Wpisz start().</p>";
  }
}

function nazwaPokoju(numer: number): string {
  switch (numer) {
    case 1:
      return "Recepcja";
    case 2:
      return "Magazyn";
    case 3:
      return "Serwerownia";
    case 4:
      return "Wyjscie";
    default:
      return "Nieznane pomieszczenie";
  }
}
function pomoc() {
  tekst.innerHTML +=
    '<p>Dostepne: start(), pomoc(), stan(), mapa(), rozejrzyj(), zakonczTure(), idz("lewo") idz("prawo"), akcja("karta"), akcja("bezpiecznik"), akcja("napraw"), akcja("wyjdz")<br />';
  tekst.innerHTML +=
    "Kazdy udany ruch i wykonana akcja kosztuja dokladnie 1 energie</p>";
}
function stan() {
  tekst.innerHTML += "<p>Pokoj: " + nazwaPokoju(pokoj) + "<br />";
  tekst.innerHTML += "Energia: " + energia + "<br />";
  tekst.innerHTML += "Karta: " + (karta ? "tak" : "nie") + "<br />";
  tekst.innerHTML += "Bezpiecznik: " + (bezpiecznik ? "tak" : "nie") + "<br />";
  tekst.innerHTML += "Zasilanie: " + (zasilanie ? "tak" : "nie") + "<br />";
  if (koniec) {
    tekst.innerHTML +=
      "Stan gry: " + (wygrana ? "wygrana" : "przegrana") + "</p>";
  } else {
    tekst.innerHTML += "Stan gry: w trakcie</p>";
  }
}
function mapa() {
  for (let numer = 1; numer <= 4; numer = numer + 1) {
    if (numer === pokoj) {
      tekst.innerHTML +=
        "<p>" + numer + " " + nazwaPokoju(numer) + " <-- jestes tutaj</p>";
    } else {
      tekst.innerHTML += "<p>" + numer + " " + nazwaPokoju(numer) + "</p>";
    }
  }
}
function rozejrzyj(): string {
  switch (pokoj) {
    case 1: {
      if (karta == false) {
        return "Karta lezy na biurku";
      } else {
        return "Nic ciekawego";
      }
    }
    case 2: {
      if (!bezpiecznik && !zasilanie) {
        return "Bezpiecznik lezy na polce";
      } else {
        return "Nic ciekawego";
      }
    }
    case 3: {
      if (zasilanie) {
        return "Zasilanie dziala";
      } else {
        return "Zasilanie nie dziala";
      }
    }
    case 4: {
      return "Musisz zabrac karte, zabrac bezpiecznik, oraz zamontowac posiadany bezpiecznik i przywrocic zasilanie";
    }
    default: {
      return "Nieznane polecenie";
    }
  }
}

function idz(kierunek: string) {
  if (koniec) {
    return "Gra sie zakonczyla";
  }

  let nastepnyPokoj = pokoj;

  switch (kierunek) {
    case "prawo":
      nastepnyPokoj++;
      break;
    case "lewo":
      nastepnyPokoj--;
      break;
    default:
      return "Nieznany kierunek";
  }

  if (nastepnyPokoj < 1 || nastepnyPokoj > 4) {
    return "Na twojej drodze jest sciana";
  }

  pokoj = nastepnyPokoj;
  tekst.innerHTML += "<p>" + rozejrzyj() + "</p>";
  zakonczTure();
  return;
}

function akcja(co: string) {
  if (koniec) {
    tekst.innerHTML += "<p>Gra sie zakonczyla</p>";
    return;
  }

  switch (co) {
    case "karta": {
      if (pokoj == 1 && karta == false) {
        karta = true;
        tekst.innerHTML += "<p>Zabierasz karte</p>";
      } else {
        return (tekst.innerHTML += "<p>Tutaj nie ma karty do zabrania</p>");
      }

      break;
    }
    case "bezpiecznik": {
      if (pokoj == 2 && bezpiecznik == false && zasilanie == false) {
        bezpiecznik = true;
        tekst.innerHTML += "<p>Zabierasz bezpiecznik</p>";
      } else {
        return (tekst.innerHTML +=
          "<p>Tutaj nie ma bezpiecznika do zabrania</p>");
      }

      break;
    }
    case "napraw": {
      if (pokoj == 3 && bezpiecznik == true && zasilanie == false) {
        bezpiecznik = false;
        zasilanie = true;
        tekst.innerHTML += "<p>Zasilanie zostalo naprawione</p>";
      } else if (pokoj != 3) {
        return (tekst.innerHTML += "<p>Tutaj nie ma zasilania</p>");
      } else if (zasilanie == true) {
        return (tekst.innerHTML +=
          "<p>Zasilanie zostalo juz wczesniej naprawione</p>");
      } else {
        return (tekst.innerHTML +=
          "<p>Nie jestes w stanie naprawic zasilania</p>");
      }

      break;
    }
    case "wyjdz": {
      if (pokoj == 4 && karta == true && zasilanie == true) {
        wygrana = true;
        koniec = true;
      } else if (pokoj != 4) {
        return (tekst.innerHTML +=
          "<p>Nie znajdujesz sie w pokoju, w ktorym jest wyjscie</p>");
      } else if (karta == false) {
        tekst.innerHTML += "<p>Nie masz karty</p>";
      } else {
        return (tekst.innerHTML += "<p>Zasilanie nie zostalo naprawione</p>");
      }

      break;
    }
    default: {
      return (tekst.innerHTML += "<p>Nieznana akcja</p>");
    }
  }

  zakonczTure();
  tekst.innerHTML += "<p>Akcje do uzupelnienia</p>";
  return;
}
