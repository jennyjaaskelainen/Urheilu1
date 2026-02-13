//Yliluokka: Henkilo
class Henkilo {
  constructor(etunimet, sukunimi, kutsumanimi, syntymavuosi) {
    this.etunimet = etunimet;
    this.sukunimi = sukunimi;
    this.kutsumanimi = kutsumanimi;
    this.syntymavuosi = syntymavuosi;
  }
}

//Aliluokka: Urheilija (perii Henkilo-luokan)
class Urheilija extends Henkilo {
  constructor(
    etunimet,
    sukunimi,
    kutsumanimi,
    syntymavuosi,
    kuvaLinkki,
    omapaino,
    laji,
    saavutukset,
  ) {
    super(etunimet, sukunimi, kutsumanimi, syntymavuosi);

    //"Merkitykselliset atribuutit" yksityisinä kenttinä
    this._kuvaLinkki = kuvaLinkki;
    this._omapaino = omapaino;
    this._laji = laji;
    this._saavutukset = saavutukset;
  }

  //GET/SET: kuvaLinkki
  get kuvaLinkki() {
    return this._kuvaLinkki;
  }
  set kuvaLinkki(uusiLinkki) {
    this._kuvaLinkki = uusiLinkki;
  }

  //GET/SET: omapaino
  get omapaino() {
    return this._omapaino;
  }
  set omapaino(uusiPaino) {
    this._omapaino = uusiPaino;
  }

  //GET/SET: laji
  get laji() {
    return this._laji;
  }
  set laji(uusiLaji) {
    this._laji = uusiLaji;
  }

  //GET/SET: saavutukset
  get saavutukset() {
    return this._saavutukset;
  }
  set saavutukset(uudetSaavutukset) {
    this._saavutukset = uudetSaavutukset;
  }

  //Tulostukseen kuvaus
  kuvaus() {
    return `${this.kutsumanimi} ${this.sukunimi} (${this.syntymavuosi}) - ${this.laji}, ${this.omapaino} kg`;
  }
}

//Esimerkkejä urheilija-olioista

const u1 = new Urheilija(
  "Paavo",
  "Nurmi",
  "Paavo",
  1897,
  "https://commons.wikimedia.org/wiki/Special:FilePath/Paavo%20Nurmi%20(Antwerp%201920).jpg",
  0, //Laitoin painon nollaksi koska näistä ei ole varmuutta
  "Kestävyysjuoksu",
  "9 olympiakultaa, Lentävä suomalainen",
);

const u2 = new Urheilija(
  "Kaisa",
  "Mäkäräinen",
  "Kaisa",
  1983,
  "https://commons.wikimedia.org/wiki/Special:FilePath/Kaisa%20M%C3%A4k%C3%A4r%C3%A4inen.jpg",
  0,
  "Ampumahiihto",
  "Maailmancupin kokonaisvoitto, MM-mitaleja",
);

const u3 = new Urheilija(
  "Teemu",
  "Pukki",
  "Teemu",
  1990,
  "https://commons.wikimedia.org/wiki/Special:FilePath/Norwich%202%20Chelsea%203%20-%20Teemu%20Pukki.jpg",
  0,
  "Jalkapallo",

  "Suomen jalkapallomaajoukkueen kaikkien aikojen paras maalintekijä, Vuoden pelaaja vuosina 2019 ja 2020",
);

//Tulostus
console.log(u1.kuvaus());
console.log("Kuva:", u1.kuvaLinkki);
console.log("Saavutukset:", u1.saavutukset, "\n");

console.log(u2.kuvaus());
console.log("Kuva:", u2.kuvaLinkki);
console.log("Saavutukset:", u2.saavutukset, "\n");

console.log(u3.kuvaus());
console.log("Kuva:", u3.kuvaLinkki);
console.log("Saavutukset:", u3.saavutukset, "\n");
