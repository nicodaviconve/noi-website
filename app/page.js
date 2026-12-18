const pillars=[['Salute','Prevenzione, accessibilità delle cure e dignità lungo tutto il corso della vita.'],['Istruzione','Conoscenza, ricerca e opportunità indipendenti dalle condizioni di partenza.'],['Ecologia','Tutela degli ecosistemi, della biodiversità e delle risorse naturali.'],['Famiglia','Sostegno alla genitorialità, alle relazioni di cura e alla solidarietà tra generazioni.'],['Lavoro','Dignità, sicurezza, retribuzioni adeguate, formazione continua e opportunità per tutte le generazioni.']];
const indicators=[['Salute','Speranza di vita; liste di attesa; spesa sanitaria; mortalità evitabile','https://www.istat.it/'],['Istruzione','Abbandono scolastico; titoli di studio; spesa per studente; ricerca','https://ec.europa.eu/eurostat/'],['Ecologia','Emissioni; qualità dell’aria; biodiversità; consumo di suolo','https://www.isprambiente.gov.it/'],['Economia','PIL reale pro capite; debito; potere d’acquisto; produttività','https://www.bancaditalia.it/'],['Demografia','Nascite; popolazione; invecchiamento; migrazioni','https://www.istat.it/'],['Società','Povertà; disuguaglianza; occupazione; accessibilità abitativa','https://www.istat.it/'],['Famiglia','Costo dei figli; asili nido; autonomia dei giovani; povertà minorile; accessibilità abitativa; occupazione dei genitori; congedi; assistenza agli anziani','https://www.istat.it/'],['Lavoro','Tasso di occupazione; disoccupazione giovanile; salari reali; lavoro precario; sicurezza sul lavoro; formazione continua; conciliazione lavoro e cura','https://ec.europa.eu/eurostat/web/labour-market/overview']];

const countries = ['Italia', 'Svizzera', 'Austria', 'Irlanda'];
const comparison = [
  { title: 'Spesa militare', year: '2025', values: [1.9, 0.8, 1.1, 0.2], digits: 1, max: 2, color: 'defence', source: 'SIPRI / Banca Mondiale', link: 'https://data.worldbank.org/indicator/MS.MIL.XPND.GD.ZS?locations=OE', note: 'Spesa militare complessiva: non equivale alla sola spesa per armamenti.' },
  { title: 'Spesa sanitaria', year: '2024 o ultimo anno disponibile', values: [8.5, 11.4, 11.7, 6.5], digits: 1, max: 12, color: 'health', source: 'OCSE / UE, Health at a Glance: Europe 2026, fig. 5.3', link: 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/11/health-at-a-glance-europe-2026_9f30332f/64707ff8-en.pdf#page=141', note: 'Spesa sanitaria totale: comprende anche finanziamenti privati, assicurativi e pagamenti diretti.' },
  { title: 'Ricerca e sviluppo', year: '2023', values: [1.38, 3.22, 3.26, 1.59], digits: 2, max: 4, color: 'research', source: 'UNESCO UIS / Banca Mondiale', link: 'https://data.worldbank.org/indicator/GB.XPD.RSDV.GD.ZS?locations=CH-IT-AT-IE', note: 'Spesa nazionale lorda in R&S, pubblica e privata; non misura da sola la qualità dell’innovazione.' }
];

function format(value, digits) {
  return value.toLocaleString('it-IT', { minimumFractionDigits: digits, maximumFractionDigits: digits }) + '%';
}
function Comparison() {
  return (
    <article className="analysis" id="confronto-europa" aria-labelledby="titolo-confronto">
      <div className="analysis-intro">
        <small>18 DICEMBRE 2026 / ANALISI COMPARATIVA</small>
        <h3 id="titolo-confronto">Sicurezza, salute e innovazione: quattro modelli europei.</h3>
        <p>Italia, Svizzera, Austria e Irlanda a confronto attraverso tre indicatori espressi in percentuale del PIL. L'obiettivo è comprendere come risorse e priorità si distribuiscono, senza assumere che un ordinamento sia automaticamente trasferibile all'Italia.</p>
      </div>
      <div className="comparison-grid">
        {comparison.map(metric => (
          <section className="metric-card" key={metric.title} aria-label={metric.title}>
            <h4>{metric.title}</h4>
            <p className="metric-meta">{metric.year} · % del PIL</p>
            <div className="bar-list">
              {countries.map((country, i) => (
                <div className="bar-row" key={country}>
                  <span>{country}</span>
                  <span className="bar-track" aria-hidden="true">
                    <span className={'bar-fill ' + metric.color} style={{width: (metric.values[i] / metric.max * 100) + '%'}}/>
                  </span>
                  <strong>{format(metric.values[i], metric.digits)}</strong>
                </div>
              ))}
            </div>
            <p className="metric-note">{metric.note}</p>
            <a className="source-link" href={metric.link}>Fonte: {metric.source}</a>
          </section>
        ))}
      </div>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Tabella dati comparativi">
        <table className="comparison-table">
          <caption>Valori di riferimento (% del PIL)</caption>
          <thead><tr><th scope="col">Paese</th>{comparison.map(m => <th key={m.title} scope="col">{m.title}<small>{m.year}</small></th>)}</tr></thead>
          <tbody>{countries.map((country, i) => <tr key={country}><th scope="row">{country}</th>{comparison.map(m => <td key={m.title}>{format(m.values[i],m.digits)}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <div className="insight-grid">
        <div><h4>Osservazioni</h4><p>Nel campione, la Svizzera e l’Austria mostrano una quota militare inferiore a quella italiana e quote più alte per salute e R&amp;S. L’Irlanda associa una quota militare ancora più contenuta a una quota sanitaria più bassa dell’Italia: non emerge una relazione automatica tra i tre indicatori.</p></div>
        <div><h4>Limiti del confronto</h4><p>Gli anni differiscono, le definizioni di spesa non sono omogenee e salute e ricerca includono risorse private. Le tre quote non possono essere sommate come voci di un unico bilancio pubblico. Demografia, PIL, modelli assicurativi, neutralità e impegni internazionali influenzano le differenze.</p></div>
      </div>
      <div className="analysis-next"><h4>Prossime domande di ricerca</h4><ul><li>Distinguere investimenti in armamenti, personale, sicurezza informatica e protezione civile.</li><li>Confrontare spesa pubblica per istruzione, sostegno alle famiglie, occupazione, salari reali e produttività.</li><li>Valutare gli esiti delle politiche: accesso ai servizi, salute, qualità del lavoro, ricerca e sostenibilità.</li></ul></div>
      <p className="metric-note">Dati consultati il 18/12/2026. La serie sanitaria utilizza l’edizione europea OCSE 2026; le revisioni statistiche possono modificare i valori. Per la R&amp;S: <a href="https://data.worldbank.org/indicator/GB.XPD.RSDV.GD.ZS?locations=CH">Svizzera</a> e <a href="https://data.worldbank.org/indicator/GB.XPD.RSDV.GD.ZS?locations=EU">paesi UE</a>. Nessuna conclusione causale o previsione da questi tre indicatori.</p>
    </article>
  );
}
export default function Home(){return <><header><a className="logo" href="#home">noi.</a><nav>{['Manifesto','Osservatorio','Scenari','Proposte','Metodologia','Trasparenza','Contatti'].map(x=><a key={x} href={'#'+x.toLowerCase()}>{x}</a>)}</nav></header><main id="home"><section className="hero"><small>ITALIA / PROGETTO DI RICERCA E POLITICA PUBBLICA</small><h1>2030 — 2100<span>.</span></h1><blockquote>«Sortirne tutti insieme è la politica.»</blockquote><p className="muted">Scuola di Barbiana, Lettera a una professoressa, 1967.</p><a className="button" href="#manifesto">Leggi il manifesto ↗</a></section><section id="manifesto"><small>01 / MANIFESTO</small><h2>Cinque pilastri.</h2><div className="grid">{pillars.map(([name,desc],i)=><article key={name}><small>0{i+1}</small><h3>{name}.</h3><p>{desc}</p></article>)}</div><h3>Economia e responsabilità intergenerazionale</h3><p>Un modello di economia mista considera Stato e mercato strumenti complementari, valutandone risultati e limiti. Le decisioni pubbliche devono tenere conto delle generazioni presenti e future, nel rispetto della Costituzione, delle libertà individuali e del pluralismo democratico.</p></section><section id="osservatorio" className="dark"><small>02 / OSSERVATORIO</small><h2>Conoscere l’Italia.</h2><p>Catalogo degli indicatori per la ricerca. La prima analisi comparativa pubblicata è disponibile nell’archivio.</p><a className="button observatory-link" href="#confronto-europa">Vai alla prima analisi</a><div className="catalog">{indicators.map(([name,desc,url])=><article key={name}><h3>{name}</h3><p>{desc}</p><small>DATI DA ACQUISIRE</small><p><a href={url}>Fonte istituzionale candidata ↗</a></p></article>)}</div></section><section id="scenari"><small>03 / SCENARI</small><h2>Il tempo delle generazioni.</h2><div className="years">{[2030,2040,2050,2075,2100].map(y=><article key={y}><h3>{y}</h3><p>Scenario da elaborare</p></article>)}</div><p>Gli scenari saranno condizionati da ipotesi esplicite e non rappresenteranno previsioni certe.</p></section><section id="proposte"><small>04 / PROPOSTE</small><h2>Archivio delle analisi.</h2><p>Le analisi documentano le evidenze e le domande aperte prima di formulare eventuali proposte.</p><Comparison/></section><section id="metodologia"><small>05 / METODOLOGIA</small><h2>Dati, ipotesi, decisioni.</h2><p>Distinguere osservazioni, proiezioni e scelte normative. Documentare fonte, unità, periodo, aggiornamento e incertezza. Rendere espliciti i limiti e correggere gli errori.</p></section><section id="trasparenza"><small>06 / TRASPARENZA</small><h2>Progetto in sviluppo.</h2><p>Versione 0.2. Nome provvisorio; verifiche giuridiche pendenti. Organizzazione e finanziamenti non ancora definiti. Nessun sistema di raccolta fondi o iscrizione.</p></section><section id="contatti"><small>07 / CONTATTI</small><h2>Contatti.</h2><p>Canale ufficiale non ancora attivato.</p></section></main><footer><strong>noi.</strong><span>ITALIA / 2030 — 2100 · v0.2</span></footer></>}
