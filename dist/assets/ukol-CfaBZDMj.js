import{r as k,j as e,c as ne,R as te}from"./client-CZQnCwLd.js";const oe={id:"01-sitovy-detektiv",nazev:"Síťový detektiv",zadani:`Tvým úkolem je prozkoumat síť v naší učebně, otestovat její parametry a vypracovat přehledný protokol z měření.

## Forma odevzdání

- Jeden ucelený dokument (např. ve Wordu, Google Dokumentech nebo PowerPointu) vyexportovaný a odevzdaný jako **PDF**.

- Každou část přehledně odděl nadpisem a svá měření dolož snímky obrazovky (screenshoty).

## 1. Síťová identita tvého počítače

Zjisti o svém školním počítači následující údaje a dolož je screenshotem:

- **Základní adresy:** IPv4 adresa, Maska podsítě, Výchozí brána.
- **Podrobné údaje:** Název hostitele (Host Name), Popis síťové karty (Description), Fyzická (MAC) adresa, stav DHCP (Ano/Ne), adresy DNS serverů.
- **Pohled zvenčí:** Veřejná IP adresa školy a název poskytovatele internetu (ISP).

> **Ukázka zápisu:**
> \`IPv4 adresa: 192.168.10.24 | Maska podsítě: 255.255.255.0 | Výchozí brána: 192.168.10.1\`

## 2. Síťová matematika v učebně

Na základě údajů z bodu 1 odpověz na tyto otázky:

1. Do kterého ze tří soukromých rozsahů patří naše školní síť?
2. Kolik zařízení se podle zjištěné masky podsítě do naší místní sítě maximálně vejde? Vysvětli, proč se z celkového počtu adres vždy dvě odečítají.
3. Zapiš IPv4 adresu počítače vedlejšího spolužáka. Jste podle IP adresy a masky ve stejné síti? Zdůvodni.

## 3. Místní diagnostika (127.0.0.1 a tabulka ARP)

Proveď dvě měření, ke každému přilož screenshot a stručnou odpověď:

1. Otestuj odezvu na adresu \`127.0.0.1\`, zapiš výsledek v ms a vlastními slovy vysvětli, k čemu tato adresa slouží.
2. Zobraz tabulku ARP, najdi v ní záznam pro Výchozí bránu (nebo PC spolužáka), opiš spárovanou IP a MAC adresu a vysvětli, k čemu počítač tuto tabulku používá.

## 4. Kde leží tvoje každodenní služby

Vyber si **5 webů nebo služeb**, které běžně používáš (např. \`youtube.com\`, \`seznam.cz\`, \`instagram.com\`, \`spotify.com\`, \`steampowered.com\`). Zjisti jejich IP adresu, fyzickou polohu serveru a výsledky vlož do tabulky:

| Služba / Doména | Zjištěná IP adresa | Město a stát serveru |
| --- | --- | --- |
| *Např. seznam.cz* | *77.75.79.222* | *Praha, ČR* |
| *(doplň 5 vlastních služeb)* |  |  |

**Otázka pod tabulku:**

- Vrátily ti velké mezinárodní služby jen jednu IP adresu, nebo více? Proč mají tyto firmy servery rozmístěné po Evropě a ne pouze v USA?

## 5. Dostupnost a trasa dat

Otestuj spojení a trasu dat ke třem cílům:

1. Výchozí brána (z bodu 1)
2. Počítač spolužáka (z bodu 2)
3. Jeden z tvých pěti vybraných webů (z bodu 4)

Výsledky zapiš do tabulky a přilož **alespoň jeden screenshot výpisu trasy**:

| Cíl | Průměrný Ping (ms) | Ztráta paketů (%) | Počet skoků (Hops) |
| --- | --- | --- | --- |
| Výchozí brána |  |  |  |
| PC spolužáka |  |  |  |
| Vybraný web |  |  |  |

>! Pokud počítač spolužáka na test neodpoví, zapiš tuto skutečnost do tabulky a jednou větou vysvětli, co mohlo odpověď zablokovat.

## 6. Měření rychlosti a zhodnocení připojení

Změř rychlost připojení ve třídě, přilož screenshot výsledku a vypiš hodnoty **Download (Mb/s)**, **Upload (Mb/s)** a **Ping (ms)** (případně i Jitter).

Následně naměřené hodnoty zhodnoť. Potřebné referenční hodnoty si dohledej v našich prezentacích nebo na internetu a u každé odpovědi uveď, z jakého čísla vycházíš:

1. **Download:** Stačí rychlost na to, aby celá třída (počítej 20 PC) současně sledovala Full HD video na YouTube? (Uveď krátký výpočet.)
2. **Upload:** Stačí rychlost pro plynulé živé vysílání (stream) nebo rychlé nahrání velkého videoprojektu? Zdůvodni.
3. **Ping:** Je naměřená odezva vhodná pro kompetitivní online hraní? Zdůvodni.

## 7. Jak jsem pracoval/a (Použité zdroje a nástroje)

Na závěr stručně (v odrážkách nebo krátkém odstavci) popiš svůj postup práce:

- jaké nástroje a příkazy v počítači jsi použil/a a k čemu,
- jaké webové služby a materiály (prezentace, weby) ti pomohly data získat a vyhodnotit.`,tahak:"Tento přehled použij jako pomůcku v hodině nebo při dopracování úkolu doma.\n\n## Přehled potřebných příkazů a služeb\n\n| Nástroj / Web | Kde ho najdeš | K čemu slouží |\n| --- | --- | --- |\n| `cmd` (Příkazový řádek) | `Win + R` → `cmd` → Enter | Černé okno pro spouštění síťových příkazů. |\n| `Win + Shift + S` | Klávesová zkratka Windows | Výstřižek obrazovky (vložíš přes `Ctrl + V`). |\n| `ipconfig` | Příkaz v cmd | Základní síťové údaje (IPv4, maska, výchozí brána). |\n| `ipconfig /all` | Příkaz v cmd | Kompletní výpis (název PC, karta, MAC, DHCP, DNS). |\n| `ping [cíl]` | Příkaz v cmd | Pošle 4 testovací pakety – odezva (ms) a ztráta (%). |\n| `tracert [cíl]` | Příkaz v cmd | Vypíše všechny routery (skoky / hops) po trase k cíli. |\n| `nslookup [doména]` | Příkaz v cmd | Zeptá se DNS serveru na IP adresu zadaného webu. |\n| `arp -a` | Příkaz v cmd | Zobrazí tabulku spárovaných IP a MAC adres v síti. |\n| `iplocation.net` | Webový prohlížeč | Ukáže veřejnou IP, ISP a polohu libovolné IP adresy. |\n| `speedtest.net` / `fast.com` | Webový prohlížeč | Změří rychlost stahování (Download), Upload a Ping. |\n\n## Podrobný postup pro jednotlivé části\n\n### 1. Síťová identita (Část 1)\n- Otevři `cmd` a napiš `ipconfig`. Najdi sekci aktivního připojení (Adaptér sítě Ethernet) a opiš IPv4, Masku podsítě a Výchozí bránu.\n- Napiš `ipconfig /all` a ve stejné sekci najdi Popis, Fyzickou adresu, DHCP a Servery DNS. Název hostitele je úplně nahoře na začátku výpisu.\n- V prohlížeči otevři `iplocation.net` – hned v horní části stránky uvidíš svou veřejnou IP adresu a ISP (poskytovatele).\n\n### 2. Síťová matematika (Část 2)\n- Otevři si prezentaci **Jak se počítače v síti najdou**. Najdeš tam tři soukromé rozsahy IP adres i vysvětlení výpočtu kapacity z masky podsítě (včetně toho, k čemu slouží první a poslední adresa v síti).\n\n### 3. Místní diagnostika (Část 3)\n- Do `cmd` zadej `ping 127.0.0.1` a vyfoť výsledek.\n- Zadej `arp -a`. V prvním sloupci jsou IP adresy, ve druhém jejich fyzické MAC adresy. Najdi řádek s IP adresou své Výchozí brány.\n\n### 4. Vyhledání 5 služeb (Část 4)\n- Do `cmd` zadej např. `nslookup seznam.cz` a zkopíruj vypsanou IPv4 adresu (čtyři čísla oddělená tečkami).\n- Otevři `iplocation.net`, vlož IP adresu do vyhledávacího pole a z tabulky výsledků opiš město a stát. Postup zopakuj pro všech 5 služeb.\n\n### 5. Ping a trasa dat (Část 5)\n- Postupně zadej `ping` a `tracert` pro všechny 3 cíle (např. `ping 192.168.1.1`, pak `tracert 192.168.1.1`).\n- U `tracert` spočítej počet očíslovaných řádků – to je počet skoků (hops). Pokud se výpis zasekne na hvězdičkách `*`, můžeš ho ukončit zkratkou `Ctrl + C`.\n\n### 6. Speedtest a zhodnocení (Část 6)\n- Otevři `speedtest.net` (případně `fast.com`), klikni na **GO** a počkej na dokončení testu. Výsledek si vyfoť.\n- K hodnocení využij prezentaci **Jak vznikl a jak funguje Internet** (najdeš tam doporučené rychlosti i hranice dobrého Pingu) nebo si požadavky YouTube / Twitche ověř na internetu.\n\n### 7. Export do PDF\n- **Ve Wordu:** Soubor → Uložit jako (nebo Exportovat) → zvolit typ PDF.\n- **V Google Dokumentech:** Soubor → Stáhnout → Dokument PDF (.pdf)."},ae=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})),se={id:"02-fungovani-webu-a-cloud",nazev:"Fungování webu, hosting a cloud",zadani:"Skupinová práce pro **5 skupin** (po 3 žácích). Každý tým zpracuje přidělené téma, samostatně dohledá klíčové pojmy a připraví prezentaci, která odpoví na všechny návodné otázky.\n\n## Společné zadání pro všechny skupiny\n\n[ ] **Rozsah:** 5–6 slidů, délka prezentace cca **5 minut**.\n[ ] **Srozumitelnost:** Každý pojem vysvětlete **vlastními slovy** – klidně k němu vymyslete vlastní přirovnání pro jednodušší pochopení principu.\n[ ] **Odpovědi:** V prezentaci musí jasně zaznít všechny klíčové pojmy i odpovědi na zadané otázky.\n\n## Téma 1: Z čeho se skládá web a jak ho kreslí prohlížeč?\n\n**Klíčové pojmy k vysvětlení:** Webový prohlížeč (Browser), `HTML`, `CSS`, `JavaScript`, Frontend vs. Backend, statická webová stránka vs. webová aplikace.\n\n**Otázky, na které musíte v prezentaci odpovědět:**\n\n1. Co si počítač doopravdy stahuje ze serveru a jakou roli má každý ze tří jazyků (`HTML`, `CSS`, `JS`)?\n2. Jaký je rozdíl mezi obyčejnou webovou stránkou a webovou aplikací (uveďte příklady)?\n\n> **Praktický úkol na závěr:** Ukažte třídě naživo klávesu `F12` (Prozkoumat prvek), změňte nadpis na libovolném webu a vysvětlete, proč po obnovení stránky (`F5`) změna zmizí (rozdíl Frontend vs. Backend).\n\n## Téma 2: Jak spolu mluví prohlížeč a server? (Protokol HTTP a bezpečnost webu)\n\n**Klíčové pojmy k vysvětlení:** `URL` adresa (její části), protokol `HTTP`, protokol `HTTPS` (šifrování / certifikát / ikona zámečku), `HTTP Request` a `Response` (dotaz a odpověď), stavové kódy (`200`, `403`, `404`, `500`).\n\n**Otázky, na které musíte v prezentaci odpovědět:**\n\n1. Z jakých částí se skládá celá `URL` adresa v řádku prohlížeče?\n2. Jak probíhá komunikace mezi prohlížečem a serverem a co znamenají nejznámější chybové kódy?\n3. Jaký je rozdíl mezi `HTTP` a `HTTPS` a podle čeho poznáme podvodný e-shop, i když má u adresy zámeček?\n\n## Téma 3: Paměť prohlížeče a soukromí na webu\n\n**Klíčové pojmy k vysvětlení:** `Cookies` (technické vs. reklamní / třetích stran), `Browser Cache` (mezipaměť prohlížeče), Anonymní režim (`Incognito`).\n\n**Otázky, na které musíte v prezentaci odpovědět:**\n\n1. K čemu slouží soubory `Cookies`, proč by bez nich nefungovalo přihlašování ani nákupní košík a proč na nás všude vyskakují lišty s jejich potvrzením?\n2. Jaký je rozdíl mezi `Cookies` a mezipamětí (`Cache`) prohlížeče?\n3. Co doopravdy skrývá Anonymní okno v prohlížeči a kdo všechno naši aktivitu vidí i při jeho zapnutí?\n\n## Téma 4: Kde bydlí webové stránky a jak se tvoří? (Hosting a domény)\n\n**Klíčové pojmy k vysvětlení:** Webhosting vs. Doména, server / datacentrum, druhy hostingu (Sdílený hosting, `VPS`, Dedikovaný server), Redakční systém – `CMS` (`WordPress`, `Shoptet`, `Webnode`).\n\n**Otázky, na které musíte v prezentaci odpovědět:**\n\n1. Proč nemůže běžný veřejný web běžet jen tak z našeho domácího notebooku?\n2. Jaký je rozdíl mezi doménou a webhostingem a jak spolu souvisí?\n3. Jak se liší sdílený hosting od vlastního serveru a jak si dnes může člověk postavit web nebo e-shop bez znalosti programování?\n\n## Téma 5: Cloudové služby a vzdálené ukládání dat\n\n**Klíčové pojmy k vysvětlení:** Cloud (princip fungování), Cloudové úložiště (`Google Disk`, `iCloud`, `OneDrive`), Synchronizace dat, Cloud Gaming / Streamování, Dvoufázové ověření (`2FA`), Pravidlo zálohování `3–2–1`.\n\n**Otázky, na které musíte v prezentaci odpovědět:**\n\n1. Co je to ve skutečnosti Cloud, kde data fyzicky leží a kde všude ho dnes denně používáme (úložiště, filmy, hry, spolupráce na dokumentech)?\n2. Jaké jsou hlavní výhody Cloudu (např. při ztrátě telefonu nebo plném úložišti)?\n3. Jaká jsou kybernetická rizika a nevýhody Cloudu a jak svá data správně chránit a zálohovat?",tahak:`Pomůcka pro rychlou přípravu prezentace v týmu a rozdělení práce v hodině.

## Doporučená struktura prezentace (5–6 slidů)

| Slide | Obsah | Doporučený čas |
| --- | --- | --- |
| 1. Úvod | Název tématu a jména členů týmu | 20 s |
| 2.–4. Hlavní část | Vysvětlení klíčových pojmů vlastními slovy + přirovnání a příklady | 3 min |
| 5. Otázky / Ukázka | Přímé odpovědi na návodné otázky (u Tématu 1 živá ukázka přes \`F12\`) | 1 min |
| 6. Shrnutí | 3 nejdůležitější body, které by si třída měla zapamatovat | 40 s |

## Tipy pro přípravu a vystoupení

### 1. Rozdělení rolí v týmu (3 žáci)
- Rozdělte si pojmy a otázky hned na začátku, ať každý pracuje na své části slidů (např. sdílená prezentace v **Google Prezentacích** nebo **Canvě**).
- Při prezentování by se měli vystřídat všichni členové skupiny.

### 2. Jak udělat přehledné slidy
- Na slide patří jen **krátká hesla, schémata nebo obrázky** – nečtěte ze slidů dlouhé odstavce zkopírované z internetu.
- Ke složitějšímu pojmu vždy přidejte jednoduché **přirovnání z běžného života** (např. dům vs. adresa, číšník v restauraci, zrcadlo).

### 3. Nápověda pro živou ukázku (Téma 1)
- Otevřete libovolný zpravodajský web, klikněte pravým tlačítkem myši na hlavní nadpis a zvolte **Prozkoumat** (nebo stiskněte \`F12\`).
- V kódu dvakrát klikněte na text nadpisu, přepište ho a potvrďte klávesou \`Enter\`. Poté stránku obnovte přes \`F5\` a vysvětlete třídě, proč se vrátil původní text.`},re=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})),le={id:"03-tajemstvi-sifrovani",nazev:"Tajemství šifrování",zadani:`Tvým úkolem je vyzkoušet si na vlastní kůži, jak fungují základní šifry, proč jednoduchý posun písmen dnes už nestačí a na jakém principu chrání tvoje data moderní internet.

## Forma odevzdání

- Jeden ucelený dokument (např. ve Wordu nebo Google Dokumentech) vyexportovaný a odevzdaný jako **PDF**.
- Čas na vypracování: **1 vyučovací hodina (45 minut)**.
- Každou část přehledně označ číslem úkolu (1a, 1b, 2a...). Všechny potřebné tabulky i postupy krok za krokem najdeš přímo u jednotlivých úkolů.

>! **Společné pravidlo pro všechny úkoly:** Pracujeme s anglickou abecedou 26 písmen **bez háčků a čárek** (např. Š → S, Á → A, Č → C). Mezery mezi slovy se nešifrují.

## 1. Caesarova šifra (klíč = +3)

Julius Caesar posouval každé písmeno abecedy o 3 místa dopředu (z \`A\` se stalo \`D\`). Na konci abecedy se počítání vrací zpět na začátek (\`Z\` → \`C\`). Stejným klíčem se zpráva zamyká i odemyká – jde o **symetrické šifrování**.

**Převodní tabulka pro klíč +3:**

| Původní | A | B | C | D | E | F | G | H | I | J | K | L | M |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Šifra (+3)** | D | E | F | G | H | I | J | K | L | M | N | O | P |

| Původní | N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Šifra (+3)** | Q | R | S | T | U | V | W | X | Y | Z | A | B | C |

**Postup krok za krokem:**

1. **Při luštění** najdi písmeno ze zašifrované zprávy ve **spodním řádku** (Šifra) a opiš písmeno přímo nad ním v **horním řádku** (Původní).
2. **Při šifrování** postupuj obráceně: písmeno najdeš nahoře a opíšeš to pod ním.

> **Ukázka luštění:** Zašifrované \`DKRM\` → najdeš dole \`D\` (nad ním \`A\`), \`K\` (\`H\`), \`R\` (\`O\`), \`M\` (\`J\`) → výsledek je **\`AHOJ\`**.

**Úkoly k vypracování:**

- **1a)** Rozšifruj tajnou zprávu: \`CDPHN FKUDQL GDWD\`
- **1b)** Zašifruj pomocí tabulky slovo \`SKOLA\` a také svoje **křestní jméno** (bez diakritiky).

## 2. Ztracený klíč (proč jednoduchý posun nestačí)

Zprávu níže někdo zašifroval Caesarovou šifrou, ale zapomněl ti napsat číslo posunu. Abeceda má naštěstí jen 25 možných posunů, takže správný klíč najdeš rychlým zkoušením.

**Abeceda pro odpočítávání** (když dojdeš před \`A\`, pokračuj od \`Z\`):

\`A  B  C  D  E  F  G  H  I  J  K  L  M  N  O  P  Q  R  S  T  U  V  W  X  Y  Z\`

**Zašifrovaná zpráva:** \`YFOSD PQNH\`

**Postup krok za krokem:**

1. Vezmi si nejdřív jen první slovo \`YFOSD\`.
2. Zkus každé jeho písmeno posunout o **1 místo doleva** (zpět v abecedě): \`Y→X\`, \`F→E\`, \`O→N\`, \`S→R\`, \`D→C\` → vznikne \`XENRC\` (nedává smysl).
3. Zkus posun o **2 místa doleva**, pak o **3, 4, 5...** Jakmile první slovo začne dávat česky smysl, našel/našla jsi tajný klíč!
4. Stejným posunem pak rozlušti i druhé slovo \`PQNH\`.

**Úkoly k vypracování:**

- **2a)** Jaký je tajný klíč (o kolik míst byla abeceda posunuta)?
- **2b)** Jak zní celá rozluštěná zpráva?
- **2c)** Napiš jednou větou: proč by taková šifra nestačila na ochranu platební karty na internetu?

## 3. Proměnlivý posun (PIN šifra)

U Caesarovy šifry se stejné písmeno zašifruje vždy stejně (např. každé \`A\` je \`D\`). Silnější šifra mění posun u každého písmena podle tajného PIN kódu – v našem případě **1–2–3–4** (a po čtvrtém písmenu zase dokola 1–2–3–4).

> **Ukázka šifrování slova \`MAMA\` s PINem 1–2–3–4:**
> 1. písmeno \`M\` posuneš o \`+1\` → \`N\`
> 2. písmeno \`A\` posuneš o \`+2\` → \`C\`
> 3. písmeno \`M\` posuneš o \`+3\` → \`P\`
> 4. písmeno \`A\` posuneš o \`+4\` → \`E\`
> Výsledek: **\`NCPE\`** *(všimni si, že dvě stejná písmena \`A\` se změnila na různá písmena \`C\` a \`E\`)*.

**Abeceda pro odpočítávání:**

\`A  B  C  D  E  F  G  H  I  J  K  L  M  N  O  P  Q  R  S  T  U  V  W  X  Y  Z\`

**Zašifrované slovo (klíč = PIN 1–2–3–4):** \`QQNPBFQE\`

**Postup krok za krokem (při luštění posouváš DOLEVA – tedy odečítáš):**

1. Napiš si pod písmena slova \`QQNPBFQE\` opakující se číslice PINu: \`1, 2, 3, 4, 1, 2, 3, 4\`.
2. Posuň každé písmeno v abecedě **doleva** přesně o číslo, které pod ním stojí:
   - 1. písmeno \`Q\` o \`−1\` → \`P\`
   - 2. písmeno \`Q\` o \`−2\` → \`O\`
   - 3. písmeno \`N\` o \`−3\` → *(pokračuj až do 8. písmena)*

**Úkoly k vypracování:**

- **3a)** Jaké české slovo se skrývá za \`QQNPBFQE\`?
- **3b)** V šifře se třikrát objevilo písmeno \`Q\`. Znamenalo vždy stejné původní písmeno? Vysvětli jednou větou, proč to ztěžuje luštění cizímu člověku.

## 4. Jak chrání data dnešní internet (dva klíče a jednosměrný otisk)

### Část A – Veřejný a soukromý klíč (asymetrické šifrování)

Přečti si krátké přirovnání a odpověz na tři otázky:

> Honza vyrobil spoustu otevřených visacích zámků se svým jménem a rozdal je všem na internetu (**veřejný klíč**). Jediný klíček, který tyto zámky dokáže odemknout (**soukromý klíč**), ale drží přísně tajně jen u sebe v kapse. Eva chce Honzovi poslat tajnou zprávu, i když se nikdy osobně nepotkali.

- **4a)** Kterým Honzovým klíčem Eva zprávu zamkne?
- **4b)** Kterým klíčem ji Honza u sebe odemkne?
- **4c)** Dokáže Eva po zamčení svou vlastní zprávu zpátky odemknout? Vysvětli proč.

### Část B – Jednosměrný otisk slova (princip hashování)

Když si vytvoříš účet na webu, bezpečný web si neukládá tvoje slovo přímo, ale převede ho na **jednosměrný otisk (hash)** – jako mlýnek na maso, který už nejde vrátit zpátky. Vyzkoušej si zjednodušenou verzi takového „mlýnku“:

**Číselná abeceda:**

| A | B | C | D | E | F | G | H | I | J | K | L | M |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |

| N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 |

**Postup výpočtu mini-otisku:**

1. Ke každému písmenu slova najdi v tabulce jeho číslo.
2. Všechna čísla sečti.
3. Jako výsledný otisk zapiš pouze **poslední číslici součtu**.

> **Ukázka pro slovo \`AHOJ\`:** \`1 + 8 + 15 + 10 = 34\` → výsledný otisk je **\`4\`**.

- **4d)** Vypočítej tímto postupem mini-otisk slova \`KLIC\` (uveď i součet).
- **4e)** Představ si, že ti někdo ukáže jen samotný výsledný otisk (jedno číslo), ale neřekne ti původní slovo. Dokážeš z toho čísla jednoznačně zjistit, jaké slovo bylo na začátku? Vysvětli proč – a jak to souvisí s tím, že ti slušný web neumí poslat zapomenuté heslo zpátky v e-mailu.

## Bonus: Zrcadlová šifra (Atbaš)

*Dobrovolný úkol pro rychlíky za bonusový bod.*

Tato starověká šifra obrátí celou abecedu pozpátku: první písmeno vymění za poslední (\`A ↔ Z\`), druhé za předposlední (\`B ↔ Y\`) atd.

| A | B | C | D | E | F | G | H | I | J | K | L | M |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Z | Y | X | W | V | U | T | S | R | Q | P | O | N |

Najdi každé písmeno v horním nebo dolním řádku a opiš písmeno přímo naproti němu.

- **Bonus:** Rozlušti pochvalu za hotovou práci: \`HFKVI KIZXV\``,tahak:`Všechny tabulky i podrobné postupy krok za krokem máš přímo v zadání jednotlivých úkolů. Tady najdeš rychlý přehled pojmů z prezentace a návod na export do PDF.

## Přehled klíčových pojmů

| Pojem | Jednoduché vysvětlení | Příklad z praxe |
| --- | --- | --- |
| **Symetrické šifrování** | Stejný tajný klíč zamyká i odemyká. Velmi rychlé, ale klíč je nutné předem bezpečně předat. | Caesarova šifra, Wi-Fi (WPA3), šifrování disku, AES-256. |
| **Asymetrické šifrování** | Dva různé klíče v páru: **veřejný** klíč zamyká (může ho mít každý), **soukromý** klíč odemyká (má ho jen majitel). | Bezpečné navázání spojení u zámečku HTTPS (RSA). |
| **Hashování (otisk)** | Jednosměrný „mlýnek na maso“ – převede text na unikátní otisk, ze kterého nejde získat původní text zpět. | Bezpečné ukládání hesel na webech (SHA-256). |
| **Přechod přes konec abecedy** | U posuvných šifer tvoří abeceda kruh: po \`Z\` následuje znovu \`A\` a před \`A\` je znovu \`Z\`. | Posun \`+3\`: \`Z → C\`; posun \`−3\`: \`C → Z\`. |

## Rychlá kontrola směru posunu

- **Šifruješ** (schováváš zprávu) → posouváš v abecedě **DOPRAVA (+)**.
- **Luštíš** (odhaluješ zprávu) → posouváš v abecedě **DOLEVA (−)**.

## Export hotového dokumentu do PDF

- **Ve Wordu:** Soubor → Uložit jako (nebo Exportovat) → zvolit typ **PDF**.
- **V Google Dokumentech:** Soubor → Stáhnout → **Dokument PDF (.pdf)**.`},ie=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})),de=Object.assign({"./01-sitovy-detektiv.js":ae,"./02-fungovani-webu-a-cloud.js":re,"./03-tajemstvi-sifrovani.js":ie}),U=Object.entries(de).filter(([r])=>!r.endsWith("/index.js")).sort(([r],[o])=>r.localeCompare(o,"cs")).reduce((r,[,o])=>{const c=o==null?void 0:o.default;return c&&c.id&&(r[c.id]=c),r},{}),M={id:"00-ukazka",nazev:"Ukázkový úkol",zadani:`Stručný popis cíle úkolu.

## 1. Požadavky
[ ] První splněný bod
[ ] Druhý splněný bod`,tahak:`Stručný přehled k úkolu.

## Postup krok za krokem
### 1. První krok
- Otevři \`cmd\` a zadej příkaz.`};function _(r){return String(r).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function D(r){let o=_(r);return o=o.replace(/`([^`]+)`/g,"<code>$1</code>"),o=o.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),o=o.replace(/\*([^*]+)\*/g,"<em>$1</em>"),o}function ce(r){if(!r||!r.trim())return"<p><em>Klikni na Upravit v dokumentu a napiš obsah.</em></p>";const o=[],l=r.replace(/\r\n/g,`
`).replace(/```[\w-]*\n([\s\S]*?)```/g,(d,P)=>{const f=o.length;return o.push(`<pre><code>${_(P.trimEnd())}</code></pre>`),`@@CODEBLOCK_${f}@@`}).split(`
`),a=[];let n=0;for(;n<l.length;){const d=l[n].trim();if(!d){n++;continue}if(/^@@CODEBLOCK_(\d+)@@$/.test(d)){a.push({type:"html",html:o[Number(d.match(/\d+/)[0])]}),n++;continue}if(/^---+$/.test(d)){a.push({type:"hr",html:""}),n++;continue}if(d.startsWith("### ")){a.push({type:"h3",html:`<h3>${D(d.slice(4))}</h3>`}),n++;continue}if(d.startsWith("## ")||d.startsWith("# ")){a.push({type:"h2",html:`<h2>${D(d.replace(/^#{1,2}\s+/,""))}</h2>`}),n++;continue}if(d.startsWith(">")){const f=d.startsWith(">!")||d.startsWith("> !"),C=[];for(;n<l.length&&l[n].trim().startsWith(">");)C.push(l[n].trim().replace(/^>\s*!?\s*/,"")),n++;a.push({type:"html",html:`<div class="callout ${f?"warn":""}">${C.map(D).join("<br>")}</div>`});continue}if(d.startsWith("|")&&n+1<l.length&&/^\|[\s:|\-]+\|$/.test(l[n+1].trim())){const f=d.slice(1,-1).split("|").map(b=>`<th>${D(b.trim())}</th>`).join("");n+=2;const C=[];for(;n<l.length&&l[n].trim().startsWith("|");){const b=l[n].trim().slice(1,-1).split("|").map(O=>`<td>${D(O.trim())}</td>`).join("");C.push(`<tr>${b}</tr>`),n++}a.push({type:"html",html:`<table><thead><tr>${f}</tr></thead><tbody>${C.join("")}</tbody></table>`});continue}if(/^(\-|\*)?\s*\[\s?\]\s+/.test(d)){const f=[];for(;n<l.length&&/^(\-|\*)?\s*\[\s?\]\s+/.test(l[n].trim());){const C=l[n].trim().replace(/^(\-|\*)?\s*\[\s?\]\s+/,"");f.push(`<li><span class="cb" contenteditable="false"></span><span class="cb-text">${D(C)}</span></li>`),n++}a.push({type:"html",html:`<ul class="checklist">${f.join("")}</ul>`});continue}if(/^[-*]\s+/.test(d)){const f=[];for(;n<l.length&&/^[-*]\s+/.test(l[n].trim());)f.push(`<li>${D(l[n].trim().replace(/^[-*]\s+/,""))}</li>`),n++;a.push({type:"html",html:`<ul>${f.join("")}</ul>`});continue}if(/^\d+\.\s+/.test(d)){const f=[];for(;n<l.length&&/^\d+\.\s+/.test(l[n].trim());)f.push(`<li>${D(l[n].trim().replace(/^\d+\.\s+/,""))}</li>`),n++;a.push({type:"html",html:`<ol>${f.join("")}</ol>`});continue}const P=[];for(;n<l.length&&l[n].trim()&&!/^(#{1,3}\s|>|[-*]\s|\d+\.\s|(\-|\*)?\s*\[\s?\]\s|\||---+$|@@CODEBLOCK_\d+@@$)/.test(l[n].trim());)P.push(D(l[n].trim())),n++;P.length===0&&(P.push(D(l[n].trim())),n++),a.push({type:"html",html:`<p>${P.join("<br>")}</p>`})}const v=[];let i=[],s=null,y=null;function x(){y&&(s.items.push(`<div class="step-card">${y.join(`
`)}</div>`),y=null)}function h(){if(!s)return;x();const d=s.hasSteps?"doc-section has-steps":"doc-section";v.push(`<section class="${d}">${s.items.join(`
`)}</section>`),s=null}return a.forEach(d=>{if(d.type!=="hr"){if(d.type==="h2"){i.length&&(v.push(`<div class="doc-lead">${i.join(`
`)}</div>`),i=[]),h(),s={hasSteps:!1,items:[d.html]};return}if(d.type==="h3"&&s){x(),s.hasSteps=!0,y=[d.html];return}y?y.push(d.html):s?s.items.push(d.html):i.push(d.html)}}),i.length&&v.push(`<div class="doc-lead">${i.join(`
`)}</div>`),h(),v.join(`
`)}function T(r){if(r.nodeType===Node.TEXT_NODE)return r.nodeValue.replace(/\u00a0/g," ").replace(/\n/g," ");if(r.nodeType!==Node.ELEMENT_NODE||r.classList.contains("no-export")||r.classList.contains("cb"))return"";const o=r.tagName.toUpperCase();if(o==="BR")return`
`;if(o==="CODE"){const l=r.textContent.replace(/\u00a0/g," ").trim();return l?`\`${l}\``:""}const c=Array.from(r.childNodes).map(T).join("");return c?o==="STRONG"||o==="B"?c.trim()?`**${c.trim()}**`:c:(o==="EM"||o==="I")&&c.trim()?`*${c.trim()}*`:c:""}function ue(r){const o=[];function c(l){Array.from(l.childNodes).forEach(a=>{if(a.nodeType===Node.TEXT_NODE){const i=a.nodeValue.trim();i&&o.push(i);return}if(a.nodeType!==Node.ELEMENT_NODE||a.classList.contains("no-export"))return;const n=a.tagName.toUpperCase();if(n==="SECTION"||a.classList.contains("step-card")||a.classList.contains("doc-lead")){c(a);return}if(n==="H1"||n==="H2"){const i=T(a).replace(/\n+/g," ").trim();i&&o.push(`## ${i}`);return}if(n==="H3"){const i=T(a).replace(/\n+/g," ").trim();i&&o.push(`### ${i}`);return}if(n==="PRE"){o.push("```\n"+a.textContent.replace(/\n+$/,"")+"\n```");return}if(a.classList.contains("callout")){const i=a.classList.contains("warn")?">! ":"> ",s=T(a).split(`
`).map(y=>y.trim()).filter(Boolean);s.length&&o.push(s.map((y,x)=>(x===0?i:"> ")+y).join(`
`));return}if(n==="TABLE"){const i=Array.from(a.querySelectorAll("tr"));if(!i.length)return;const s=[];i.forEach((y,x)=>{const h=Array.from(y.children).map(d=>T(d).replace(/\n+/g," ").replace(/\|/g,"/").trim());s.push(`| ${h.join(" | ")} |`),x===0&&s.push(`| ${h.map(()=>"---").join(" | ")} |`)}),o.push(s.join(`
`));return}if(n==="UL"&&a.classList.contains("checklist")){const i=Array.from(a.children).filter(s=>s.tagName==="LI").map(s=>`[ ] ${T(s).replace(/\n+/g," ").trim()}`).filter(s=>s!=="[ ] ");i.length&&o.push(i.join(`
`));return}if(n==="UL"){const i=Array.from(a.children).filter(s=>s.tagName==="LI").map(s=>`- ${T(s).replace(/\n+/g," ").trim()}`).filter(s=>s!=="- ");i.length&&o.push(i.join(`
`));return}if(n==="OL"){const i=Array.from(a.children).filter(s=>s.tagName==="LI").map((s,y)=>`${y+1}. ${T(s).replace(/\n+/g," ").trim()}`).filter(s=>!/^\d+\.\s*$/.test(s));i.length&&o.push(i.join(`
`));return}if(n==="P"||n==="DIV"){if(Array.from(a.children).some(s=>/^(P|DIV|SECTION|H1|H2|H3|UL|OL|TABLE|PRE)$/.test(s.tagName)))c(a);else{const s=T(a).trim();s&&o.push(s)}return}const v=T(a).trim();v&&o.push(v)})}return c(r),o.join(`

`)}function pe(r){return(r||"novy-ukol").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}function K(r){const o={id:r.id,nazev:r.nazev,zadani:r.zadani,tahak:r.tahak},c=`export default ${JSON.stringify(o,null,2)};
`,l=new Blob([c],{type:"application/javascript;charset=utf-8"}),a=URL.createObjectURL(l),n=document.createElement("a");n.href=a,n.download=`${o.id}.js`,n.click(),URL.revokeObjectURL(a)}function ve({isOpen:r,initialUkol:o,onClose:c,onApply:l,onDownload:a}){const[n,v]=k.useState(""),[i,s]=k.useState(""),[y,x]=k.useState(""),[h,d]=k.useState(""),P=k.useRef(null);if(k.useEffect(()=>{r&&o&&(v(o.id||""),s(o.nazev||""),x(o.zadani||""),d(o.tahak||""))},[r,o]),!r)return null;const f=()=>{const b=i.trim()||"Nový úkol";return{id:pe(n.trim()||b),nazev:b,zadani:y,tahak:h}},C=()=>{v(""),s(""),x(""),d(""),setTimeout(()=>{var b;return(b=P.current)==null?void 0:b.focus()},0)};return e.jsx("div",{className:"modal-backdrop open no-print",onClick:c,children:e.jsxs("div",{className:"modal",onClick:b=>b.stopPropagation(),children:[e.jsx("h2",{children:"Nový úkol nebo zdrojový Markdown"}),e.jsxs("div",{className:"modal-hint",children:[e.jsx("strong",{children:"Formátování:"})," ",e.jsx("code",{children:"## Sekce"}),"  | ",e.jsx("code",{children:"### Krok"}),"  | ",e.jsx("code",{children:"[ ] Checkbox"}),"  | ",e.jsx("code",{children:"- Odrážka"}),"  | ",e.jsx("code",{children:"1. Číslo"}),"  | ",e.jsx("code",{children:"> Box"}),"  | ",e.jsx("code",{children:">! Pozor"}),"  | ",e.jsx("code",{children:"**tučně**"}),"  | ",e.jsx("code",{children:"`příkaz`"})]}),e.jsxs("div",{className:"form-grid",children:[e.jsxs("div",{className:"form-field",children:[e.jsx("label",{htmlFor:"fId",children:"ID souboru (bez diakritiky)"}),e.jsx("input",{id:"fId",value:n,onChange:b=>v(b.target.value),placeholder:"03-nazev-ukolu"})]}),e.jsxs("div",{className:"form-field",children:[e.jsx("label",{htmlFor:"fNazev",children:"Název úkolu"}),e.jsx("input",{id:"fNazev",ref:P,value:i,onChange:b=>s(b.target.value),placeholder:"Název nového úkolu"})]})]}),e.jsxs("div",{className:"textareas-grid",children:[e.jsxs("div",{className:"form-field",children:[e.jsx("label",{htmlFor:"fZadani",children:"1. Zadání a požadavky"}),e.jsx("textarea",{id:"fZadani",value:y,onChange:b=>x(b.target.value),placeholder:"Sem vlož text zadání..."})]}),e.jsxs("div",{className:"form-field",children:[e.jsx("label",{htmlFor:"fTahak",children:"2. Tahák a podrobnější návod"}),e.jsx("textarea",{id:"fTahak",value:h,onChange:b=>d(b.target.value),placeholder:"Sem vlož tahák a postup..."})]})]}),e.jsxs("div",{className:"modal-actions",children:[e.jsx("button",{className:"btn",type:"button",onClick:c,children:"Zavřít"}),e.jsx("button",{className:"btn",type:"button",onClick:C,children:"Vyčistit (nový)"}),e.jsx("button",{className:"btn",type:"button",onClick:()=>l(f()),children:"Zobrazit v dokumentu"}),e.jsx("button",{className:"btn btn-primary",type:"button",onClick:()=>a(f()),children:"Stáhnout .js soubor"})]})]})})}function J(){return Object.keys(U).length>0?JSON.parse(JSON.stringify(U)):{[M.id]:{...M}}}function ke(){const[r,o]=k.useState(J),[c,l]=k.useState(()=>{const t=J(),p=new URLSearchParams(window.location.search).get("id");return p&&t[p]?p:Object.keys(t)[0]}),[a,n]=k.useState(()=>new URLSearchParams(window.location.search).get("mode")==="tahak"?"tahak":"zadani"),[v,i]=k.useState(!1),[s,y]=k.useState(!1),[x,h]=k.useState(!1),[d,P]=k.useState(!1),[f,C]=k.useState(null),[b,O]=k.useState(0),V=k.useRef(null),g=k.useRef(null),N=k.useRef(r);N.current=r;const R=r[c]||M,$=a==="zadani";k.useEffect(()=>(document.body.classList.toggle("theme-light",s),()=>document.body.classList.remove("theme-light")),[s]),k.useEffect(()=>{const t=a==="zadani"?"zadani":"tahak";document.title=`${R.id||"ukol"}-${t}`},[R.id,a]);const I=k.useCallback(()=>{g.current&&g.current.querySelectorAll(".block-del-btn").forEach(t=>t.remove())},[]),w=k.useCallback(()=>{if(I(),!g.current)return;g.current.querySelectorAll(".doc-section, .step-card, .doc-lead, .callout").forEach(p=>{if(p.classList.contains("has-steps"))return;const m=document.createElement("button");m.type="button",m.className="block-del-btn no-export no-print",m.contentEditable="false",m.title="Smazat tento blok",m.textContent="×",m.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation(),p.remove(),h(!0)}),p.appendChild(m)})},[I]);k.useEffect(()=>{const t=N.current[c]||M;V.current&&(V.current.textContent=t.nazev||"Bez názvu"),g.current&&(g.current.innerHTML=ce(a==="zadani"?t.zadani:t.tahak),v&&w())},[c,a,b]),k.useEffect(()=>{v?w():I()},[v,w,I]);const A=k.useCallback(()=>{var z;if(!v||!c||!N.current[c])return N.current[c]||M;I();const t=N.current[c],p=(z=V.current)==null?void 0:z.textContent.trim(),m=g.current?ue(g.current):t[a],u={...t,nazev:p||t.nazev,[a]:m},j={...N.current,[c]:u};return N.current=j,o(j),w(),u},[v,c,a,I,w]),B=()=>{v?(A(),i(!1),O(t=>t+1)):i(!0)},W=t=>{A(),l(t)},H=t=>{t!==a&&(A(),n(t))},Q=()=>{const t=A();K(t),h(!1)},G=()=>{v?(A(),i(!1),O(t=>t+1),setTimeout(()=>window.print(),80)):window.print()},Y=()=>{const t=A();C(t),P(!0)},X=t=>{const p={...N.current,[t.id]:t};N.current=p,o(p),l(t.id),h(!0),P(!1),O(m=>m+1)},q=t=>{const p={...N.current,[t.id]:t};N.current=p,o(p),l(t.id),K(t),h(!1),P(!1),O(m=>m+1)},E=t=>{const p=window.getSelection();if(!p||!p.rangeCount||!g.current)return null;let m=p.anchorNode;return m&&m.nodeType===Node.TEXT_NODE&&(m=m.parentElement),m&&g.current.contains(m)?m.closest(t):null},S=(t,p)=>{var m;if(!(!v||!g.current)){if(t){document.execCommand(t,!1,null),h(!0);return}if(p==="code"){const u=window.getSelection();if(!u||!u.rangeCount)return;const j=u.getRangeAt(0),z=E("code");if(z&&!z.closest("pre"))z.replaceWith(document.createTextNode(z.textContent));else{const L=document.createElement("code");L.textContent=j.toString()||"příkaz",j.deleteContents(),j.insertNode(L)}h(!0);return}if(p==="section"){const u=document.createElement("section");u.className="doc-section",u.innerHTML="<h2>Nová sekce</h2><p>Text sekce...</p>";const j=E(".doc-section");j?j.after(u):g.current.appendChild(u),w(),h(!0);return}if(p==="step"){const u=document.createElement("div");u.className="step-card",u.innerHTML="<h3>Nový krok</h3><ul><li>Popis postupu...</li></ul>";const j=E(".step-card"),z=E(".doc-section");j?j.after(u):z?(z.classList.add("has-steps"),z.appendChild(u)):g.current.appendChild(u),w(),h(!0);return}if(p==="checkbox"){const u=E("ul.checklist"),j=document.createElement("li");if(j.innerHTML='<span class="cb" contenteditable="false"></span><span class="cb-text">Nový požadavek</span>',u)u.appendChild(j);else{const z=document.createElement("ul");z.className="checklist",z.appendChild(j),(E(".step-card, .doc-section")||g.current).appendChild(z)}h(!0);return}if(p==="callout"||p==="warn"){const u=document.createElement("div");u.className=p==="warn"?"callout warn":"callout",u.innerHTML=p==="warn"?"<strong>Pozor:</strong> Doplň upozornění...":"<strong>Poznámka:</strong> Doplň text...",(E(".step-card, .doc-section")||g.current).appendChild(u),w(),h(!0);return}if(p==="tableRow"){const u=E("tr"),j=E("table");if(j){const z=((m=j.querySelector("tr"))==null?void 0:m.children.length)||3,L=document.createElement("tr");for(let Z=0;Z<z;Z++){const F=document.createElement("td");F.textContent="—",L.appendChild(F)}u&&u.parentElement.tagName==="TBODY"?u.after(L):(j.querySelector("tbody")||j).appendChild(L)}else{const z=document.createElement("table");z.innerHTML=`
          <thead><tr><th>Sloupec 1</th><th>Sloupec 2</th><th>Sloupec 3</th></tr></thead>
          <tbody><tr><td>Hodnota</td><td>Hodnota</td><td>Hodnota</td></tr></tbody>
        `,(E(".step-card, .doc-section")||g.current).appendChild(z)}h(!0)}}},ee=Object.keys(r);return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"print-bg","aria-hidden":"true"}),e.jsxs("div",{className:"topbar-wrap no-print",children:[e.jsxs("div",{className:"toolbar",children:[e.jsxs("div",{className:"toolbar-group",children:[e.jsx("select",{"aria-label":"Vybrat úkol",value:c,onChange:t=>W(t.target.value),children:ee.map(t=>e.jsx("option",{value:t,children:r[t].nazev||t},t))}),e.jsx("button",{className:`btn btn-mode ${$?"active-zadani":""}`,type:"button",onClick:()=>H("zadani"),children:"1. Zadání a požadavky"}),e.jsx("button",{className:`btn btn-mode ${$?"":"active-tahak"}`,type:"button",onClick:()=>H("tahak"),children:"2. Tahák a návod"})]}),e.jsxs("div",{className:"toolbar-group",children:[e.jsx("button",{className:"btn",type:"button",title:"Přepnout tmavý styl portálu / světlý tisk",onClick:()=>y(t=>!t),children:s?"🌙 Tmavý styl":"☀️ Světlý tisk"}),e.jsx("button",{className:`btn btn-edit ${v?"is-active":""}`,type:"button",onClick:B,children:v?"✓ Hotovo (ukončit úpravy)":"✏️ Upravit v dokumentu"}),e.jsx("button",{className:"btn",type:"button",onClick:Y,children:"+ Nový / Markdown"}),e.jsx("button",{className:`btn btn-save ${x?"has-changes":""}`,type:"button",onClick:Q,children:x?"Stáhnout .js ●":"Stáhnout .js"}),e.jsx("button",{className:"btn btn-primary",type:"button",onClick:G,children:"Uložit jako PDF"})]})]}),e.jsxs("div",{className:`edit-ribbon ${v?"open":""}`,onMouseDown:t=>{t.target.closest("button")&&t.preventDefault()},children:[e.jsx("span",{className:"ribbon-label",children:"Úprava v dokumentu:"}),e.jsx("button",{className:"ribbon-btn",type:"button",title:"Tučně",onClick:()=>S("bold"),children:e.jsx("strong",{children:"B"})}),e.jsx("button",{className:"ribbon-btn",type:"button",title:"Kurzíva",onClick:()=>S("italic"),children:e.jsx("em",{children:"I"})}),e.jsx("button",{className:"ribbon-btn",type:"button",title:"Příkaz / kód",onClick:()=>S(null,"code"),children:e.jsx("code",{children:"</>"})}),e.jsx("span",{className:"ribbon-sep"}),e.jsx("button",{className:"ribbon-btn",type:"button",onClick:()=>S(null,"section"),children:"+ Sekce"}),e.jsx("button",{className:"ribbon-btn",type:"button",onClick:()=>S(null,"step"),children:"+ Krok"}),e.jsx("button",{className:"ribbon-btn",type:"button",onClick:()=>S("insertUnorderedList"),children:"• Odrážky"}),e.jsx("button",{className:"ribbon-btn",type:"button",onClick:()=>S("insertOrderedList"),children:"1. Číslování"}),e.jsx("button",{className:"ribbon-btn",type:"button",onClick:()=>S(null,"checkbox"),children:"☐ Checkbox"}),e.jsx("span",{className:"ribbon-sep"}),e.jsx("button",{className:"ribbon-btn",type:"button",onClick:()=>S(null,"callout"),children:"+ Box"}),e.jsx("button",{className:"ribbon-btn",type:"button",onClick:()=>S(null,"warn"),children:"+ Pozor"}),e.jsx("button",{className:"ribbon-btn",type:"button",onClick:()=>S(null,"tableRow"),children:"+ Tabulka / řádek"})]})]}),e.jsx("main",{className:`sheet ${$?"mode-zadani":"mode-tahak"}${v?" is-editing":""}`,children:e.jsxs("table",{className:"print-frame",children:[e.jsx("thead",{children:e.jsx("tr",{children:e.jsx("td",{children:e.jsx("div",{className:"print-spacer"})})})}),e.jsx("tbody",{children:e.jsx("tr",{children:e.jsxs("td",{children:[e.jsxs("header",{className:"doc-header",children:[e.jsx("h1",{ref:V,className:"doc-title",contentEditable:v,suppressContentEditableWarning:!0,onInput:()=>h(!0)}),e.jsx("span",{className:"badge",children:$?"Zadání a požadavky":"Tahák a návod"})]}),e.jsx("article",{ref:g,className:"doc-content",contentEditable:v,suppressContentEditableWarning:!0,onInput:()=>h(!0)})]})})}),e.jsx("tfoot",{children:e.jsx("tr",{children:e.jsx("td",{children:e.jsx("div",{className:"print-spacer"})})})})]})}),e.jsx(ve,{isOpen:d,initialUkol:f,onClose:()=>P(!1),onApply:X,onDownload:q})]})}ne.createRoot(document.getElementById("root")).render(e.jsx(te.StrictMode,{children:e.jsx(ke,{})}));
