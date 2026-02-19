interface IProfessionistaMedia {
  nome: string;
  cognome: string;
  specializzazione: string;
  esperienza: number;
  interessi: string[];

  partecipaProgramma(programma: IProgrammaFormazione): void;
}
interface IProgrammaFormazione {
  titolo: string;
  descrizione: string;
  ambitoSpecializzazione: string;
  durata: number;
  partecipanti: IProfessionistaMedia[];

  aggiungiPartecipante(professionista: IProfessionistaMedia): void;
}
interface IPiattaforma {
  nome: string;
  tipo: string; // stampato, online, audiovisivo
  descrizione: string;
  categorieContenuto: string[];

  pubblicaContenuto(
    professionista: IProfessionistaMedia,
    contenuto: string
  ): void;
}
class ProfessionistaMedia implements IProfessionistaMedia {
  nome: string;
  cognome: string;
  specializzazione: string;
  esperienza: number;
  interessi: string[];

  constructor(
    nome: string,
    cognome: string,
    specializzazione: string,
    esperienza: number,
    interessi: string[]
  ) {
    this.nome = nome;
    this.cognome = cognome;
    this.specializzazione = specializzazione;
    this.esperienza = esperienza;
    this.interessi = interessi;
  }

  partecipaProgramma(programma: IProgrammaFormazione): void {
    programma.aggiungiPartecipante(this);
    console.log(
      `${this.nome} ${this.cognome} si è iscritta al programma ${programma.titolo}`
    );
  }
}
class ProgrammaFormazione implements IProgrammaFormazione {
  titolo: string;
  descrizione: string;
  ambitoSpecializzazione: string;
  durata: number;
  partecipanti: IProfessionistaMedia[];

  constructor(
    titolo: string,
    descrizione: string,
    ambitoSpecializzazione: string,
    durata: number
  ) {
    this.titolo = titolo;
    this.descrizione = descrizione;
    this.ambitoSpecializzazione = ambitoSpecializzazione;
    this.durata = durata;
    this.partecipanti = [];
  }

  aggiungiPartecipante(professionista: IProfessionistaMedia): void {
    this.partecipanti.push(professionista);
    console.log(
      `${professionista.nome} è stata aggiunta al programma ${this.titolo}`
    );
  }
}
class Piattaforma implements IPiattaforma {
  nome: string;
  tipo: string;
  descrizione: string;
  categorieContenuto: string[];

  constructor(
    nome: string,
    tipo: string,
    descrizione: string,
    categorieContenuto: string[]
  ) {
    this.nome = nome;
    this.tipo = tipo;
    this.descrizione = descrizione;
    this.categorieContenuto = categorieContenuto;
  }

  pubblicaContenuto(
    professionista: IProfessionistaMedia,
    contenuto: string
  ): void {
    console.log(
      `La piattaforma ${this.nome} ha pubblicato un contenuto di ${professionista.nome}: ${contenuto}`
    );
  }
}
const professionista1 = new ProfessionistaMedia(
  "Anna",
  "Rossi",
  "Giornalismo",
  5,
  ["scrittura", "diritti umani"]
);

const professionista2 = new ProfessionistaMedia(
  "Laura",
  "Bianchi",
  "Produzione video",
  3,
  ["video", "documentari"]
);
const programma1 = new ProgrammaFormazione(
  "Mentorship Giornalismo",
  "Programma di mentoring per giornaliste",
  "Giornalismo",
  6
);

const programma2 = new ProgrammaFormazione(
  "Video Storytelling",
  "Corso di produzione video inclusiva",
  "Produzione",
  4
);
const piattaforma1 = new Piattaforma(
  "Voci Blog",
  "online",
  "Blog dedicato a storie di donne",
  ["società", "cultura"]
);

const piattaforma2 = new Piattaforma(
  "Voci YouTube",
  "audiovisivo",
  "Canale video di approfondimento",
  ["interviste", "documentari"]
);
professionista1.partecipaProgramma(programma1);
professionista2.partecipaProgramma(programma2);

piattaforma1.pubblicaContenuto(
  professionista1,
  "Articolo sulla parità di genere nei media"
);

piattaforma2.pubblicaContenuto(
  professionista2,
  "Documentario sulle donne nel cinema"
);