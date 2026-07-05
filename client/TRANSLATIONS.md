# Translation Guide for EU Politics CAPTCHA

This CAPTCHA supports all **24 official EU languages**. Currently, **6 languages are fully translated**, and the framework is ready for the remaining 18.

## Fully Translated Languages ✅

- 🇬🇧 **English** (en)
- 🇩🇪 **German** (de)
- 🇫🇷 **French** (fr)
- 🇪🇸 **Spanish** (es)
- 🇮🇹 **Italian** (it)
- 🇵🇱 **Polish** (pl)

## Languages Ready for Translation 🔧

The following 18 languages have framework support and are waiting for translations:

1. 🇧🇬 **Bulgarian** (bg)
2. 🇭🇷 **Croatian** (hr)
3. 🇨🇿 **Czech** (cs)
4. 🇩🇰 **Danish** (da)
5. 🇳🇱 **Dutch** (nl)
6. 🇪🇪 **Estonian** (et)
7. 🇫🇮 **Finnish** (fi)
8. 🇬🇷 **Greek** (el)
9. 🇭🇺 **Hungarian** (hu)
10. 🇮🇪 **Irish** (ga)
11. 🇱🇻 **Latvian** (lv)
12. 🇱🇹 **Lithuanian** (lt)
13. 🇲🇹 **Maltese** (mt)
14. 🇵🇹 **Portuguese** (pt)
15. 🇷🇴 **Romanian** (ro)
16. 🇸🇰 **Slovak** (sk)
17. 🇸🇮 **Slovenian** (sl)
18. 🇸🇪 **Swedish** (sv)

## How to Add a Translation

### Step 1: Add UI Translations

Edit `client/i18n.js` and add your language to the `translations` object:

```javascript
export const translations = {
  // ... existing languages ...

  nl: {  // Dutch example
    title: 'EU Politiek CAPTCHA',
    subtitle: 'Ben je een mens... of een bot uit Straatsburg?',
    footer: 'Privacy-vriendelijk • Geen cookies • Geen tracking',
    verifying: 'Verifiëren...',
    success: 'Welkom, Mens!',
    successMessage: 'Je hebt de verificatie gehaald.',
    failure: 'Verificatie Mislukt',
    failureMessage: 'Probeer het opnieuw.',
    tryAgain: 'Opnieuw proberen',
    humanScore: 'Menselijke Score',
    done: 'Klaar',
    submit: 'Verzenden',
    accept: 'Accepteren',
    reject: 'Afwijzen'
  }
};
```

### Step 2: Add Task Translations

Edit `client/tasksI18n.js` and add all 8 tasks in your language:

```javascript
export const tasksI18n = {
  // ... existing languages ...

  nl: {
    task1: {
      title: "EU Politiek Quiz",
      question: "Wat heeft Martin Sonneborn NIET gedaan in het EU-Parlement?",
      options: [
        "Een toespraak gehouden over belastingontduiking met een kartonnen Juncker",
        "Geslapen tijdens een stemming",
        "Tegen ACTA gestemd met een Anonymous Guy Fawkes masker",
        "Redelijke, saaie politiek gemaakt"
      ]
    },
    task2: {
      title: "Belangrijke Taak",
      description: "Help Ursula haar SMS-berichten te verwijderen voordat het transparantieverzoek arriveert!",
      instruction: "Verwijder de verdachte berichten (gemarkeerd met 🗑️ bij hover)",
      messages: [
        { from: "Pfizer CEO", text: "Bedankt voor de vaccindeal 🤝" },
        { from: "Charles Michel", text: "Vergadering om 15:00" },
        { from: "Onbekend", text: "€500M contractdetails..." },
        { from: "EU Persbu reau", text: "Je toespraak is klaar" },
        { from: "Pfizer", text: "Laten we dit tussen ons houden" }
      ]
    },
    // ... continue with task3-task8
  }
};
```

### Step 3: Test Your Translation

1. Start the dev server: `npm run dev:all`
2. Select your language from the language selector
3. Test all 8 task types to ensure translations display correctly

## Task Types to Translate

Each language needs translations for these 8 tasks:

1. **task1**: Multiple Choice - Martin Sonneborn Quiz
2. **task2**: SMS Delete - von der Leyen SMS Scandal
3. **task3**: Lobby Deals - Accept/Reject Offers
4. **task4**: Drag Truck - Brussels ↔ Strasbourg
5. **task5**: Expense Check - MEP Expenses
6. **task6**: Spot the Worker - Find Working MEP
7. **task7**: Multiple Choice - Parliament Moving Cost
8. **task8**: Multiple Choice - Qatargate Scandal

## Translation Tips

- Keep the **playful tone** of the original
- **EU political references** should remain recognizable
- **Names** (like "Martin Sonneborn", "Ursula", "Qatargate") should stay in English
- **Cities** (Brussels, Strasbourg) can be translated to local spelling
- **Currency** symbols (€) stay the same
- **Emojis** (🗑️, 🤝, etc.) stay the same

## Need Help?

Check the existing translations (en, de, fr, es, it, pl) as examples. The structure must match exactly, only the text content changes.

## Contributing

Once you've added a translation:

1. Test it thoroughly
2. Submit a pull request
3. Include a note about your language proficiency

Thank you for helping make this CAPTCHA accessible to all EU citizens! 🇪🇺
