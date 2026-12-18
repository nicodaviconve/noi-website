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
const fertility = [
 ['Italia',1.64,1.33,1.34,1.38,1.18],
 ['Francia',null,null,1.92,2,1.61],
 ['Svezia',1.68,2.13,1.75,1.88,1.43],
 ['Ungheria',1.91,1.87,1.28,1.45,1.41],
 ['Germania',null,null,1.36,1.47,1.36],
 ['Cechia',2.08,1.9,1.23,1.53,1.36],
 ['Austria',1.65,1.46,1.42,1.46,1.31],
 ['Spagna',2.22,1.36,1.31,1.32,1.10]
];
const studies = [
 ['Germania · Più posti al nido','Per ogni 10 punti percentuali in più di copertura dei servizi pubblici per i più piccoli, i ricercatori stimano un aumento del 2,8% delle nascite per mille donne. L’effetto era più forte per i secondi e terzi figli. Applicare la stessa percentuale all’Italia richiederebbe di verificare domanda locale, costi e orari.','Bauernschuster, Hener e Rainer, CESifo','https://www.ifo.de/sites/default/files/docbase/docs/cesifo1_wp4776.pdf#page=4'],
 ['Austria · Un anno in più di congedo','Nel 1990 il congedo retribuito passò da uno a due anni. Confrontando madri che avevano partorito a ridosso della riforma, gli autori stimano che tra le beneficiarie la probabilità di avere un altro figlio fosse più alta di circa 5 punti percentuali entro tre anni e di 4 entro dieci. La differenza persisteva anche dopo il primo recupero.','Lalive e Zweimüller, studio sulla riforma austriaca','https://www.econstor.eu/bitstream/10419/33625/1/488842476.pdf#page=24'],
 ['Svezia · Quando nasce il secondo figlio','Dal 1980 i genitori potevano conservare il livello dell’indennità se il figlio successivo nasceva entro due anni. Nel 1986 il termine salì a 30 mesi. Le coppie modificarono la distanza tra le nascite. Questo aiuta a capire perché una ripresa annuale può avvenire anche senza un aumento equivalente dei figli avuti nell’arco della vita.','Hoem, Acta Sociologica','https://doi.org/10.1177/000169939303600102'],
 ['Spagna · Il bonus alla nascita','Nel 2007 la Spagna introdusse un contributo una tantum di 2.500 euro. Le autrici stimano un aumento del tasso di natalità di circa il 3%. Anche l’annuncio dell’abolizione produsse un picco temporaneo. Per valutare il bonus occorre seguire le famiglie oltre la scadenza dell’incentivo.','González e Trommlerová, Barcelona School of Economics','https://bse.eu/sites/default/files/working_paper_pdfs/1153.pdf#page=2'],
 ['Francia · Una ripresa che si è fermata','Con un sistema che combina servizi per l’infanzia e sostegni economici, la Francia ha raggiunto 2 figli per donna nel 2014. Dieci anni dopo era scesa a 1,61, ancora il valore più alto del gruppo. Il confronto nazionale da solo non permette di isolare il contributo di ciascuna misura.','OCSE, Society at a Glance · Francia','https://www.oecd.org/en/publications/2024/06/society-at-a-glance-2024-country-notes_d98f4d80/france_59cde42d.html'],
 ['Ungheria · Il costo della casa','Nel rapporto del 2021 l’OCSE stimava allo 0,5% del PIL il sostegno all’acquisto della casa per le famiglie. La fecondità è passata da 1,28 nel 2004 a 1,55 nel 2023, per poi scendere a 1,41 nel 2024. Resta da capire quante giovani coppie riescano ad accedere agli aiuti e come cambino i prezzi degli immobili.','OCSE, Economic Surveys · Ungheria','https://www.oecd.org/content/dam/oecd/en/publications/reports/2021/07/oecd-economic-surveys-hungary-2021_5692fae3/1d39d866-en.pdf#page=67']
];
function FamilyStudy(){
 return <article className="analysis" id="denatalita" aria-labelledby="titolo-famiglia">
 <div className="analysis-intro"><small>18 DICEMBRE 2026 / FAMIGLIA E LAVORO</small>
 <h3 id="titolo-famiglia">Possiamo invertire la denatalità?</h3>
 <p>Nel 1990 la Svezia arrivò a 2,13 figli per donna. Nel 2024 era a 1,43. Che cosa distingue una ripresa di pochi anni da un cambiamento che dura una generazione?</p>
 <p>Tra gli otto Paesi osservati nessuno ha mantenuto fino al 2024 una fecondità pari alla soglia di ricambio, circa 2,1 figli per donna in assenza di migrazioni. Alcune politiche hanno però aiutato le persone ad avere un figlio in più. Le prove più utili per l’Italia riguardano i nidi e i congedi retribuiti.</p></div>
 <div className="metric-card"><h4>Figli per donna nel 2024</h4>
 <div className="bar-list">{fertility.map(row=><div className="bar-row" key={row[0]} style={{gridTemplateColumns:'minmax(75px,1fr) 2fr 44px'}}><span>{row[0]}</span><span className="bar-track" aria-hidden="true"><span className="bar-fill" style={{width:row[5]/2.1*100+'%',background:row[0]==='Italia'?'#245c48':'#555'}}/></span><strong>{row[5].toFixed(2).replace('.',',')}</strong></div>)}</div>
 <p className="metric-note">Scala da 0 a 2,1. Il tasso di fecondità totale indica quanti figli avrebbe in media una donna se sperimentasse a ogni età i tassi di quell’anno.</p></div>
 <div className="table-scroll" tabIndex={0} role="region" aria-label="Fecondità storica"><table className="comparison-table"><caption>Figli per donna in cinque anni di riferimento</caption><thead><tr><th scope="col">Paese</th>{[1980,1990,2004,2014,2024].map(y=><th key={y} scope="col">{y}</th>)}</tr></thead><tbody>{fertility.map(([name,...values])=><tr key={name}><th scope="row">{name}</th>{values.map((v,i)=><td key={i}>{v===null?'—':v.toFixed(2).replace('.',',')}</td>)}</tr>)}</tbody></table></div>
 <a className="source-link" href="https://ec.europa.eu/eurostat/databrowser/view/demo_find/default/table?lang=en">Eurostat · DEMO_FIND, TOTFERRT ↗</a><p className="metric-note">Il trattino indica un dato assente nella serie selezionata. Il 2024 è l’ultimo anno comune disponibile.</p>
 <h4>Sei esperienze europee</h4><p>Per Germania, Austria, Svezia e Spagna gli studi esaminano singole riforme. Francia e Ungheria illustrano andamenti nazionali. Gli effetti stimati riguardano popolazioni e periodi diversi e non si possono sommare.</p>
 <div className="insight-grid">{studies.map(([title,body,label,url])=><div key={title}><h4>{title}</h4><p>{body}</p><a className="source-link" href={url}>{label} ↗</a></div>)}</div>
 <h4>Che cosa cambia per l’Italia?</h4>
 <p>Nel 2025 la fecondità italiana è scesa a 1,14. Inoltre, le generazioni che oggi raggiungono l’età in cui si diventa genitori sono meno numerose. Anche se aumentassero i figli per donna, il numero totale dei nati potrebbe continuare a scendere.</p>
 <a className="source-link" href="https://www.istat.it/comunicato-stampa/natalita-e-fecondita-della-popolazione-residente-anno-2025/">ISTAT · Natalità e fecondità 2025 ↗</a>
 <p>Nel 2024 una donna su due tra i 18 e i 49 anni pensava che un figlio avrebbe peggiorato le proprie prospettive di lavoro. Tra le donne di 18–24 anni la quota superava il 65%. Queste risposte misurano le aspettative. Per conoscere gli effetti sulla carriera occorre seguire anche occupazione e redditi dopo la nascita.</p>
 <a className="source-link" href="https://www.istat.it/comunicato-stampa/intenzioni-di-fecondita/">ISTAT · Intenzioni di fecondità ↗</a>
 <p>Una rassegna internazionale di studi sperimentali e quasi sperimentali rileva che ampliare i servizi per l’infanzia può aumentare il numero di figli avuti nell’arco della vita. Anche alcuni congedi e trasferimenti economici hanno avuto effetti positivi, distribuiti diversamente tra famiglie con redditi diversi.</p>
 <a className="source-link" href="https://www.ifo.de/en/cesifo/publications/2023/working-paper/causal-analysis-policy-effects-fertility">Hart e altri · Causal Analysis of Policy Effects on Fertility, 2023 ↗</a>
 <div className="analysis-next"><h4>Piano Famiglia 2030–2050 · Ipotesi di noi.</h4>
 <p>Vogliamo ridurre gli ostacoli che impediscono alle persone di avere i figli che desiderano. Proponiamo di valutare cinque interventi, a partire dai nidi e dai congedi. Costi e coperture restano da stimare.</p>
 <ul><li><b>Nidi.</b> Garantire un posto a chi lo richiede, con rette legate al reddito, orari estesi e apertura estiva anche nei piccoli comuni.</li>
 <li><b>Tempo.</b> Aumentare la retribuzione dei congedi, riservarne una quota a ciascun genitore e consentire riduzioni temporanee dell’orario.</li>
 <li><b>Casa.</b> Sperimentare affitti calmierati e garanzie per la prima casa, verificando l’accesso dei giovani con redditi discontinui.</li>
 <li><b>Reddito.</b> Rendere prevedibili gli aiuti fino alla maggiore età, adeguarli all’inflazione e ridurre le spese scolastiche, sportive e culturali.</li>
 <li><b>Lavoro.</b> Sostenere le imprese nelle sostituzioni durante i congedi e misurare dimissioni e perdite salariali dopo il rientro.</li></ul>
 <h4>Come misureremo i risultati</h4>
 <p>Confrontare territori simili che introducono i servizi in tempi diversi, verificando prima le tendenze precedenti. Monitorare liste d’attesa, reddito dei genitori, prime e seconde nascite a tre e dieci anni e distanza tra figli desiderati e avuti. Distinguere sempre le nascite anticipate da quelle aggiuntive.</p>
 <p className="metric-note">Traguardi di discussione in figli per donna · 2030 → 1,30 · 2035 → 1,45 · 2040 → 1,60 · 2050 → 1,80. Sono obiettivi ipotetici, senza una previsione statistica degli effetti delle misure.</p></div>
 </article>
}
export default function Home(){return <><header><a className="logo" href="#home">noi.</a><nav>{['Manifesto','Osservatorio','Scenari','Proposte','Metodologia','Trasparenza','Contatti'].map(x=><a key={x} href={'#'+x.toLowerCase()}>{x}</a>)}</nav></header><main id="home"><section className="hero"><small>ITALIA / PROGETTO DI RICERCA E POLITICA PUBBLICA</small><h1>2030 — 2100<span>.</span></h1><blockquote>«Sortirne tutti insieme è la politica.»</blockquote><p className="muted">Scuola di Barbiana, Lettera a una professoressa, 1967.</p><a className="button" href="#manifesto">Leggi il manifesto ↗</a></section><section id="manifesto"><small>01 / MANIFESTO</small><h2>Cinque pilastri.</h2><div className="grid">{pillars.map(([name,desc],i)=><article key={name}><small>0{i+1}</small><h3>{name}.</h3><p>{desc}</p>{name==='Famiglia'&&<a href="#denatalita">Studio sulla denatalità ↗</a>}</article>)}</div><h3>Economia e responsabilità intergenerazionale</h3><p>Un modello di economia mista considera Stato e mercato strumenti complementari, valutandone risultati e limiti. Le decisioni pubbliche devono tenere conto delle generazioni presenti e future, nel rispetto della Costituzione, delle libertà individuali e del pluralismo democratico.</p></section><section id="osservatorio" className="dark"><small>02 / OSSERVATORIO</small><h2>Conoscere l’Italia.</h2><p>Catalogo degli indicatori per la ricerca. Le analisi pubblicate sono disponibili nell’archivio.</p><a className="button observatory-link" href="#confronto-europa">Confronto europeo</a> <a className="button observatory-link" href="#denatalita">Famiglia e denatalità</a><div className="catalog">{indicators.map(([name,desc,url])=><article key={name}><h3>{name}</h3><p>{desc}</p>{name==='Famiglia'||name==='Demografia'?<a href="#denatalita">Leggi lo studio sulla denatalità ↗</a>:<small>DATI DA ACQUISIRE</small>}<p><a href={url}>Fonte istituzionale candidata ↗</a></p></article>)}</div></section><section id="scenari"><small>03 / SCENARI</small><h2>Il tempo delle generazioni.</h2><div className="years">{[2030,2040,2050,2075,2100].map(y=><article key={y}><h3>{y}</h3><p>Scenario da elaborare</p></article>)}</div><p>Gli scenari saranno condizionati da ipotesi esplicite e non rappresenteranno previsioni certe.</p></section><section id="proposte"><small>04 / PROPOSTE</small><h2>Archivio delle analisi.</h2><p>Le analisi documentano le evidenze e le domande aperte prima di formulare eventuali proposte.</p><FamilyStudy/><Comparison/></section><section id="metodologia"><small>05 / METODOLOGIA</small><h2>Dati, ipotesi, decisioni.</h2><p>Distinguere osservazioni, proiezioni e scelte normative. Documentare fonte, unità, periodo, aggiornamento e incertezza. Rendere espliciti i limiti e correggere gli errori.</p></section><section id="trasparenza"><small>06 / TRASPARENZA</small><h2>Progetto in sviluppo.</h2><p>Versione 0.3. Nome provvisorio; verifiche giuridiche pendenti. Organizzazione e finanziamenti non ancora definiti. Nessun sistema di raccolta fondi o iscrizione.</p></section><section id="contatti"><small>07 / CONTATTI</small><h2>Contatti.</h2><p>Canale ufficiale non ancora attivato.</p></section></main><footer><strong>noi.</strong><span>ITALIA / 2030 — 2100 · v0.3</span></footer></>}
