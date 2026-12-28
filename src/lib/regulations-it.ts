// Complete Italian translation of Reborn Racing Sporting Regulations
// Mirrors every section (1-6), article (01-32), table, and cyan recent-update highlight.

export const regulationsItHtml = `
	<div class="reg-disclaimer">
		<strong>Avvertenza:</strong> Qualsiasi uso o copia non autorizzata di questo documento è severamente vietata. È proprietà intellettuale dei suoi autori.
	</div>

	<!-- A Quick Word First -->
	<section class="reg-section" id="it-quick-word" data-reg-target="quick-word">
		<h2 class="reg-section-title">Due parole prima di iniziare</h2>
		<div class="reg-intro-card">
			<p>
				Fondata nel maggio 2025, Reborn Racing si impegna a offrire un'esperienza di sim racing competitiva ma divertente su PC, accogliendo piloti di ogni livello. La lega ospita un campionato stagionale aperto a chiunque.
			</p>
			<p>Il gioco su cui corriamo è <strong>Assetto Corsa</strong>.</p>
			<p>
				Ogni round del campionato prevede una singola sessione di qualifiche, una Gara Principale e una Sprint Race a griglia invertita. Puoi trovare maggiori dettagli sul programma nella <a href="#art-4" class="inline-ref">Sezione 1 - Punto 4</a>.
			</p>
			<p class="reg-staff-heading">Lo Staff di Reborn Racing è composto da:</p>
			<ul class="reg-staff-list">
				<li>
					<span class="role-badge role-badge--admin">Amministratori</span>
					<span>Responsabili della supervisione dell'intera gestione di Reborn Racing, della struttura della lega e dell'applicazione delle decisioni di alto livello.</span>
				</li>
				<li>
					<span class="role-badge role-badge--mod">Moderatori</span>
					<span>Mantengono l'ordine nei canali, forniscono supporto e aiutano a organizzare gli eventi.</span>
				</li>
				<li>
					<span class="role-badge role-badge--fia">Commissari FIA</span>
					<span>Esaminano gli incidenti in pista, le segnalazioni e fanno rispettare il Regolamento Sportivo.</span>
				</li>
			</ul>
			<p class="reg-mod-note">
				Lo Staff si riserva il diritto di modificare questo documento in qualsiasi momento.<br />
				Le parti aggiunte o modificate di recente saranno <span class="v11-mark">evidenziate in ciano</span>.
			</p>
		</div>
	</section>

	<!-- SECTION 1 -->
	<section class="reg-section" id="it-section-1" data-reg-target="section-1">
		<p class="reg-section-kicker">Sezione 1</p>
		<h2 class="reg-section-title">Informazioni Generali</h2>

		<article class="reg-article" id="it-art-1" data-reg-target="art-1">
			<div class="reg-article-head">
				<span class="reg-article-num">01</span>
				<h3>Iscrizione al campionato</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-1" title="Copia link all'Articolo 1" aria-label="Copia link all'Articolo 1">#</button>
			</div>
			<ol class="reg-ol">
				<li>Qualsiasi pilota PC può iscriversi e gareggiare. I piloti che desiderano partecipare al campionato devono iscriversi tramite il link presente nel canale Discord <code>#register</code> oppure inviando un messaggio privato a un Amministratore.</li>
				<li>Durante l'iscrizione ogni pilota deve specificare il proprio nome utente Discord, il proprio nome da gara e il nome del team se intende correre in una squadra.</li>
				<li>Se due piloti vogliono partecipare nello stesso team come compagni di squadra è sufficiente inserire esattamente lo stesso nome team durante la registrazione oppure comunicarlo a un Amministratore.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-2" data-reg-target="art-2">
			<div class="reg-article-head">
				<span class="reg-article-num">02</span>
				<h3>Cheat e Fair Play</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-2" title="Copia link all'Articolo 2" aria-label="Copia link all'Articolo 2">#</button>
			</div>
			<ol class="reg-ol">
				<li>I cheat in qualsiasi forma sono severamente vietati. Ciò include, a titolo esemplificativo ma non esaustivo, l'uso di software non autorizzati, modifiche hardware o lo sfruttamento di glitch/bug nel simulatore.</li>
				<li>Qualsiasi tentativo di manipolare file della vettura, tempi sul giro, risultati di gara o ottenere un vantaggio sleale rispetto agli altri concorrenti sarà considerato una violazione definitiva.</li>
				<li>I piloti ritenuti colpevoli di cheating verranno immediatamente squalificati dall'evento e banditi in modo permanente dal campionato e dalla community.</li>
				<li>Tutti i concorrenti sono tenuti a rispettare i principi di fair play e sportività in ogni momento.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-3" data-reg-target="art-3">
			<div class="reg-article-head">
				<span class="reg-article-num">03</span>
				<h3>Termini di partecipazione</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-3" title="Copia link all'Articolo 3" aria-label="Copia link all'Articolo 3">#</button>
			</div>
			<ol class="reg-ol">
				<li>
					Iscrivendosi al campionato, i piloti accettano di:
					<ol class="reg-ol-sub">
						<li>Impegnarsi per l'intera durata della stagione;</li>
						<li>Rispettare il Regolamento della stagione in corso;</li>
						<li>Rimanere sul server Discord di Reborn Racing per tutta la durata della stagione.</li>
					</ol>
				</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-4" data-reg-target="art-4">
			<div class="reg-article-head">
				<span class="reg-article-num">04</span>
				<h3>Programma del Round</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-4" title="Copia link all'Articolo 4" aria-label="Copia link all'Articolo 4">#</button>
			</div>
			<ol class="reg-ol">
				<li>
					Ogni evento del campionato si svolgerà il lunedì, secondo il programma riportato di seguito. Tutti gli orari si riferiscono all'ora locale di Roma, Italia (<code>Europe/Rome</code>), incluse eventuali variazioni dell'ora legale.
					<div class="reg-table-wrap">
						<table class="reg-table">
							<thead>
								<tr>
									<th>Sessione</th>
									<th>Durata</th>
									<th>Orario previsto</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>Briefing Piloti Obbligatorio</td>
									<td>5 minuti</td>
									<td class="reg-mono">20:55–21:00</td>
								</tr>
								<tr>
									<td>Qualifiche</td>
									<td>5–7 minuti</td>
									<td class="reg-mono">21:00–21:10</td>
								</tr>
								<tr class="is-highlight">
									<td>Feature Race</td>
									<td>45 minuti</td>
									<td class="reg-mono">21:15–22:00</td>
								</tr>
								<tr>
									<td>Sprint Race (Griglia Invertita Top-8)</td>
									<td>22.5 minuti</td>
									<td class="reg-mono">22:05–22:30</td>
								</tr>
							</tbody>
						</table>
					</div>
				</li>
				<li>Il programma è indicativo e lo Staff può modificare gli orari delle sessioni quando necessario. L'evento si conclude normalmente intorno alle 22:30, lasciando margine per le transizioni tra le sessioni e le procedure post-gara.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-5" data-reg-target="art-5">
			<div class="reg-article-head">
				<span class="reg-article-num">05</span>
				<h3>Sistema di punteggio</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-5" title="Copia link all'Articolo 5" aria-label="Copia link all'Articolo 5">#</button>
			</div>
			<ol class="reg-ol">
				<li>
					Per la Gara Principale i punti saranno assegnati come segue:
					<div class="reg-table-wrap">
						<table class="reg-table reg-table--points">
							<thead>
								<tr>
									<th>Posizione</th>
									<th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td class="pts-row-label">Punti</td>
									<td class="pts-val">25</td><td class="pts-val">18</td><td class="pts-val">15</td><td class="pts-val">12</td><td class="pts-val">10</td><td class="pts-val">8</td><td class="pts-val">6</td><td class="pts-val">4</td><td class="pts-val">2</td><td class="pts-val">1</td>
								</tr>
							</tbody>
						</table>
					</div>
				</li>
				<li>
					Per la Sprint Race i punti saranno assegnati come segue:
					<div class="reg-table-wrap">
						<table class="reg-table reg-table--points">
							<thead>
								<tr>
									<th>Posizione</th>
									<th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td class="pts-row-label">Punti</td>
									<td class="pts-val">13</td><td class="pts-val">10</td><td class="pts-val">8</td><td class="pts-val">7</td><td class="pts-val">6</td><td class="pts-val">5</td><td class="pts-val">4</td><td class="pts-val">3</td><td class="pts-val">2</td><td class="pts-val">1</td>
								</tr>
							</tbody>
						</table>
					</div>
				</li>
				<li>Viene assegnato un punto extra per il giro veloce nella Gara Principale e un punto extra per il giro veloce nella Sprint Race.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-6" data-reg-target="art-6">
			<div class="reg-article-head">
				<span class="reg-article-num">06</span>
				<h3>Aiuti e danni</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-6" title="Copia link all'Articolo 6" aria-label="Copia link all'Articolo 6">#</button>
			</div>
			<ol class="reg-ol">
				<li>ABS e Controllo di Trazione dipendono dalla vettura, il Controllo di Stabilità è <strong>OFF</strong> e la Frizione Automatica è <strong>ON</strong>.</li>
				<li>I danni sono impostati al <strong>100%</strong> in ogni sessione.</li>
				<li>Lo specchietto retrovisore è <strong>FORZATO ON</strong>.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-7" data-reg-target="art-7">
			<div class="reg-article-head">
				<span class="reg-article-num">07</span>
				<h3>Team</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-7" title="Copia link all'Articolo 7" aria-label="Copia link all'Articolo 7">#</button>
			</div>
			<ol class="reg-ol">
				<li>
					Un team può avere un massimo di tre piloti, composti da due piloti titolari e un pilota di riserva. <span class="v11-mark">Solo due piloti per team possono partecipare a un singolo evento e i punti WCC vengono attribuiti automaticamente al team in base ai due piloti che partecipano effettivamente, senza necessità di preavviso.</span>
				</li>
				<li>Se un pilota si ritira dal campionato, un nuovo pilota può prendere il suo posto con lo stesso nome del team mantenendo il bottino di punti costruttori.</li>
				<li>I punti WDC restano sempre attribuiti al pilota che li ha conquistati. I punti WCC sono attribuiti al team per il quale sono stati ottenuti e rimangono a tale team indipendentemente da eventuali trasferimenti successivi.</li>
				<li>I piloti senza compagno di squadra possono essere autorizzati a trasferirsi in un altro team con un sedile libero inviando una richiesta in messaggio privato a un Amministratore / Moderatore su Discord.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-8" data-reg-target="art-8">
			<div class="reg-article-head">
				<span class="reg-article-num">08</span>
				<h3>Idoneità all'evento</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-8" title="Copia link all'Articolo 8" aria-label="Copia link all'Articolo 8">#</button>
			</div>
			<ol class="reg-ol">
				<li>Prima di ogni evento verrà aperto un sondaggio di partecipazione nel canale Discord <code>#signup</code>. Il sondaggio prevede 3 opzioni: <strong>Accepted</strong>, <strong>Denied</strong> e <strong>Tentative</strong>. I piloti devono rispondere entro e non oltre 24 ore dall'orario previsto di inizio dell'evento.</li>
				<li>Selezionare “Accepted” è considerato un impegno. Non confermare con giorni o settimane di anticipo per poi ritirarsi il giorno stesso o poche ore prima dell'evento. Le rinunce dell'ultimo minuto sono consentite solo per validi motivi imprevisti.</li>
				<li>Seleziona “Tentative” solo se intendi realmente partecipare ma non sei ancora certo per motivi personali o esterni. I piloti che selezionano Tentative devono aggiornare la propria scelta su Accepted o Denied almeno 24 ore prima dell'inizio dell'evento.</li>
				<li>La mancata risposta viene considerata come Denied. Si sconsiglia vivamente di lasciare il sondaggio senza risposta, poiché rende più difficile la pianificazione delle presenze ed è considerato mancanza di impegno verso il campionato.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-9" data-reg-target="art-9">
			<div class="reg-article-head">
				<span class="reg-article-num">09</span>
				<h3>Prove libere</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-9" title="Copia link all'Articolo 9" aria-label="Copia link all'Articolo 9">#</button>
			</div>
			<ol class="reg-ol">
				<li>I piloti sono invitati ad allenarsi sul server, attivo 24/7 con una sessione di prove libere per il prossimo evento. Ciò consente allo Staff di valutare in anticipo livello e passo dei piloti.</li>
				<li>Lo Staff e i Commissari FIA hanno l'autorità di intervenire nelle sessioni di pratica, emettendo avvertimenti, espellendo piloti dal server o applicando ulteriori sanzioni disciplinari verso condotte potenzialmente pericolose.</li>
				<li>
					Esempi di condotte che giustificano un intervento includono, a titolo esemplificativo ma non esaustivo:
					<ol class="reg-ol-sub">
						<li>Ostacolare deliberatamente altri piloti;</li>
						<li>Causare intenzionalmente collisioni;</li>
						<li>Interferire deliberatamente con la preparazione di prove o qualifiche di un altro pilota.</li>
					</ol>
				</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-10" data-reg-target="art-10">
			<div class="reg-article-head">
				<span class="reg-article-num">10</span>
				<h3>Scarto (Drop Round)</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-10" title="Copia link all'Articolo 10" aria-label="Copia link all'Articolo 10">#</button>
			</div>
			<ol class="reg-ol">
				<li>Il round con il punteggio più basso di ciascun pilota viene escluso dal totale della classifica Piloti (WDC). Ai fini dello scarto, il risultato di un round include i punti ottenuti sia nella Gara Principale che nella Sprint Race.</li>
				<li>Per la classifica Costruttori (WCC), vengono detratti esclusivamente i punti del pilota scartato relativi a quel round. La detrazione si applica al team rappresentato dal pilota al momento in cui tali punti sono stati conquistati; i punti degli altri membri dello stesso team restano invariati. Se il pilota cambia team durante il campionato, la detrazione si applica comunque al team originario.</li>
				<li>Un evento saltato (zero punti) è idoneo come scarto. Anche una squalifica (DQ) può essere utilizzata come round di scarto.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-11" data-reg-target="art-11">
			<div class="reg-article-head">
				<span class="reg-article-num">11</span>
				<h3>WDC e WCC</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-11" title="Copia link all'Articolo 11" aria-label="Copia link all'Articolo 11">#</button>
			</div>
			<ol class="reg-ol">
				<li>Il pilota che accumula il maggior numero di punti nell'arco della stagione viene proclamato Campione Piloti e riceve un ruolo Discord speciale in riconoscimento del risultato.</li>
				<li>Il team che accumula il maggior numero di punti nell'arco della stagione viene proclamato Campione Costruttori.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-12" data-reg-target="art-12">
			<div class="reg-article-head">
				<span class="reg-article-num">12</span>
				<h3>Parità in classifica</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-12" title="Copia link all'Articolo 12" aria-label="Copia link all'Articolo 12">#</button>
			</div>
			<ol class="reg-ol">
				<li>
					Se due o più piloti o costruttori terminano la stagione con lo stesso numero di punti, la posizione più alta in campionato viene assegnata secondo il seguente ordine:
					<ol class="reg-ol-sub">
						<li>Maggior numero di piazzamenti migliori nelle Gare Principali (confrontando prima i 1° posti, poi i 2° posti, i 3° posti, ecc.);</li>
						<li>Maggior numero di piazzamenti migliori nelle Sprint Race (confrontando prima i 1° posti, poi i 2° posti, ecc.);</li>
						<li><span class="v11-mark">Migliore prestazione complessiva nelle sessioni di qualifica durante la stagione;</span></li>
					</ol>
				</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-13" data-reg-target="art-13">
			<div class="reg-article-head">
				<span class="reg-article-num">13</span>
				<h3>Nickname sul server Discord</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-13" title="Copia link all'Articolo 13" aria-label="Copia link all'Articolo 13">#</button>
			</div>
			<ol class="reg-ol">
				<li>Moderatori e Amministratori gestiscono i nickname del server. I piloti non possono cambiare il proprio nickname Discord durante il campionato. Dopo la registrazione, un Moderatore o Amministratore assegnerà un nickname corrispondente al nome da gara indicato.</li>
				<li>Cambiare nickname sul server non modifica automaticamente il nome del pilota nella lobby di Assetto Corsa: i piloti restano responsabili dell'utilizzo del proprio nome registrato in gioco.</li>
			</ol>
		</article>
	</section>

	<!-- SECTION 2 -->
	<section class="reg-section" id="it-section-2" data-reg-target="section-2">
		<p class="reg-section-kicker">Sezione 2</p>
		<h2 class="reg-section-title">Problemi legati al gioco</h2>

		<article class="reg-article" id="it-art-14" data-reg-target="art-14">
			<div class="reg-article-head">
				<span class="reg-article-num">14</span>
				<h3>Disconnessioni dei piloti</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-14" title="Copia link all'Articolo 14" aria-label="Copia link all'Articolo 14">#</button>
			</div>
			<ol class="reg-ol">
				<li>Se avviene una disconnessione durante le Qualifiche, il pilota può rientrare in sessione e completarla nel tempo rimanente.</li>
				<li>Se avviene una disconnessione durante la Gara Principale o la Sprint Race, il pilota può rientrare in sessione e completarla nei giri rimanenti.</li>
				<li>Se un pilota non rientra, verrà classificato in base alla distanza percorsa al momento della disconnessione rispetto agli altri piloti, secondo i risultati registrati dal server.</li>
				<li>La regola di riavvio della sessione si applica a tutte le sessioni competitive (Qualifiche, Gara Principale e Sprint Race). Una sessione può essere riavviata se almeno un terzo dei piloti connessi all'inizio della sessione si disconnette entro lo stesso intervallo di 60 secondi.</li>
				<li>Singole disconnessioni isolate non costituiscono in alcun caso motivo di riavvio della sessione. Tuttavia, il Direttore di Gara o un Amministratore ha facoltà discrezionale esclusiva di ordinare un riavvio completo da zero all'inizio di un evento qualora lo ritenga necessario.</li>
			</ol>
		</article>
	</section>

	<!-- SECTION 3 -->
	<section class="reg-section" id="it-section-3" data-reg-target="section-3">
		<p class="reg-section-kicker">Sezione 3</p>
		<h2 class="reg-section-title">Qualifiche</h2>

		<article class="reg-article" id="it-art-15" data-reg-target="art-15">
			<div class="reg-article-head">
				<span class="reg-article-num">15</span>
				<h3>Scia / Tow</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-15" title="Copia link all'Articolo 15" aria-label="Copia link all'Articolo 15">#</button>
			</div>
			<ol class="reg-ol">
				<li>
					La scia / tow è consentita alle seguenti condizioni:
					<ol class="reg-ol-sub">
						<li>Un pilota che raggiunge una vettura più lenta può spostarsi momentaneamente fuori traiettoria per sfruttare la scia.</li>
						<li>La manovra deve essere eseguita in sicurezza e senza ostacolare altre vetture in pista.</li>
					</ol>
				</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-16" data-reg-target="art-16">
			<div class="reg-article-head">
				<span class="reg-article-num">16</span>
				<h3>Impeding (Ostacolo in qualifica)</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-16" title="Copia link all'Articolo 16" aria-label="Copia link all'Articolo 16">#</button>
			</div>
			<ol class="reg-ol">
				<li>Un pilota commette impeding in qualifica quando, mentre un altro pilota sta effettuando un giro cronometrato, ostacola inutilmente, altera la traiettoria o compromette la capacità di quel pilota di completare il giro senza un valido motivo. Ciò include rimanere sulla traiettoria ideale a velocità significativamente ridotta, spostarsi davanti a una vettura più veloce o effettuare un cambio di direzione evitabile che costringe il pilota in arrivo a frenare, cambiare linea o abortire il giro.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-17" data-reg-target="art-17">
			<div class="reg-article-head">
				<span class="reg-article-num">17</span>
				<h3>Teletrasporto e rientro ai box</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-17" title="Copia link all'Articolo 17" aria-label="Copia link all'Articolo 17">#</button>
			</div>
			<ol class="reg-ol">
				<li>L'opzione di teletrasporto durante le qualifiche è disabilitata; i piloti devono sempre rientrare guidando fino al proprio box. L'utilizzo dell'opzione “Back to pits” è severamente vietato salvo quando la vettura è già ferma all'interno del proprio stallo ai box (es. per modificare il setup).</li>
			</ol>
		</article>
	</section>

	<!-- SECTION 4 -->
	<section class="reg-section" id="it-section-4" data-reg-target="section-4">
		<p class="reg-section-kicker">Sezione 4</p>
		<h2 class="reg-section-title">Gara e Sprint</h2>

		<article class="reg-article" id="it-art-18" data-reg-target="art-18">
			<div class="reg-article-head">
				<span class="reg-article-num">18</span>
				<h3>Griglia di partenza</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-18" title="Copia link all'Articolo 18" aria-label="Copia link all'Articolo 18">#</button>
			</div>
			<ol class="reg-ol">
				<li>La griglia di partenza viene formata in base ai tempi più veloci ottenuti da ciascun pilota nelle Qualifiche.</li>
				<li><span class="v11-mark">Per la Sprint Race, la griglia viene definita invertendo l'ordine di arrivo provvisorio della Feature Race, senza considerare eventuali penalità di tempo post-gara (che verranno applicate al termine dell'intero evento).</span></li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-19" data-reg-target="art-19">
			<div class="reg-article-head">
				<span class="reg-article-num">19</span>
				<h3>Pit Stop, Gomme e Rifornimento</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-19" title="Copia link all'Articolo 19" aria-label="Copia link all'Articolo 19">#</button>
			</div>
			<ol class="reg-ol">
				<li>Eventuali obblighi di pit stop, rifornimento o mescole gomme saranno specificati nel canale Discord dedicato al relativo campionato.</li>
				<li>I piloti possono oltrepassare le linee di ingresso o uscita box rimanendo in pista, purché non interferiscano con le vetture in ingresso o in uscita dalla pit lane.</li>
				<li>I piloti che entrano o escono dalla pit lane devono utilizzare le corsie designate e farlo in sicurezza, senza creare situazioni pericolose o ostacolare altre vetture.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-20" data-reg-target="art-20">
			<div class="reg-article-head">
				<span class="reg-article-num">20</span>
				<h3>Bandiere blu</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-20" title="Copia link all'Articolo 20" aria-label="Copia link all'Articolo 20">#</button>
			</div>
			<ol class="reg-ol">
				<li>Alla comparsa della bandiera blu, il pilota deve cedere la traiettoria ideale e agevolare il sorpasso da parte della vettura che lo sta doppiando.</li>
				<li>Il pilota doppiato deve lasciare passare la vettura più veloce entro tre (3) curve o alla prima occasione sicura disponibile.</li>
				<li>I piloti che non rispettano le bandiere blu saranno soggetti alla penalità standardizzata prevista dalla <a href="#art-31" class="inline-ref">Sezione 6 - Punto 31.3</a>.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-21" data-reg-target="art-21">
			<div class="reg-article-head">
				<span class="reg-article-num">21</span>
				<h3>Safety Car</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-21" title="Copia link all'Articolo 21" aria-label="Copia link all'Articolo 21">#</button>
			</div>
			<ol class="reg-ol">
				<li>La Safety Car (SC) può essere schierata per motivi di sicurezza quando è necessario neutralizzare la gara.</li>
				<li>Durante il periodo di Safety Car, i piloti devono ridurre la velocità, mantenere un'andatura sicura e costante e conservare distanze adeguate dalla vettura davanti. Sorpassi e guida affiancata sono vietati.</li>
				<li>
					L'utilizzo della Safety Car seguirà una delle due modalità seguenti, comunicata chiaramente durante il Briefing Piloti obbligatorio pre-gara:
					<div class="sc-modes">
						<div class="sc-mode-card">
							<h4>Automatica</h4>
							<p>Alla comparsa del segnale SC, viene schierata una Safety Car automatizzata. I piloti devono accodarsi mantenendo un'andatura sicura e costante. Quando viene inviato il segnale di rientro ai box (“SC in this lap”), il leader deve lasciare spazio sufficiente alla Safety Car per rientrare in pit lane in sicurezza.</p>
							<p class="sc-resume-label">La gara riprende quando:</p>
							<ol class="reg-ol-sub">
								<li>Viene mostrato il segnale “SC in this lap”.</li>
								<li>La Safety Car accelera per rientrare ai box.</li>
								<li>Il leader riavvia la gara accelerando a ritmo gara prima della linea del traguardo del giro corrente.</li>
							</ol>
						</div>
						<div class="sc-mode-card">
							<h4>SC Reale</h4>
							<p>Alla comparsa del segnale SC, entra in pista una Safety Car guidata da un pilota umano. I piloti devono accodarsi mantenendo un'andatura sicura e costante. Quando viene inviato il segnale “SC in this lap”, il leader deve lasciare spazio sufficiente alla Safety Car per rientrare in pit lane in sicurezza.</p>
							<p class="sc-resume-label">La gara riprende quando:</p>
							<ol class="reg-ol-sub">
								<li>Viene mostrato il segnale “SC in this lap”.</li>
								<li>La Safety Car accelera per rientrare ai box.</li>
								<li>Il leader riavvia la gara accelerando a ritmo gara prima della linea del traguardo del giro corrente.</li>
							</ol>
						</div>
					</div>
				</li>
				<li>Il leader non deve accelerare e successivamente decelerare deliberatamente per controllare il tempismo della ripartenza.</li>
				<li>Alla ripartenza della gara, i sorpassi restano vietati fino al superamento della linea di partenza/arrivo, salvo quando la vettura davanti esce di pista o è chiaramente rallentata da un problema meccanico o di altra natura.</li>
			</ol>
		</article>
	</section>

	<!-- SECTION 5 -->
	<section class="reg-section" id="it-section-5" data-reg-target="section-5">
		<p class="reg-section-kicker">Sezione 5</p>
		<h2 class="reg-section-title">Standard di guida</h2>

		<article class="reg-article" id="it-art-22" data-reg-target="art-22">
			<div class="reg-article-head">
				<span class="reg-article-num">22</span>
				<h3>Principi generali</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-22" title="Copia link all'Articolo 22" aria-label="Copia link all'Articolo 22">#</button>
			</div>
			<ol class="reg-ol">
				<li>I piloti devono correre in modo pulito e rispettoso in ogni momento, dando priorità alla competizione leale e alla sicurezza in pista.</li>
				<li>Sia il pilota che attacca sia quello che difende condividono il dovere continuo di evitare il contatto ove ragionevolmente possibile.</li>
				<li>Gli incidenti di gara possono nascere da situazioni molto particolari e difficili da categorizzare. Queste norme forniscono chiarezza e linee guida, ma non limitano il potere discrezionale dei Commissari.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-23" data-reg-target="art-23">
			<div class="reg-article-head">
				<span class="reg-article-num">23</span>
				<h3>Spazio in pista (Racing Room)</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-23" title="Copia link all'Articolo 23" aria-label="Copia link all'Articolo 23">#</button>
			</div>
			<ol class="reg-ol">
				<li>In ingresso curva, il pilota che difende deve lasciare spazio sufficiente all'attaccante se quest'ultimo ha stabilito una sovrapposizione significativa al punto di inserimento (turn-in).</li>
				<li>Per turn-in si intende il punto in cui il pilota effettua una sterzata deliberata verso il punto di corda.</li>
				<li>Un pilota che difende non può alterare sensibilmente il proprio normale comportamento di frenata o inserimento in reazione all'attaccante al fine di eliminare una sovrapposizione già stabilita.</li>
				<li>La sovrapposizione significativa è stabilita quando l'asse anteriore della vettura attaccante raggiunge approssimativamente la metà della vettura che difende al momento del turn-in.</li>
				<li>Per spazio sufficiente si intende almeno la larghezza di una vettura entro i limiti della pista.</li>
				<li>Se un attaccante stabilisce una sovrapposizione significativa progressivamente durante una curva con una manovra controllata, entrambi i piloti devono lasciare spazio sufficiente ed evitare contatti. Un inserimento tardivo o incontrollato (“divebomb”) non conferisce diritto allo spazio.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-24" data-reg-target="art-24">
			<div class="reg-article-head">
				<span class="reg-article-num">24</span>
				<h3>Sorpassi</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-24" title="Copia link all'Articolo 24" aria-label="Copia link all'Articolo 24">#</button>
			</div>
			<ol class="reg-ol">
				<li>Un pilota non può completare un sorpasso mentre si trova fuori dai limiti della pista. Le linee bianche fanno parte della pista; la vettura è considerata fuori pista solo quando tutte e quattro le ruote superano il bordo esterno della linea bianca, salvo diversa indicazione pre-evento per curve specifiche.</li>
				<li>Un pilota attaccante non deve rientrare in traiettoria o tagliare la strada al difendente prima di averlo superato completamente.</li>
				<li>Un tentativo di sorpasso sarà penalizzato se l'attaccante frena nettamente più tardi rispetto al proprio riferimento nei giri precedenti e, di conseguenza, perde il controllo, manca il punto di corda entro i limiti della pista o causa un contatto con il difendente.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-25" data-reg-target="art-25">
			<div class="reg-article-head">
				<span class="reg-article-num">25</span>
				<h3>Difesa della posizione</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-25" title="Copia link all'Articolo 25" aria-label="Copia link all'Articolo 25">#</button>
			</div>
			<ol class="reg-ol">
				<li>Un pilota non può difendere la propria posizione trovandosi fuori dai limiti della pista.</li>
				<li>Il pilota che difende può effettuare un solo cambio di direzione preventivo in rettilineo, purché iniziato prima della zona di frenata e non in reazione diretta a un attaccante in avvicinamento. Qualsiasi cambio di direzione reattivo è severamente vietato come blocco illegale. Dopo la mossa preventiva, il pilota deve mantenere la linea scelta.</li>
				<li>In difesa non è consentito alcun cambio di direzione anomalo o reattivo finalizzato a impedire un tentativo di sorpasso.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-26" data-reg-target="art-26">
			<div class="reg-article-head">
				<span class="reg-article-num">26</span>
				<h3>Assistenza antisportiva</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-26" title="Copia link all'Articolo 26" aria-label="Copia link all'Articolo 26">#</button>
			</div>
			<ol class="reg-ol">
				<li>I piloti non sono obbligati a difendere la propria posizione e possono scegliere di non ingaggiare duelli difensivi, purché mantengano passo e traiettoria normali.</li>
				<li>
					Qualsiasi deviazione deliberata dal proprio normale comportamento di gara volta ad agevolare un altro concorrente (esclusi i compagni di squadra) è vietata. Ciò include, ma non si limita a:
					<ol class="reg-ol-sub">
						<li>Alzare il piede o rallentare intenzionalmente;</li>
						<li>Coordinare scambi di posizione.</li>
					</ol>
				</li>
				<li>Il pilota ritenuto in violazione dell'Articolo 26.2 sarà penalizzato ai sensi dell'<a href="#art-31" class="inline-ref">Articolo 31.3, Sezione 6</a> del Regolamento Sportivo.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-27" data-reg-target="art-27">
			<div class="reg-article-head">
				<span class="reg-article-num">27</span>
				<h3>Rientro in pista</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-27" title="Copia link all'Articolo 27" aria-label="Copia link all'Articolo 27">#</button>
			</div>
			<ol class="reg-ol">
				<li>Se un pilota esce di pista, deve rientrare in sicurezza senza ostacolare le vetture in pista né creare situazioni pericolose.</li>
				<li>I piloti che rientrano in pista devono dare la precedenza al traffico in arrivo sulla traiettoria di gara.</li>
			</ol>
		</article>
	</section>

	<!-- SECTION 6 -->
	<section class="reg-section" id="it-section-6" data-reg-target="section-6">
		<p class="reg-section-kicker">Sezione 6</p>
		<h2 class="reg-section-title">Penalità e Commissari</h2>

		<div class="reg-callout">
			Le penalità e i punti di penalità sulla Super Licenza possono accumularsi per più infrazioni nel corso dello stesso evento.
		</div>

		<article class="reg-article" id="it-art-28" data-reg-target="art-28">
			<div class="reg-article-head">
				<span class="reg-article-num">28</span>
				<h3>Segnalazione incidenti</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-28" title="Copia link all'Articolo 28" aria-label="Copia link all'Articolo 28">#</button>
			</div>
			<ol class="reg-ol">
				<li>Un incidente ritenuto meritevole di investigazione può essere segnalato ai Commissari dopo l'evento nel canale Discord dedicato <code>#report</code>. Le segnalazioni devono essere inviate entro <strong>48 ore</strong> dalla fine programmata dell'evento, consultabile dalla pagina del campionato (<a href="https://ac.rebornracing.com" target="_blank" rel="noopener noreferrer" class="inline-ref">ac.rebornracing.com</a>).</li>
				<li>Incidenti in pista e impeding in qualifica possono essere segnalati da qualsiasi pilota che abbia preso parte all'evento utilizzando il proprio replay. Ogni segnalazione può riguardare un solo incidente.</li>
				<li>Ogni segnalazione deve indicare sessione (Qualifiche, Gara Principale o Sprint Race), giro e curva, una descrizione dal punto di vista di chi segnala e il file replay <code>.acreplay</code> corrispondente. <span class="v11-mark">Se un pilota non dispone del file .acreplay può richiederlo a un Amministratore.</span></li>
				<li>
					Qualsiasi video allegato alla segnalazione deve rispettare i seguenti requisiti:
					<ol class="reg-ol-sub">
						<li>La clip deve mostrare chiaramente l'incidente;</li>
						<li>La durata non deve superare un (1) minuto e non deve essere registrata con dispositivi esterni.</li>
					</ol>
				</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-29" data-reg-target="art-29">
			<div class="reg-article-head">
				<span class="reg-article-num">29</span>
				<h3>Lag / Problemi di connessione</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-29" title="Copia link all'Articolo 29" aria-label="Copia link all'Articolo 29">#</button>
			</div>
			<ol class="reg-ol">
				<li>Problemi di connessione giustificano un richiamo o un provvedimento se la connessione instabile crea difficoltà alle vetture che seguono o sorpassano, oppure se causa direttamente o indirettamente un incidente.</li>
				<li>Dopo aver ricevuto <span class="v11-mark">un</span> richiamo per connessione, il pilota avrà un'ultima opportunità per dimostrare che la propria connessione è stabile e idonea alle gare. In caso contrario verrà escluso dal campionato.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-30" data-reg-target="art-30">
			<div class="reg-article-head">
				<span class="reg-article-num">30</span>
				<h3>Collaborazione con i Commissari</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-30" title="Copia link all'Articolo 30" aria-label="Copia link all'Articolo 30">#</button>
			</div>
			<ol class="reg-ol">
				<li>I piloti sono tenuti a collaborare con i Commissari al meglio delle proprie possibilità, fornendo tutte le informazioni e prove necessarie per un corretto svolgimento dell'investigazione.</li>
				<li>I piloti segnalati sono tenuti a fornire la propria versione dell'incidente se contattati da un Commissario FIA.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-31" data-reg-target="art-31">
			<div class="reg-article-head">
				<span class="reg-article-num">31</span>
				<h3>Penalità</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-31" title="Copia link all'Articolo 31" aria-label="Copia link all'Articolo 31">#</button>
			</div>
			<ol class="reg-ol">
				<li>I piloti ritenuti responsabili di un incidente possono ricevere penalità post-gara dai Commissari.</li>
				<li>
					I Commissari FIA possono applicare le seguenti penalità:
					<ol class="reg-ol-sub">
						<li>5 secondi di penalità;</li>
						<li>10 secondi di penalità;</li>
						<li>20 secondi di penalità;</li>
						<li>Squalifica.</li>
					</ol>
				</li>
				<li>
					Alcuni incidenti e violazioni prevedono penalità standardizzate:
					<div class="reg-table-wrap">
						<table class="reg-table">
							<thead>
								<tr>
									<th>Incidente / Violazione</th>
									<th class="col-right">Penalità</th>
								</tr>
							</thead>
							<tbody>
								<tr><td>Spingere un altro pilota fuori pista</td><td class="col-right"><span class="pen-badge pen-badge--s5">5 secondi</span></td></tr>
								<tr><td>Causare una collisione</td><td class="col-right"><span class="pen-badge pen-badge--s5">5 secondi</span></td></tr>
								<tr><td>Rientro in pista non sicuro</td><td class="col-right"><span class="pen-badge pen-badge--s10">10 secondi</span></td></tr>
								<tr><td>Rientro in pista non sicuro che causa una collisione</td><td class="col-right"><span class="pen-badge pen-badge--s20">20 secondi</span></td></tr>
								<tr><td>Assistenza antisportiva</td><td class="col-right"><span class="pen-badge pen-badge--dq">Squalifica</span></td></tr>
								<tr><td>Weaving in rettilineo</td><td class="col-right"><span class="pen-badge pen-badge--s5">5 secondi</span></td></tr>
								<tr><td>Movimento in frenata</td><td class="col-right"><span class="pen-badge pen-badge--s5">5 secondi</span></td></tr>
								<tr><td>Ingresso o uscita box non sicuri</td><td class="col-right"><span class="pen-badge pen-badge--s5">5 secondi</span></td></tr>
								<tr><td>Uscita di pista con vantaggio</td><td class="col-right"><span class="pen-badge pen-badge--s5">5 secondi</span></td></tr>
								<tr><td>Impeding (ostacolo in qualifica)</td><td class="col-right"><span class="pen-badge pen-badge--s5">5 secondi</span></td></tr>
								<tr><td>Bandiere blu non rispettate</td><td class="col-right"><span class="pen-badge pen-badge--s5">5 secondi</span></td></tr>
								<tr><td>Ripartenza SC - sorpasso prima del traguardo</td><td class="col-right"><span class="pen-badge pen-badge--s10">10 secondi</span></td></tr>
								<tr><td>Sorpasso in regime di Safety Car</td><td class="col-right"><span class="pen-badge pen-badge--s20">20 secondi</span></td></tr>
							</tbody>
						</table>
					</div>
				</li>
				<li>
					I Commissari possono applicare penalità più severe o più lievi rispetto a quelle predefinite tenendo conto di:
					<ol class="reg-ol-sub">
						<li>Natura dell'infrazione;</li>
						<li>Grado di responsabilità del pilota;</li>
						<li>Conseguenze per i piloti coinvolti;</li>
						<li>Ogni altra circostanza rilevante.</li>
					</ol>
				</li>
				<li>
					Salvo diversa indicazione, tutte le penalità (esclusa la squalifica) sono convertite in penalità di tempo post-gara:
					<ol class="reg-ol-sub">
						<li>Penalità per incidenti in Qualifica: applicate al risultato della Gara Principale;</li>
						<li>Penalità per incidenti in Gara Principale: applicate al risultato della Gara Principale;</li>
						<li>Penalità per incidenti in Sprint Race: applicate al risultato della Sprint Race.</li>
					</ol>
				</li>
				<li>Queste penalità di tempo non interferiscono con le penalità in griglia previste dalla Super Licenza nell'<a href="#art-32" class="inline-ref">Articolo 32</a>.</li>
			</ol>
		</article>

		<article class="reg-article" id="it-art-32" data-reg-target="art-32">
			<div class="reg-article-head">
				<span class="reg-article-num">32</span>
				<h3>Super Licenza Piloti</h3>
				<button type="button" class="copy-link-btn" data-hash="#art-32" title="Copia link all'Articolo 32" aria-label="Copia link all'Articolo 32">#</button>
			</div>
			<ol class="reg-ol">
				<li>Quando un pilota riceve una penalità, può ricevere anche punti di penalità sulla Super Licenza.</li>
				<li>Accumulare <strong>8 punti di penalità sulla Super Licenza</strong> comporta la partenza dall'ultima posizione in griglia nella successiva Gara Principale. Una volta scontata la penalità, il contatore si azzera. La penalità in griglia non si applica alla Sprint Race.</li>
				<li>I punti di penalità sulla Super Licenza si azzerano all'inizio di ogni nuovo campionato, indipendentemente dal fatto che una penalità precedente sia stata scontata.</li>
				<li>
					I punti di penalità sulla Super Licenza saranno assegnati secondo la seguente tabella:
					<div class="reg-table-wrap">
						<table class="reg-table">
							<thead>
								<tr>
									<th>Incidente / Violazione</th>
									<th class="col-center">Punti Penalità</th>
								</tr>
							</thead>
							<tbody>
								<tr><td>Spingere un altro pilota fuori pista</td><td class="col-center"><span class="sl-badge sl-badge--p2">2</span></td></tr>
								<tr><td>Causare una collisione</td><td class="col-center"><span class="sl-badge sl-badge--p2">2</span></td></tr>
								<tr><td>Rientro in pista non sicuro</td><td class="col-center"><span class="sl-badge sl-badge--p2">2</span></td></tr>
								<tr><td>Weaving in rettilineo (2 o più cambi di direzione)</td><td class="col-center"><span class="sl-badge sl-badge--p1">1</span></td></tr>
								<tr><td>Movimento in frenata</td><td class="col-center"><span class="sl-badge sl-badge--p2">2</span></td></tr>
								<tr><td>Rientro in pista non sicuro che causa una collisione</td><td class="col-center"><span class="sl-badge sl-badge--p3">3</span></td></tr>
							</tbody>
						</table>
					</div>
				</li>
				<li>Come per le penalità di tempo, i Commissari possono applicare penalità Super Licenza più severe o più lievi rispetto a quelle standard in base alle circostanze dell'incidente.</li>
				<li>Se un pilota raggiunge la soglia dei punti Super Licenza durante l'ultimo evento del campionato, la penalità in griglia viene convertita in una <strong>penalità di 30 secondi</strong> applicata al risultato della Gara Principale.</li>
			</ol>
		</article>
	</section>
`;
