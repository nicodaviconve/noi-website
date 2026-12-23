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
function PensionStudy(){
 return <article className="analysis" id="pensioni" aria-labelledby="titolo-pensioni">
 <div className="analysis-intro"><small>23 DICEMBRE 2026 / LAVORO E FAMIGLIA</small>
 <h3 id="titolo-pensioni">Chi pagherà le pensioni nel 2041?</h3>
 <p>Un bambino nato oggi avrà quindici anni nel 2041. È l’anno in cui la Ragioneria generale dello Stato prevede che la spesa pensionistica raggiunga il 17,1% del PIL. Anche se da domani nascessero più bambini, per affrontare quel picco dovremmo puntare soprattutto su chi è già in età da lavoro.</p>
 <p>Lo scenario centrale indica una pressione forte ma temporanea sui conti pubblici. Resta aperta una seconda domanda. Chi oggi alterna contratti brevi e periodi senza lavoro avrà una pensione sufficiente per vivere?</p></div>
 <h4>Dove vanno i contributi di oggi?</h4>
 <p>La previdenza pubblica italiana funziona a ripartizione. I contributi di chi lavora finanziano le prestazioni correnti e lo Stato interviene anche con risorse fiscali. Per la quota calcolata con il metodo contributivo, l’INPS registra quanto si accumula a nome del lavoratore in un conto figurativo. Lo rivaluta in base alla crescita media quinquennale del PIL nominale e al pensionamento lo converte in un assegno annuo con un coefficiente che dipende dall’età. Per chi ha iniziato prima del 1996 può esserci anche una quota legata alle retribuzioni.</p>
 <p>A fine 2025 il Casellario INPS contava 16,41 milioni di beneficiari e 23,18 milioni di prestazioni. Il 32% delle persone ne riceveva almeno due. Il totale annuo di 372,45 miliardi comprende anche assistenza e indennizzi. Per questo usiamo la serie della Ragioneria per confrontare la spesa pensionistica con il PIL.</p>
 <h4>Quanto pesa la transizione demografica?</h4>
 <div className="table-scroll"><table className="comparison-table" style={{minWidth:0}}><caption>Italia · Spesa pensionistica in percentuale del PIL</caption><thead><tr><th scope="col">Anno</th><th scope="col">Quota del PIL</th></tr></thead><tbody>
 {[[2025,'15,2'],[2041,'17,1'],[2050,'16,2'],[2070,'14,0']].map(([year,v])=><tr key={year}><th scope="row">{year}</th><td>{v}%</td></tr>)}</tbody></table></div>
 <p className="metric-note">2025 come riferimento storico. Anni successivi secondo le proiezioni RGS 2026 riportate nelle fonti. I valori intermedi non sono interpolati.</p>
 <p>Al picco serviranno 1,9 punti di PIL in più rispetto al 2025. Su ogni 1.000 euro prodotti, la quota destinata alle pensioni passerebbe da 152 a 171 euro. La differenza misura spesa aggiuntiva in rapporto al reddito nazionale. Per ricavare il fabbisogno da finanziare occorre conoscere anche le entrate.</p>
 <p>Le generazioni numerose del dopoguerra vanno in pensione mentre entrano al lavoro generazioni più piccole. Dopo il 2045 la Ragioneria prevede un calo grazie al ricambio generazionale, alla diffusione del calcolo contributivo e all’adeguamento dei requisiti alla longevità. Una crescita più debole o nuove uscite anticipate potrebbero cambiare il risultato. Anche assegni più bassi rispetto ai salari possono migliorare i conti, a costo di aumentare la vulnerabilità di chi va in pensione.</p>
 <h4>Quanto dovrebbero crescere i salari per compensare il calo?</h4>
 <p>Nel 2025 sono nati circa 355 mila bambini secondo la prima stima ISTAT. Tra il 2025 e il 2050 la quota di residenti tra 15 e 64 anni scenderebbe dal 63,4% al 55,3%. Nella stessa fascia la forza lavoro diminuirebbe del 13,6%, circa 3,4 milioni di persone. Include anche chi cerca lavoro. Solo chi effettivamente versa contributi alimenta le entrate contributive.</p>
 <p>Facciamo un esperimento. Poniamo pari a 100 i contributi reali iniziali. Supponiamo che i contribuenti diminuiscano come la forza lavoro tra 15 e 64 anni e che l’aliquota effettiva resti costante. Quanto incasseremmo nel 2050?</p>
 <div className="insight-grid">
 <div><h4>86,4 · Redditi fermi</h4><p>Se il reddito imponibile medio tiene il passo della sola inflazione, le entrate reali diminuiscono del 13,6%.</p></div>
 <div><h4>100 · Recupero</h4><p>Per mantenere il gettito iniziale, il reddito imponibile reale medio deve salire del 15,7% in 25 anni, circa lo 0,59% l’anno.</p></div>
 <div><h4>110,8 · Crescita dell’1% annuo</h4><p>Con un punto di crescita reale all’anno per persona, le entrate superano del 10,8% il livello iniziale.</p></div></div>
 <p className="metric-note">Simulazione noi. Indice finale = 86,4 × (1 + crescita annua reale)²⁵. Il calcolo isola le entrate. Lascia fuori la crescita delle prestazioni, i futuri diritti maturati e i cambiamenti nell’occupazione oltre i 64 anni. La soglia dello 0,59% conserva il gettito iniziale e da sola non garantisce l’equilibrio.</p>
 <h4>Tre scelte da mettere alla prova</h4>
 <div className="insight-grid">
 <div><h4>Entro il 2030 · Rendere possibile il rientro al lavoro</h4><p>Sperimentare orari dei nidi compatibili con i turni e servizi domiciliari per anziani. Confrontare territori simili che li introducono in anni diversi. Misurare mesi di lavoro aggiuntivi, imponibile e costo pubblico per ogni rientro stabile dopo due anni.</p></div>
 <div><h4>Entro il 2040 · Allargare la base contributiva</h4><p>Accelerare il riconoscimento delle qualifiche per chi arriva in Italia e affiancarlo a percorsi di inserimento regolare. Misurare occupazione, salari e permanenza dopo cinque anni. Nel bilancio di lungo periodo includere le pensioni che questi lavoratori matureranno.</p></div>
 <div><h4>Verso il 2050 · Proteggere le carriere discontinue</h4><p>Confrontare accrediti pubblici per i periodi di cura scoperti e contributi integrativi per i redditi bassi. A parità di costo, verificare quale misura riduce di più il rischio di povertà, includendo chi non riesce a risparmiare.</p></div></div>
 <div className="analysis-next"><h4>E se una parte dei contributi andasse a un fondo personale?</h4>
 <p>Per ogni 100 euro trasferiti oggi a un fondo privato mancherebbero subito 100 euro per pagare le pensioni correnti, a parità di tutto il resto. Prima di scegliere occorre indicare chi copre la transizione con tasse, debito o minori prestazioni. Una pensione complementare finanziata con risparmio aggiuntivo evita quel vuoto immediato, ma lascia meno reddito disponibile e comporta rischi di investimento.</p>
 <p>La domanda per noi è quale combinazione protegga meglio ogni generazione. Proponiamo di pubblicare ogni anno, accanto alla spesa sul PIL, il rapporto tra contribuenti e pensionati con perimetri omogenei, il rapporto tra prima pensione e ultimo stipendio netto e la povertà tra gli anziani. Separare i risultati per genere e continuità lavorativa renderebbe visibile chi sostiene il costo delle riforme.</p></div>
 <h4>Fonti e metodo</h4>
 <p><a className="source-link" href="https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.49951.montante-contributivo.html">INPS · Calcolo del montante ↗</a></p>
<p><a className="source-link" href="https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.10.osservatorio-su-prestazioni-pensionistiche-e-beneficiari-i-dati-2025.html">INPS · Beneficiari e prestazioni 2025 ↗</a></p>
<p><a className="source-link" href="https://www.istat.it/comunicato-stampa/indicatori-demografici-anno-2025/">ISTAT · Indicatori demografici 2025 ↗</a></p>
<p><a className="source-link" href="https://www.istat.it/wp-content/uploads/2026/08/Previsioni-popolazione-residente-famiglie-forze-lavoro.pdf#page=10">ISTAT · Previsioni della forza lavoro, pag. 10 ↗</a></p>
<p><a className="source-link" href="https://www.ansa.it/sito/notizie/economia/pmi/2026/09/22/rgs-spesa-pensioni-sale-fino-al-2041-picco-al-171-del-pil_540fbd6c-0ccf-4108-a31b-ed0f809b816a.html">ANSA · Proiezioni RGS, 22 settembre 2026 ↗</a></p>
<p><a className="source-link" href="https://italiaindati.com/il-sistema-pensionistico-italiano/">Italia in dati · Serie RGS e quadro 2025 ↗</a></p>
 </article>
}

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
const educationEU = [["Irlanda",96,66.8],["Lussemburgo",92.3,65.2],["Lituania",96.6,60.8],["Cipro",90,60],["Paesi Bassi",89.9,56.1],["Francia",89.9,55.8],["Svezia",90.2,53.6],["Belgio",89,52.7],["Danimarca",84.9,52.5],["Spagna",75.5,52.5],["Malta",85.6,49.5],["Polonia",95.2,45.2],["Lettonia",90.8,44.7],["Estonia",88.2,44.3],["Austria",89.4,43.7],["Grecia",92.2,42.8],["Slovenia",93,42.8],["Portogallo",85.2,42.5],["Croazia",96.4,42],["Bulgaria",87,41.2],["Germania",85.9,40.9],["Finlandia",88.7,38.2],["Slovacchia",91.3,36.3],["Cechia",93,36],["Ungheria",87.6,32.6],["Italia",80.9,31.1],["Romania",78.6,23]];
const peers = [['Italia',80.9,31.1],['UE',86.5,44.8],['Regno Unito',89,61.2],['Germania',85.9,40.9],['Francia',89.9,55.8],['Spagna',75.5,52.5],['Giappone',null,67.5],['Corea del Sud',99,71.1]];
function EducationTable({data,caption}){
 return <div className="table-scroll" tabIndex={0} role="region" aria-label={caption}>
 <table className="comparison-table" style={{minWidth:0,tableLayout:'fixed'}}>
 <caption>{caption}</caption><thead><tr>{['Paese','Almeno diploma','Titolo terziario'].map(h=><th key={h} scope="col" style={{padding:5,overflowWrap:'anywhere'}}>{h}</th>)}</tr></thead>
 <tbody>{data.map(([name,d,t])=><tr key={name} style={{background:name==='Italia'?'#e6eee8':'transparent'}}><th style={{padding:5,overflowWrap:'anywhere'}} scope="row">{name}</th><td style={{padding:5}}>{d===null?'n.d.':(d===89||d===99?'≈ ':'')+format(d,1)}</td><td style={{padding:5,background:'linear-gradient(to right,#245c481a '+t+'%,transparent '+t+'%)'}}>{format(t,1)}</td></tr>)}</tbody></table></div>
}
function EducationStudy(){
 return <article className="analysis" id="istruzione-lavoro" aria-labelledby="titolo-studi">
 <div className="analysis-intro"><small>18 DICEMBRE 2026 / ISTRUZIONE E LAVORO</small>
 <h3 id="titolo-studi">Formiamo i giovani, ma sappiamo trattenerli?</h3>
 <p>Su 1.000 giovani tra 25 e 34 anni, 311 in Italia hanno un titolo terziario, contro 448 nell’Unione europea. Tra gli italiani con una laurea di secondo livello che lavorano all’estero a cinque anni dal titolo, quasi uno su tre dice di essere partito perché in Italia mancavano opportunità adeguate.</p></div>
 <h4>01 / Dove si apre il divario</h4>
 <p>Nel 2025 l’Italia è al 26° posto su 27 per istruzione terziaria. Il divario con la media UE è di 5,6 punti percentuali per chi ha almeno un diploma e sale a 13,7 per chi ha un titolo terziario. In Spagna meno giovani raggiungono il primo traguardo rispetto all’Italia, ma oltre la metà raggiunge il secondo.</p>
 <EducationTable data={peers} caption="Titoli di studio tra i 25 e i 34 anni · 2025"/>
 <p className="metric-note">Le colonne si sovrappongono. La prima comprende la secondaria superiore e i livelli successivi (ISCED 3–8). La seconda comprende lauree, dottorati e percorsi terziari brevi (ISCED 5–8). In Italia il 49,9% si ferma ai livelli 3–4. Le quote descrivono i residenti di questa età, indipendentemente dal Paese di formazione. Per il Giappone manca qui un dato comparabile sul diploma.</p>
 <details><summary style={{cursor:'pointer',fontWeight:700}}>Confronta tutti i 27 Paesi UE</summary><EducationTable data={educationEU} caption="Paesi ordinati per istruzione terziaria · 2025"/></details>
 <p className="metric-note"><a href="https://ec.europa.eu/eurostat/databrowser/view/edat_lfse_03/default/table?lang=en">Eurostat · EDAT_LFSE_03</a> · OCSE Education GPS per <a href="https://gpseducation.oecd.org/CountryProfile?primaryCountry=GBR&amp;topic=EO">Regno Unito</a>, <a href="https://gpseducation.oecd.org/CountryProfile?primaryCountry=JPN&amp;topic=EO">Giappone</a> e <a href="https://gpseducation.oecd.org/CountryProfile?primaryCountry=KOR&amp;topic=EO">Corea del Sud</a>.</p>
 <h4>02 / Come abbiamo scelto i Paesi</h4>
 <p>Regno Unito, Germania, Francia, Spagna e Giappone risultano i cinque più vicini all’Italia combinando superficie, popolazione, densità e PIL nominale. Il Giappone ha più del doppio degli abitanti italiani. La somiglianza complessiva lascia quindi differenze importanti. Abbiamo aggiunto la Corea del Sud per confrontare un’altra economia industriale asiatica.</p>
 <p className="metric-note">Elaborazione noi. sui <a href="https://databank.worldbank.org/source/world-development-indicators">World Development Indicators 2024</a>. Per ogni Paese con dati completi abbiamo sommato i quadrati dei logaritmi dei rapporti con l’Italia, a pesi uguali. Serie AG.SRF.TOTL.K2, SP.POP.TOTL, EN.POP.DNST e NY.GDP.MKTP.CD. La densità dipende anche da popolazione e territorio, perciò la scelta dei pesi influenza l’ordine.</p>
 <h4>03 / Chi parte e perché</h4>
 <div className="insight-grid"><div><h4>Espatri registrati</h4><p>Tra il 2008 e il 2020, per ogni 1.000 italiani residenti di 25–34 anni con diploma, ISTAT registra 41,6 espatri tra gli uomini e 38,5 tra le donne. Tra i laureati sono rispettivamente 91,6 e 59,6. I flussi cumulati sono rapportati alla popolazione media di ciascun gruppo nei tredici anni. Non misurano la probabilità individuale di partire dopo gli studi.</p>
 <p>Per i diplomati il saldo tra rientri e partenze è di circa −91.000. Questi registri non dicono quanti siano partiti per insoddisfazione lavorativa.</p>
 <a className="source-link" href="https://www.istat.it/storage/rapporto-annuale/2021/Capitolo_3.pdf#page=11">ISTAT · Rapporto 2021, figura 3.7 ↗</a></div>
 <div><h4>Lavoro all’estero</h4><p>Nell’indagine AlmaLaurea del 2024, tra gli occupati italiani con laurea di secondo livello lavora all’estero il 4,1% a un anno dal titolo e il 4,6% a cinque anni. Sono due gruppi diversi. A cinque anni si arriva all’11,3% in informatica e ICT, al 10,3% nelle scienze e all’8,2% in ingegneria industriale e dell’informazione.</p>
 <p>Fra chi lavora all’estero a cinque anni, il 32% cita un’offerta interessante, il 31,1% la mancanza di occasioni adeguate in Italia e il 9,9% la scarsità di fondi per la ricerca. Altri indicano studio, famiglia o trasferimento aziendale.</p>
 <a className="source-link" href="https://www.almalaurea.it/document-download/29057#page=155">AlmaLaurea · Rapporto 2025, cap. 9.3 ↗</a></div></div>
 <div className="metric-card"><h4>Quanti partono per mancanza di opportunità?</h4><p>Applicando il 31,1% al 4,6% si stimano circa 14 persone ogni 1.000 occupati italiani con laurea di secondo livello a cinque anni dal titolo. Includendo anche chi cita la carenza di fondi per la ricerca si arriva a 19 su 1.000. La stima riguarda chi lavora ancora all’estero al momento dell’indagine. Non include chi è già rientrato.</p></div>
 <p>Nel 2019–2024 il saldo migratorio con l’estero dei laureati di 25–34 anni è stato di −78.000 per i cittadini italiani e +88.000 per gli stranieri. Il saldo complessivo è positivo per quasi 10.000 persone. La cittadinanza non rivela dove ciascuno abbia studiato o se svolga un lavoro coerente con il titolo.</p>
 <a className="source-link" href="https://www.istat.it/comunicato-stampa/migrazioni-interne-e-internazionali-della-popolazione-residente-anni-2024-2025/">ISTAT · Migrazioni 2024–2025 ↗</a>
 <h4>04 / Quanto vale lo stipendio all’estero?</h4>
 <p>A cinque anni dalla laurea, AlmaLaurea rileva in media 1.788 euro netti al mese in Italia e 2.891 all’estero. La differenza nominale è del 61,7%. Cambiano anche le professioni e la diffusione del part-time. Su una scala da 1 a 10, chi lavora all’estero valuta le prospettive di carriera 7,8 contro 7,2 e la flessibilità degli orari 7,9 contro 7,1.</p>
 <p>Quale stipendio servirebbe per mantenere un potere d’acquisto simile? Con i prezzi medi del 2024, a 1.788 euro italiani corrispondono circa <strong>1.998 euro in Francia e 2.002 in Germania</strong>. Sono soglie indicative. Per misurare il vantaggio effettivo occorrerebbero le retribuzioni per destinazione e le spese locali, soprattutto gli affitti.</p>
 <p className="metric-note">Calcolo sui <a href="https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/1809.pdf#page=7">livelli dei prezzi Eurostat dei consumi individuali effettivi</a>. Moltiplichiamo 1.788 per l’indice di destinazione (109,2 o 109,4) e dividiamo per quello italiano (97,7). Il paniere include anche servizi finanziati dal settore pubblico.</p>
 <h4>05 / Quanto investiamo nella formazione?</h4>
 <p>Per un percorso regolare dalla scuola dell’infanzia alla laurea magistrale stimiamo circa <strong>239.000 dollari a parità di potere d’acquisto</strong> di spesa pubblica. Per un percorso fino al diploma la stima è di circa 194.000. Sono ordini di grandezza ottenuti applicando a tutti gli anni di studio la spesa media italiana del 2022.</p>
 <div className="analysis-next"><ul><li>Infanzia · 3 anni a circa 9.900 dollari, valore approssimato dal grafico OCSE.</li><li>Primaria e secondaria · 13 anni a 12.666 dollari, usando la media dalla primaria al post-secondario non terziario.</li><li>Università · 5 anni a 8.992 dollari, media del terziario inclusa la ricerca.</li></ul></div>
 <p>Moltiplicare il costo di formazione per il saldo degli espatri darebbe una misura fuorviante della perdita fiscale. Servirebbero anche il luogo di formazione, gli anni trascorsi all’estero, i rientri, i redditi e le imposte che ciascuno avrebbe pagato restando in Italia. Lo stesso criterio vale per chi arriva.</p>
 <a className="source-link" href="https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/09/education-at-a-glance-2025-country-notes_9749f4ff/italy_3f45a89b/5cc616ce-en.pdf#page=6">OCSE · Education at a Glance 2025, Italia, figura 5 ↗</a>
 <h4>06 / Come favorire il rientro</h4>
 <p>In Irlanda il programma <i>Back for Business</i> affianca chi torna o progetta di tornare per avviare un’impresa. Offre tutoraggio e confronto tra imprenditori. È un modello da valutare anche in Italia, tenendo conto che alcuni partecipanti sarebbero rientrati comunque.</p>
 <a className="source-link" href="https://www.oecd.org/en/publications/oecd-economic-surveys-croatia-2026_b52e3ac0-en/full-report/addressing-demographic-challenges_9211dbc7.html">OCSE · Politiche per il rientro e la diaspora ↗</a>
 <div className="analysis-next"><h4>La proposta di noi.</h4><p>Sperimentare un servizio che colleghi diplomati e laureati all’estero con imprese e laboratori italiani. Pubblicare retribuzione, sede e possibilità di crescita prima della candidatura. Offrire lo stesso orientamento a chi arriva con un titolo estero. Confrontare territori simili che attivano il servizio in tempi diversi, misurando dopo uno, tre e cinque anni la permanenza, il salario reale e la coerenza tra studi e lavoro.</p></div>
 </article>
}
export default function Home(){return <><header><a className="logo" href="#home">noi.</a><nav>{['Manifesto','Osservatorio','Scenari','Proposte','Metodologia','Trasparenza','Contatti'].map(x=><a key={x} href={'#'+x.toLowerCase()}>{x}</a>)}</nav></header><main id="home"><section className="hero"><small>ITALIA / PROGETTO DI RICERCA E POLITICA PUBBLICA</small><h1>2030 — 2100<span>.</span></h1><blockquote>«Sortirne tutti insieme è la politica.»</blockquote><p className="muted">Scuola di Barbiana, Lettera a una professoressa, 1967.</p><a className="button" href="#manifesto">Leggi il manifesto ↗</a></section><section id="manifesto"><small>01 / MANIFESTO</small><h2>Cinque pilastri.</h2><div className="grid">{pillars.map(([name,desc],i)=><article key={name}><small>0{i+1}</small><h3>{name}.</h3><p>{desc}</p>{(name==='Istruzione'||name==='Lavoro')&&<a href="#istruzione-lavoro">Studi e lavoro all’estero ↗</a>}{name==='Famiglia'&&<a href="#denatalita">Studio sulla denatalità ↗</a>}</article>)}</div><h3>Economia e responsabilità intergenerazionale</h3><p>Un modello di economia mista considera Stato e mercato strumenti complementari, valutandone risultati e limiti. Le decisioni pubbliche devono tenere conto delle generazioni presenti e future, nel rispetto della Costituzione, delle libertà individuali e del pluralismo democratico.</p></section><section id="osservatorio" className="dark"><small>02 / OSSERVATORIO</small><h2>Conoscere l’Italia.</h2><p>Catalogo degli indicatori per la ricerca. Le analisi pubblicate sono disponibili nell’archivio.</p><a className="button observatory-link" href="#confronto-europa">Confronto europeo</a> <a className="button observatory-link" href="#denatalita">Famiglia e denatalità</a> <a className="button observatory-link" href="#istruzione-lavoro">Istruzione e lavoro</a><div className="catalog">{indicators.map(([name,desc,url])=><article key={name}><h3>{name}</h3><p>{desc}</p>{name==='Famiglia'||name==='Demografia'?<a href="#denatalita">Leggi lo studio sulla denatalità ↗</a>:(name==='Istruzione'||name==='Lavoro')?<a href="#istruzione-lavoro">Leggi lo studio sulla mobilità ↗</a>:<small>DATI DA ACQUISIRE</small>}<p><a href={url}>Fonte istituzionale candidata ↗</a></p></article>)}</div></section><section id="scenari"><small>03 / SCENARI</small><h2>Il tempo delle generazioni.</h2><p><a href="#pensioni">Pensioni dal 2025 al 2070 · Leggi lo studio ↗</a></p><div className="years">{[2030,2040,2050,2075,2100].map(y=><article key={y}><h3>{y}</h3><p>Scenario da elaborare</p></article>)}</div><p>Gli scenari saranno condizionati da ipotesi esplicite e non rappresenteranno previsioni certe.</p></section><section id="proposte"><small>04 / PROPOSTE</small><h2>Archivio delle analisi.</h2><p>Le analisi documentano le evidenze e le domande aperte prima di formulare eventuali proposte.</p><PensionStudy/><EducationStudy/><FamilyStudy/><Comparison/></section><section id="metodologia"><small>05 / METODOLOGIA</small><h2>Dati, ipotesi, decisioni.</h2><p>Distinguere osservazioni, proiezioni e scelte normative. Documentare fonte, unità, periodo, aggiornamento e incertezza. Rendere espliciti i limiti e correggere gli errori.</p></section><section id="trasparenza"><small>06 / TRASPARENZA</small><h2>Progetto in sviluppo.</h2><p>Versione 0.5. Nome provvisorio; verifiche giuridiche pendenti. Organizzazione e finanziamenti non ancora definiti. Nessun sistema di raccolta fondi o iscrizione.</p></section><section id="contatti"><small>07 / CONTATTI</small><h2>Contatti.</h2><p>Canale ufficiale non ancora attivato.</p></section></main><footer><strong>noi.</strong><span>ITALIA / 2030 — 2100 · v0.5</span></footer></>}
