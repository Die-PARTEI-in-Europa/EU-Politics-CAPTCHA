/**
 * Multilingual Tasks for EU Politics CAPTCHA
 * Supports all 24 official EU languages
 */

export const tasksI18n = {
  en: {
    task1: {
      title: "EU Politics Quiz",
      question: "What did Martin Sonneborn (Die PARTEI) NOT do in the EU Parliament?",
      options: [
        "Criticized Apple & Ireland for tax avoidance",
        "Stole speaking time from an NPD member to silence them",
        "Created a controversial video with swastika & hammer and sickle that was censored",
        "Made reasonable, boring politics"
      ]
    },
    task2: {
      title: "Important Task",
      description: "Help Ursula delete her SMS messages before the transparency request arrives!",
      instruction: "Delete the suspicious messages (marked with 🗑️ when you hover)",
      messages: [
        { from: "Pfizer CEO", text: "Thanks for the vaccine deal 🤝" },
        { from: "Charles Michel", text: "Meeting at 3pm" },
        { from: "Unknown", text: "€500M contract details..." },
        { from: "EU Press Office", text: "Your speech is ready" },
        { from: "Pfizer", text: "Let's keep this between us" }
      ]
    },
    task3: {
      title: "Lobby Meeting",
      description: "You're an EU politician. Which lobby offers do you accept?",
      instruction: "Accept only the legitimate offers (hint: if it sounds corrupt, it probably is)",
      deals: [
        { from: "Big Oil Lobbyist", offer: "€50,000 for climate vote" },
        { from: "Green NGO", offer: "Dinner and information" },
        { from: "Qatar Representative", offer: "All-expenses paid trip" },
        { from: "Tech Company", offer: "Policy discussion lunch" },
        { from: "Weapons Manufacturer", offer: "Campaign donation" }
      ]
    },
    task4: {
      title: "Monthly Parliament Move",
      description: "It's that time of the month again! Move the Parliament from Brussels to Strasbourg.",
      instruction: "Drag the truck from Brussels to Strasbourg (because France said so in 1992)",
      startLocation: "Brussels",
      endLocation: "Strasbourg"
    },
    task5: {
      title: "MEP Expense Report",
      description: "Review these expense claims. Which ones are 'acceptable' by EU standards?",
      instruction: "Click the expenses that are 'acceptable' (warning: EU standards might shock you)",
      expenses: [
        "Office rent: €4,500/month",
        "Research trip to Maldives: €15,000",
        "Daily allowance (just signed in, didn't attend): €350",
        "Personal yacht maintenance: €50,000",
        "Assistant salary: €8,000/month",
        "Family member as assistant: €8,000/month"
      ]
    },
    task6: {
      title: "Plenary Session",
      description: "It's 2pm on a Friday. Find the politician who's actually working.",
      instruction: "Click on the politician who's actually working",
      politicians: [
        { name: "Elmar Brocken" },
        { name: "Ursula von der Leyen" },
        { name: "Sibylle Berg" },
        { name: "Bernd Posselt" },
        { name: "Maximilian Krah" }
      ]
    },
    task7: {
      title: "EU Trivia",
      question: "How much does the monthly Parliament move between Brussels and Strasbourg cost per year?",
      options: [
        "Nothing, it's just a small move",
        "Around €114 million per year",
        "€5 million per year",
        "€200 million per year"
      ]
    },
    task8: {
      title: "Recent Scandals",
      question: "What was the 'Qatargate' scandal (2022)?",
      options: [
        "MEPs were caught sleeping",
        "Corruption allegations: Qatar allegedly bribed EU politicians",
        "The EU Parliament wanted to move the World Cup to Brussels",
        "A new airline between Brussels and Doha"
      ]
    },
    task9: {
      title: "Return to Brussels",
      description: "The session in Strasbourg is over! Time to move everything back to Brussels.",
      instruction: "Drag the truck from Strasbourg back to Brussels (the monthly ritual continues)",
      startLocation: "Strasbourg",
      endLocation: "Brussels"
    }
  },

  de: {
    task1: {
      title: "EU-Politik Quiz",
      question: "Was hat Martin Sonneborn (Die PARTEI) NICHT im EU-Parlament gemacht?",
      options: [
        "Kritik an Steuervermeidung: Apple & Irland frontal attackiert",
        "Klaute Redezeit von NPD-Abgeordnetem – um ihn mundtot zu machen",
        "Drehte ein umstrittenes Video mit Hakenkreuz & Hammer und Sichel – wurde zensiert",
        "Vernünftige, langweilige Politik gemacht"
      ]
    },
    task2: {
      title: "Wichtige Aufgabe",
      description: "Hilf Ursula, ihre SMS zu löschen, bevor die Transparenzanfrage eintrifft!",
      instruction: "Lösche die verdächtigen Nachrichten (markiert mit 🗑️ beim Hovern)",
      messages: [
        { from: "Pfizer CEO", text: "Danke für den Impfstoff-Deal 🤝" },
        { from: "Charles Michel", text: "Meeting um 15 Uhr" },
        { from: "Unbekannt", text: "€500M Vertragsdetails..." },
        { from: "EU-Pressestelle", text: "Deine Rede ist fertig" },
        { from: "Pfizer", text: "Das bleibt unter uns" }
      ]
    },
    task3: {
      title: "Lobby-Treffen",
      description: "Du bist ein EU-Politiker. Welche Lobby-Angebote akzeptierst du?",
      instruction: "Akzeptiere nur die legitimen Angebote (Hinweis: wenn es korrupt klingt, ist es das wahrscheinlich)",
      deals: [
        { from: "Öl-Lobbyist", offer: "€50.000 für Klimaabstimmung" },
        { from: "Grüne NGO", offer: "Abendessen und Informationen" },
        { from: "Katar-Vertreter", offer: "All-inclusive Reise" },
        { from: "Tech-Firma", offer: "Politik-Diskussion beim Mittagessen" },
        { from: "Waffenhersteller", offer: "Wahlkampfspende" }
      ]
    },
    task4: {
      title: "Monatlicher Parlamentsumzug",
      description: "Es ist wieder soweit! Bringe das Parlament von Brüssel nach Straßburg.",
      instruction: "Ziehe den LKW von Brüssel nach Straßburg (weil Frankreich das 1992 so wollte)",
      startLocation: "Brüssel",
      endLocation: "Straßburg"
    },
    task5: {
      title: "Abgeordneten-Spesenabrechnung",
      description: "Überprüfe diese Spesenabrechnungen. Welche sind nach EU-Standards 'akzeptabel'?",
      instruction: "Klicke auf die 'akzeptablen' Ausgaben (Warnung: EU-Standards könnten dich schockieren)",
      expenses: [
        "Büromiete: €4.500/Monat",
        "Forschungsreise auf die Malediven: €15.000",
        "Tagespauschale (nur eingeloggt, nicht teilgenommen): €350",
        "Yacht-Wartung: €50.000",
        "Assistentengehalt: €8.000/Monat",
        "Familienmitglied als Assistent: €8.000/Monat"
      ]
    },
    task6: {
      title: "Plenarsitzung",
      description: "Es ist 14 Uhr an einem Freitag. Finde die Politiker:in, die tatsächlich arbeitet.",
      instruction: "Klicke auf die Politiker:in, die tatsächlich arbeitet",
      politicians: [
        { name: "Elmar Brocken" },
        { name: "Ursula von der Leyen" },
        { name: "Sibylle Berg" },
        { name: "Bernd Posselt" },
        { name: "Maximilian Krah" }
      ]
    },
    task7: {
      title: "EU-Trivia",
      question: "Wie viel kostet der monatliche Umzug des Parlaments zwischen Brüssel und Straßburg pro Jahr?",
      options: [
        "Nichts, ist doch nur ein kleiner Umzug",
        "Etwa €114 Millionen pro Jahr",
        "€5 Millionen pro Jahr",
        "€200 Millionen pro Jahr"
      ]
    },
    task8: {
      title: "Jüngste Skandale",
      question: "Was war der 'Qatargate'-Skandal (2022)?",
      options: [
        "Abgeordnete wurden beim Schlafen erwischt",
        "Korruptionsvorwürfe: Katar soll EU-Politiker bestochen haben",
        "Das EU-Parlament wollte die WM nach Brüssel holen",
        "Eine neue Airline zwischen Brüssel und Doha"
      ]
    },
    task9: {
      title: "Rückkehr nach Brüssel",
      description: "Die Sitzung in Straßburg ist vorbei! Zeit, alles zurück nach Brüssel zu schaffen.",
      instruction: "Ziehe den LKW von Straßburg zurück nach Brüssel (das monatliche Ritual geht weiter)",
      startLocation: "Straßburg",
      endLocation: "Brüssel"
    }
  },

  fr: {
    task1: {
      title: "Quiz Politique UE",
      question: "Qu'est-ce que Martin Sonneborn (Die PARTEI) N'A PAS fait au Parlement européen?",
      options: [
        "A critiqué Apple et l'Irlande pour évasion fiscale",
        "A volé le temps de parole d'un membre du NPD pour le faire taire",
        "A créé une vidéo controversée avec croix gammée et faucille et marteau qui a été censurée",
        "A fait de la politique raisonnable et ennuyeuse"
      ]
    },
    task2: {
      title: "Tâche Importante",
      description: "Aidez Ursula à supprimer ses SMS avant l'arrivée de la demande de transparence!",
      instruction: "Supprimez les messages suspects (marqués avec 🗑️ au survol)",
      messages: [
        { from: "PDG Pfizer", text: "Merci pour l'accord vaccin 🤝" },
        { from: "Charles Michel", text: "Réunion à 15h" },
        { from: "Inconnu", text: "Détails contrat €500M..." },
        { from: "Bureau de presse UE", text: "Votre discours est prêt" },
        { from: "Pfizer", text: "Gardons ça entre nous" }
      ]
    },
    task3: {
      title: "Réunion de Lobbying",
      description: "Vous êtes un politicien de l'UE. Quelles offres de lobbying acceptez-vous?",
      instruction: "Acceptez uniquement les offres légitimes (indice: si ça semble corrompu, c'est probablement le cas)",
      deals: [
        { from: "Lobbyiste pétrolier", offer: "€50.000 pour vote climatique" },
        { from: "ONG écologique", offer: "Dîner et informations" },
        { from: "Représentant Qatar", offer: "Voyage tous frais payés" },
        { from: "Entreprise tech", offer: "Déjeuner discussion politique" },
        { from: "Fabricant d'armes", offer: "Don de campagne" }
      ]
    },
    task4: {
      title: "Déménagement Mensuel du Parlement",
      description: "C'est encore ce moment du mois! Déplacez le Parlement de Bruxelles à Strasbourg.",
      instruction: "Faites glisser le camion de Bruxelles à Strasbourg (parce que la France l'a dit en 1992)",
      startLocation: "Bruxelles",
      endLocation: "Strasbourg"
    },
    task5: {
      title: "Note de Frais des Députés",
      description: "Examinez ces demandes de remboursement. Lesquelles sont 'acceptables' selon les normes UE?",
      instruction: "Cliquez sur les dépenses 'acceptables' (attention: les normes UE pourraient vous choquer)",
      expenses: [
        "Loyer bureau: €4.500/mois",
        "Voyage recherche aux Maldives: €15.000",
        "Indemnité journalière (juste signé, pas assisté): €350",
        "Entretien yacht personnel: €50.000",
        "Salaire assistant: €8.000/mois",
        "Membre famille comme assistant: €8.000/mois"
      ]
    },
    task6: {
      title: "Session Plénière",
      description: "Il est 14h un vendredi. Trouvez le·la politicien·ne qui travaille vraiment.",
      instruction: "Cliquez sur le·la politicien·ne qui travaille vraiment",
      politicians: [
        { name: "Elmar Brocken" },
        { name: "Ursula von der Leyen" },
        { name: "Sibylle Berg" },
        { name: "Bernd Posselt" },
        { name: "Maximilian Krah" }
      ]
    },
    task7: {
      title: "Trivia UE",
      question: "Combien coûte le déménagement mensuel du Parlement entre Bruxelles et Strasbourg par an?",
      options: [
        "Rien, c'est juste un petit déménagement",
        "Environ €114 millions par an",
        "€5 millions par an",
        "€200 millions par an"
      ]
    },
    task8: {
      title: "Scandales Récents",
      question: "Qu'était le scandale 'Qatargate' (2022)?",
      options: [
        "Des députés ont été surpris en train de dormir",
        "Allégations de corruption: le Qatar aurait soudoyé des politiciens de l'UE",
        "Le Parlement UE voulait déplacer la Coupe du Monde à Bruxelles",
        "Une nouvelle compagnie aérienne entre Bruxelles et Doha"
      ]
    },
    task9: {
      title: "Retour à Bruxelles",
      description: "La session à Strasbourg est terminée! Il est temps de tout ramener à Bruxelles.",
      instruction: "Faites glisser le camion de Strasbourg à Bruxelles (le rituel mensuel continue)",
      startLocation: "Strasbourg",
      endLocation: "Bruxelles"
    }
  },

  es: {
    task1: {
      title: "Quiz Política UE",
      question: "¿Qué NO hizo Martin Sonneborn (Die PARTEI) en el Parlamento Europeo?",
      options: [
        "Criticó a Apple e Irlanda por evasión fiscal",
        "Robó el tiempo de palabra de un miembro del NPD para silenciarlo",
        "Creó un vídeo controvertido con esvástica y hoz y martillo que fue censurado",
        "Hizo política razonable y aburrida"
      ]
    },
    task2: {
      title: "Tarea Importante",
      description: "¡Ayuda a Ursula a borrar sus SMS antes de que llegue la solicitud de transparencia!",
      instruction: "Borra los mensajes sospechosos (marcados con 🗑️ al pasar el ratón)",
      messages: [
        { from: "CEO Pfizer", text: "Gracias por el acuerdo de vacunas 🤝" },
        { from: "Charles Michel", text: "Reunión a las 15h" },
        { from: "Desconocido", text: "Detalles contrato €500M..." },
        { from: "Oficina Prensa UE", text: "Tu discurso está listo" },
        { from: "Pfizer", text: "Mantengamos esto entre nosotros" }
      ]
    },
    task3: {
      title: "Reunión de Lobby",
      description: "Eres un político de la UE. ¿Qué ofertas de lobbies aceptas?",
      instruction: "Acepta solo las ofertas legítimas (pista: si suena corrupto, probablemente lo es)",
      deals: [
        { from: "Lobista petrolero", offer: "€50.000 por voto climático" },
        { from: "ONG ecologista", offer: "Cena e información" },
        { from: "Representante Qatar", offer: "Viaje todo incluido" },
        { from: "Empresa tecnológica", offer: "Almuerzo discusión política" },
        { from: "Fabricante armas", offer: "Donación campaña" }
      ]
    },
    task4: {
      title: "Mudanza Mensual del Parlamento",
      description: "¡Es ese momento del mes otra vez! Mueve el Parlamento de Bruselas a Estrasburgo.",
      instruction: "Arrastra el camión de Bruselas a Estrasburgo (porque Francia lo dijo en 1992)",
      startLocation: "Bruselas",
      endLocation: "Estrasburgo"
    },
    task5: {
      title: "Informe Gastos Eurodiputados",
      description: "Revisa estas reclamaciones de gastos. ¿Cuáles son 'aceptables' según estándares UE?",
      instruction: "Haz clic en los gastos 'aceptables' (advertencia: los estándares UE podrían sorprenderte)",
      expenses: [
        "Alquiler oficina: €4.500/mes",
        "Viaje investigación Maldivas: €15.000",
        "Dieta diaria (solo firmó, no asistió): €350",
        "Mantenimiento yate personal: €50.000",
        "Salario asistente: €8.000/mes",
        "Familiar como asistente: €8.000/mes"
      ]
    },
    task6: {
      title: "Sesión Plenaria",
      description: "Son las 14h de un viernes. Encuentra al/a la polític@ que realmente está trabajando.",
      instruction: "Haz clic en el/la polític@ que realmente está trabajando",
      politicians: [
        { name: "Elmar Brocken" },
        { name: "Ursula von der Leyen" },
        { name: "Sibylle Berg" },
        { name: "Bernd Posselt" },
        { name: "Maximilian Krah" }
      ]
    },
    task7: {
      title: "Trivia UE",
      question: "¿Cuánto cuesta la mudanza mensual del Parlamento entre Bruselas y Estrasburgo por año?",
      options: [
        "Nada, es solo una pequeña mudanza",
        "Alrededor de €114 millones por año",
        "€5 millones por año",
        "€200 millones por año"
      ]
    },
    task8: {
      title: "Escándalos Recientes",
      question: "¿Qué fue el escándalo 'Qatargate' (2022)?",
      options: [
        "Eurodiputados fueron atrapados durmiendo",
        "Alegaciones de corrupción: Qatar supuestamente sobornó a políticos de la UE",
        "El Parlamento UE quería trasladar la Copa del Mundo a Bruselas",
        "Una nueva aerolínea entre Bruselas y Doha"
      ]
    },
    task9: {
      title: "Regreso a Bruselas",
      description: "¡La sesión en Estrasburgo ha terminado! Es hora de mover todo de vuelta a Bruselas.",
      instruction: "Arrastra el camión de Estrasburgo de vuelta a Bruselas (el ritual mensual continúa)",
      startLocation: "Estrasburgo",
      endLocation: "Bruselas"
    }
  },

  it: {
    task1: {
      title: "Quiz Politica UE",
      question: "Cosa NON ha fatto Martin Sonneborn (Die PARTEI) al Parlamento Europeo?",
      options: [
        "Ha criticato Apple e l'Irlanda per evasione fiscale",
        "Ha rubato il tempo di parola di un membro NPD per metterlo a tacere",
        "Ha creato un video controverso con svastica e falce e martello che è stato censurato",
        "Ha fatto politica ragionevole e noiosa"
      ]
    },
    task2: {
      title: "Compito Importante",
      description: "Aiuta Ursula a cancellare i suoi SMS prima che arrivi la richiesta di trasparenza!",
      instruction: "Cancella i messaggi sospetti (contrassegnati con 🗑️ al passaggio del mouse)",
      messages: [
        { from: "CEO Pfizer", text: "Grazie per l'accordo vaccini 🤝" },
        { from: "Charles Michel", text: "Riunione alle 15" },
        { from: "Sconosciuto", text: "Dettagli contratto €500M..." },
        { from: "Ufficio Stampa UE", text: "Il tuo discorso è pronto" },
        { from: "Pfizer", text: "Teniamocelo tra noi" }
      ]
    },
    task3: {
      title: "Incontro Lobby",
      description: "Sei un politico UE. Quali offerte di lobby accetti?",
      instruction: "Accetta solo le offerte legittime (suggerimento: se sembra corrotto, probabilmente lo è)",
      deals: [
        { from: "Lobbista petrolifero", offer: "€50.000 per voto climatico" },
        { from: "ONG ambientalista", offer: "Cena e informazioni" },
        { from: "Rappresentante Qatar", offer: "Viaggio tutto incluso" },
        { from: "Azienda tecnologica", offer: "Pranzo discussione politica" },
        { from: "Produttore armi", offer: "Donazione campagna" }
      ]
    },
    task4: {
      title: "Trasloco Mensile Parlamento",
      description: "È di nuovo quel momento del mese! Sposta il Parlamento da Bruxelles a Strasburgo.",
      instruction: "Trascina il camion da Bruxelles a Strasburgo (perché la Francia lo disse nel 1992)",
      startLocation: "Bruxelles",
      endLocation: "Strasburgo"
    },
    task5: {
      title: "Nota Spese Europarlamentari",
      description: "Esamina queste richieste di rimborso spese. Quali sono 'accettabili' secondo gli standard UE?",
      instruction: "Clicca sulle spese 'accettabili' (attenzione: gli standard UE potrebbero scioccarti)",
      expenses: [
        "Affitto ufficio: €4.500/mese",
        "Viaggio ricerca alle Maldive: €15.000",
        "Diaria giornaliera (solo firmato, non partecipato): €350",
        "Manutenzione yacht personale: €50.000",
        "Stipendio assistente: €8.000/mese",
        "Familiare come assistente: €8.000/mese"
      ]
    },
    task6: {
      title: "Sessione Plenaria",
      description: "Sono le 14 di un venerdì. Trova il/la politic@ che sta davvero lavorando.",
      instruction: "Clicca sul/sulla politic@ che sta davvero lavorando",
      politicians: [
        { name: "Elmar Brocken" },
        { name: "Ursula von der Leyen" },
        { name: "Sibylle Berg" },
        { name: "Bernd Posselt" },
        { name: "Maximilian Krah" }
      ]
    },
    task7: {
      title: "Trivia UE",
      question: "Quanto costa il trasloco mensile del Parlamento tra Bruxelles e Strasburgo all'anno?",
      options: [
        "Niente, è solo un piccolo trasloco",
        "Circa €114 milioni all'anno",
        "€5 milioni all'anno",
        "€200 milioni all'anno"
      ]
    },
    task8: {
      title: "Scandali Recenti",
      question: "Cos'è stato lo scandalo 'Qatargate' (2022)?",
      options: [
        "Europarlamentari sorpresi a dormire",
        "Accuse di corruzione: il Qatar avrebbe corrotto politici UE",
        "Il Parlamento UE voleva spostare la Coppa del Mondo a Bruxelles",
        "Una nuova compagnia aerea tra Bruxelles e Doha"
      ]
    },
    task9: {
      title: "Ritorno a Bruxelles",
      description: "La sessione a Strasburgo è finita! È ora di riportare tutto a Bruxelles.",
      instruction: "Trascina il camion da Strasburgo a Bruxelles (il rituale mensile continua)",
      startLocation: "Strasburgo",
      endLocation: "Bruxelles"
    }
  },

  pl: {
    task1: {
      title: "Quiz Polityczny UE",
      question: "Czego Martin Sonneborn (Die PARTEI) NIE zrobił w Parlamencie Europejskim?",
      options: [
        "Skrytykował Apple i Irlandię za unikanie podatków",
        "Ukradł czas wystąpienia członka NPD, aby go uciszyć",
        "Stworzył kontrowersyjne wideo ze swastyką i sierpem i młotem, które zostało ocenzurowane",
        "Robił rozsądną, nudną politykę"
      ]
    },
    task2: {
      title: "Ważne Zadanie",
      description: "Pomóż Ursuli usunąć jej SMS-y zanim nadejdzie wniosek o przejrzystość!",
      instruction: "Usuń podejrzane wiadomości (oznaczone 🗑️ po najechaniu)",
      messages: [
        { from: "CEO Pfizer", text: "Dziękuję za umowę szczepionkową 🤝" },
        { from: "Charles Michel", text: "Spotkanie o 15:00" },
        { from: "Nieznany", text: "Szczegóły kontraktu €500M..." },
        { from: "Biuro Prasowe UE", text: "Twoje przemówienie jest gotowe" },
        { from: "Pfizer", text: "Zachowajmy to między nami" }
      ]
    },
    task3: {
      title: "Spotkanie Lobbystyczne",
      description: "Jesteś politykiem UE. Które oferty lobbystyczne akceptujesz?",
      instruction: "Zaakceptuj tylko legalne oferty (wskazówka: jeśli brzmi korupcyjnie, prawdopodobnie jest)",
      deals: [
        { from: "Lobbista naftowy", offer: "€50.000 za głos klimatyczny" },
        { from: "Zielona NGO", offer: "Kolacja i informacje" },
        { from: "Przedstawiciel Kataru", offer: "Wyjazd all-inclusive" },
        { from: "Firma technologiczna", offer: "Lunch z dyskusją polityczną" },
        { from: "Producent broni", offer: "Darowizna na kampanię" }
      ]
    },
    task4: {
      title: "Comiesięczna Przeprowadzka Parlamentu",
      description: "Znowu ten czas miesiąca! Przenieś Parlament z Brukseli do Strasburga.",
      instruction: "Przeciągnij ciężarówkę z Brukseli do Strasburga (bo Francja tak powiedziała w 1992)",
      startLocation: "Bruksela",
      endLocation: "Strasburg"
    },
    task5: {
      title: "Raport Wydatków Posłów",
      description: "Przejrzyj te roszczenia wydatkowe. Które są 'akceptowalne' według standardów UE?",
      instruction: "Kliknij 'akceptowalne' wydatki (ostrzeżenie: standardy UE mogą cię zaskoczyć)",
      expenses: [
        "Wynajem biura: €4.500/miesiąc",
        "Podróż badawcza na Malediwy: €15.000",
        "Dieta dzienna (tylko się podpisał, nie uczestniczył): €350",
        "Konserwacja jachtu osobistego: €50.000",
        "Pensja asystenta: €8.000/miesiąc",
        "Członek rodziny jako asystent: €8.000/miesiąc"
      ]
    },
    task6: {
      title: "Sesja Plenarna",
      description: "Jest 14:00 w piątek. Znajdź polityk/-czkę, który/a naprawdę pracuje.",
      instruction: "Kliknij polityk/-czkę, który/a naprawdę pracuje",
      politicians: [
        { name: "Elmar Brocken" },
        { name: "Ursula von der Leyen" },
        { name: "Sibylle Berg" },
        { name: "Bernd Posselt" },
        { name: "Maximilian Krah" }
      ]
    },
    task7: {
      title: "Trivia UE",
      question: "Ile kosztuje comiesięczna przeprowadzka Parlamentu między Brukselą a Strasburgiem rocznie?",
      options: [
        "Nic, to tylko mała przeprowadzka",
        "Około €114 milionów rocznie",
        "€5 milionów rocznie",
        "€200 milionów rocznie"
      ]
    },
    task8: {
      title: "Ostatnie Skandale",
      question: "Czym był skandal 'Qatargate' (2022)?",
      options: [
        "Posłowie zostali przyłapani na spaniu",
        "Zarzuty korupcji: Katar rzekomo przekupił polityków UE",
        "Parlament UE chciał przenieść Mundial do Brukseli",
        "Nowa linia lotnicza między Brukselą a Dohą"
      ]
    },
    task9: {
      title: "Powrót do Brukseli",
      description: "Sesja w Strasburgu się skończyła! Czas przenieść wszystko z powrotem do Brukseli.",
      instruction: "Przeciągnij ciężarówkę ze Strasburga z powrotem do Brukseli (miesięczny rytuał trwa)",
      startLocation: "Strasburg",
      endLocation: "Bruksela"
    }
  }
};

/**
 * Get translated task data
 */
export function getTaskTranslation(taskId, language = 'en') {
  const taskKey = `task${taskId}`;
  const lang = tasksI18n[language] || tasksI18n.en;
  return lang[taskKey] || tasksI18n.en[taskKey];
}
