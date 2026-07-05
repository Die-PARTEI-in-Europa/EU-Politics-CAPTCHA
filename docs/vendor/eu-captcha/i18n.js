/**
 * i18n System for EU Politics CAPTCHA
 * Supports all 24 official EU languages
 */

export const SUPPORTED_LANGUAGES = [
  { code: 'bg', name: 'Български' },       // Bulgarian
  { code: 'hr', name: 'Hrvatski' },         // Croatian
  { code: 'cs', name: 'Čeština' },          // Czech
  { code: 'da', name: 'Dansk' },            // Danish
  { code: 'nl', name: 'Nederlands' },       // Dutch
  { code: 'en', name: 'English' },          // English
  { code: 'et', name: 'Eesti' },            // Estonian
  { code: 'fi', name: 'Suomi' },            // Finnish
  { code: 'fr', name: 'Français' },         // French
  { code: 'de', name: 'Deutsch' },          // German
  { code: 'el', name: 'Ελληνικά' },         // Greek
  { code: 'hu', name: 'Magyar' },           // Hungarian
  { code: 'ga', name: 'Gaeilge' },          // Irish
  { code: 'it', name: 'Italiano' },         // Italian
  { code: 'lv', name: 'Latviešu' },         // Latvian
  { code: 'lt', name: 'Lietuvių' },         // Lithuanian
  { code: 'mt', name: 'Malti' },            // Maltese
  { code: 'pl', name: 'Polski' },           // Polish
  { code: 'pt', name: 'Português' },        // Portuguese
  { code: 'ro', name: 'Română' },           // Romanian
  { code: 'sk', name: 'Slovenčina' },       // Slovak
  { code: 'sl', name: 'Slovenščina' },      // Slovenian
  { code: 'es', name: 'Español' },          // Spanish
  { code: 'sv', name: 'Svenska' }           // Swedish
];

/**
 * Translations for UI elements
 * Currently includes: English, German, French, Spanish, Italian, Polish
 * TODO: Add remaining 18 languages
 */
export const translations = {
  en: {
    title: 'EU Politics CAPTCHA',
    subtitle: 'Are you human... or a bot from Strasbourg?',
    footer: 'Privacy-friendly • No cookies • No tracking',
    verifying: 'Verifying...',
    success: 'Welcome, Human!',
    successMessage: 'You passed the verification.',
    failure: 'Verification Failed',
    failureMessage: 'Please try again.',
    tryAgain: 'Try Again',
    humanScore: 'Human Score',
    done: 'Done',
    submit: 'Submit',
    accept: 'Accept',
    reject: 'Reject',
    correctAnswerLabel: 'Correct answer',
    correctAnswersLabel: 'Correct answers',
    correctActionLabel: 'Correct action',
    yourAnswerLabel: 'Your answer',
    // Server messages
    verificationSuccessful: 'Verification successful!',
    incorrectAnswer: 'Incorrect answer',
    suspiciousBotActivity: 'Suspicious bot activity detected',
    invalidTaskId: 'Invalid task ID',
    taskTypeMismatch: 'Task type mismatch',
    unknownTaskType: 'Unknown task type'
  },
  de: {
    title: 'EU-Politik CAPTCHA',
    subtitle: 'Bist du ein Mensch... oder ein Bot aus Straßburg?',
    footer: 'Privacy-friendly • Keine Cookies • Kein Tracking',
    verifying: 'Überprüfe...',
    success: 'Willkommen, Mensch!',
    successMessage: 'Du hast die Verifikation bestanden.',
    failure: 'Verifikation fehlgeschlagen',
    failureMessage: 'Bitte versuche es erneut.',
    tryAgain: 'Nochmal versuchen',
    humanScore: 'Menschlichkeits-Score',
    done: 'Fertig',
    submit: 'Absenden',
    accept: 'Akzeptieren',
    reject: 'Ablehnen',
    correctAnswerLabel: 'Richtige Antwort',
    correctAnswersLabel: 'Richtige Antworten',
    correctActionLabel: 'Richtige Aktion',
    yourAnswerLabel: 'Deine Antwort',
    // Server messages
    verificationSuccessful: 'Verifikation erfolgreich!',
    incorrectAnswer: 'Falsche Antwort',
    suspiciousBotActivity: 'Verdächtige Bot-Aktivität erkannt',
    invalidTaskId: 'Ungültige Aufgaben-ID',
    taskTypeMismatch: 'Aufgabentyp stimmt nicht überein',
    unknownTaskType: 'Unbekannter Aufgabentyp'
  },
  fr: {
    title: 'CAPTCHA Politique UE',
    subtitle: 'Êtes-vous humain... ou un bot de Strasbourg?',
    footer: 'Respectueux de la vie privée • Pas de cookies • Pas de suivi',
    verifying: 'Vérification...',
    success: 'Bienvenue, Humain!',
    successMessage: 'Vous avez réussi la vérification.',
    failure: 'Échec de la vérification',
    failureMessage: 'Veuillez réessayer.',
    tryAgain: 'Réessayer',
    humanScore: 'Score Humain',
    done: 'Terminé',
    submit: 'Soumettre',
    accept: 'Accepter',
    reject: 'Rejeter',
    correctAnswerLabel: 'Réponse correcte',
    correctAnswersLabel: 'Réponses correctes',
    correctActionLabel: 'Action correcte',
    yourAnswerLabel: 'Votre réponse',
    // Server messages
    verificationSuccessful: 'Vérification réussie!',
    incorrectAnswer: 'Réponse incorrecte',
    suspiciousBotActivity: 'Activité de bot suspecte détectée',
    invalidTaskId: 'ID de tâche invalide',
    taskTypeMismatch: 'Type de tâche ne correspond pas',
    unknownTaskType: 'Type de tâche inconnu'
  },
  es: {
    title: 'CAPTCHA Política UE',
    subtitle: '¿Eres humano... o un bot de Estrasburgo?',
    footer: 'Respetuoso con la privacidad • Sin cookies • Sin seguimiento',
    verifying: 'Verificando...',
    success: '¡Bienvenido, Humano!',
    successMessage: 'Has pasado la verificación.',
    failure: 'Verificación fallida',
    failureMessage: 'Por favor, inténtalo de nuevo.',
    tryAgain: 'Intentar de nuevo',
    humanScore: 'Puntuación Humana',
    done: 'Hecho',
    submit: 'Enviar',
    accept: 'Aceptar',
    reject: 'Rechazar',
    correctAnswerLabel: 'Respuesta correcta',
    correctAnswersLabel: 'Respuestas correctas',
    correctActionLabel: 'Acción correcta',
    yourAnswerLabel: 'Tu respuesta',
    // Server messages
    verificationSuccessful: '¡Verificación exitosa!',
    incorrectAnswer: 'Respuesta incorrecta',
    suspiciousBotActivity: 'Actividad de bot sospechosa detectada',
    invalidTaskId: 'ID de tarea inválido',
    taskTypeMismatch: 'Tipo de tarea no coincide',
    unknownTaskType: 'Tipo de tarea desconocido'
  },
  it: {
    title: 'CAPTCHA Politica UE',
    subtitle: 'Sei umano... o un bot da Strasburgo?',
    footer: 'Rispettoso della privacy • Nessun cookie • Nessun tracciamento',
    verifying: 'Verifica...',
    success: 'Benvenuto, Umano!',
    successMessage: 'Hai superato la verifica.',
    failure: 'Verifica fallita',
    failureMessage: 'Per favore riprova.',
    tryAgain: 'Riprova',
    humanScore: 'Punteggio Umano',
    done: 'Fatto',
    submit: 'Invia',
    accept: 'Accetta',
    reject: 'Rifiuta',
    correctAnswerLabel: 'Risposta corretta',
    correctAnswersLabel: 'Risposte corrette',
    correctActionLabel: 'Azione corretta',
    yourAnswerLabel: 'La tua risposta',
    // Server messages
    verificationSuccessful: 'Verifica riuscita!',
    incorrectAnswer: 'Risposta errata',
    suspiciousBotActivity: 'Attività bot sospetta rilevata',
    invalidTaskId: 'ID attività non valido',
    taskTypeMismatch: 'Tipo di attività non corrisponde',
    unknownTaskType: 'Tipo di attività sconosciuto'
  },
  pl: {
    title: 'CAPTCHA Polityka UE',
    subtitle: 'Jesteś człowiekiem... czy botem ze Strasburga?',
    footer: 'Przyjazny prywatności • Bez ciasteczek • Bez śledzenia',
    verifying: 'Weryfikacja...',
    success: 'Witaj, Człowieku!',
    successMessage: 'Przeszedłeś weryfikację.',
    failure: 'Weryfikacja nieudana',
    failureMessage: 'Spróbuj ponownie.',
    tryAgain: 'Spróbuj ponownie',
    humanScore: 'Wynik Człowieczeństwa',
    done: 'Gotowe',
    submit: 'Wyślij',
    accept: 'Zaakceptuj',
    reject: 'Odrzuć',
    correctAnswerLabel: 'Prawidłowa odpowiedź',
    correctAnswersLabel: 'Prawidłowe odpowiedzi',
    correctActionLabel: 'Prawidłowa akcja',
    yourAnswerLabel: 'Twoja odpowiedź',
    // Server messages
    verificationSuccessful: 'Weryfikacja udana!',
    incorrectAnswer: 'Nieprawidłowa odpowiedź',
    suspiciousBotActivity: 'Wykryto podejrzaną aktywność bota',
    invalidTaskId: 'Nieprawidłowy ID zadania',
    taskTypeMismatch: 'Typ zadania się nie zgadza',
    unknownTaskType: 'Nieznany typ zadania'
  }
};

/**
 * Current language (default: English)
 */
let currentLanguage = 'en';

/**
 * Set current language
 */
export function setLanguage(lang) {
  if (translations[lang]) {
    currentLanguage = lang;
    return true;
  }
  console.warn(`Language '${lang}' not found, using 'en'`);
  return false;
}

/**
 * Get translation for a key
 */
export function t(key) {
  const lang = translations[currentLanguage] || translations.en;
  return lang[key] || translations.en[key] || key;
}

/**
 * Get current language
 */
export function getCurrentLanguage() {
  return currentLanguage;
}

/**
 * Detect browser language
 */
export function detectLanguage() {
  const browserLang = navigator.language.split('-')[0]; // e.g., 'en-US' -> 'en'
  if (translations[browserLang]) {
    setLanguage(browserLang);
    return browserLang;
  }
  return 'en';
}
