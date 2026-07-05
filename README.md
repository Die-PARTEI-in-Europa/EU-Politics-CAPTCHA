# EU Politics CAPTCHA 🇪🇺

A simple CAPTCHA based on EU Parliament memes and scandals.

**[Live Demo](https://die-partei-in-europa.github.io/EU-Politics-CAPTCHA/)** — runs fully client-side in a mocked "demo mode" (no backend required, see [`docs/`](docs/)).

## Features

- ✅ **Simple**: Interactive tasks with clear objectives
- 😄 **Playful**: Real EU scandals turned into challenges
- 🔒 **Privacy-First**: No cookies, no tracking - without AWS, Google and Meta
- 🤖 **Bot Detection**: Mouse-movement analysis in the background
- 🚀 **Lightweight**: Vanilla JS, no large dependencies
- 🎮 **Interactive**: Different task types beyond multiple choice

## Quick Start

```bash
# Install dependencies
npm install

# Start both frontend and backend
npm run dev:all

# Or separately:
# Frontend only (Vite dev server)
npm run dev

# Backend only (Express server)
npm run dev:server
```

**URLs:**
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3000`
- Start task: `POST /start-task` (request challenge token)
- Verification: `POST /verify` (submit answer with challenge)
- Token validation: `POST /validate-token` (verify JWT token)

**Demo pages:**
- Main demo: `http://localhost:5173/`
- Form integration: `http://localhost:5173/form-example.html`

**Quick Start Script:**
```bash
./start.sh
```

## How It Works

1. User gets a task about EU politics
2. Different task types: deleting SMS, accepting lobby deals, moving trucks, etc.
3. Background: Mouse-movement tracking for bot detection
4. Scoring: Correct action + human-like mouse behavior = ✅

## Example Tasks

- 🗑️ **Delete SMS**: Help von der Leyen delete her SMS messages (like she did during COVID)
- 💰 **Lobby Deals**: Accept or reject lobby offers (but choose wisely!)
- 🚚 **Strasbourg Shuffle**: Move the Parliament truck between Brussels and Strasbourg
- 📄 **Expense Report**: Select which expenses are "acceptable" for EU politicians
- 😴 **Spot the Sleeper**: Find the politician who's actually working (not sleeping)

All local, all privacy-friendly! 🔐

## Features in Detail

### Task Types

The CAPTCHA features multiple interactive task types to keep bots guessing:

- **Multiple Choice**: Classic questions about EU scandals
- **Delete SMS**: Help von der Leyen delete her messages (a reference to the Pfizer SMS scandal)
- **Lobby Deals**: Accept or reject lobby offers (test your EU corruption knowledge!)
- **Drag & Drop**: Move the Parliament truck between Brussels and Strasbourg
- **Expense Check**: Identify "acceptable" EU politician expenses
- **Spot the Worker**: Find which MEP is actually working during a session

### Multi-Language Support

Supports all 24 official EU languages for **both UI and task content**:

**Fully Translated (UI + Tasks):**
- 🇬🇧 English
- 🇩🇪 German
- 🇫🇷 French
- 🇪🇸 Spanish
- 🇮🇹 Italian
- 🇵🇱 Polish

**Framework Ready (awaiting translations):**
Bulgarian, Croatian, Czech, Danish, Dutch, Estonian, Finnish, Greek, Hungarian, Irish, Latvian, Lithuanian, Maltese, Portuguese, Romanian, Slovak, Slovenian, Swedish

Language is auto-detected from browser settings, or can be manually selected via the language selector.

**All 8 interactive tasks are fully translated** in the 6 implemented languages, including:
- Multiple choice questions
- SMS messages
- Lobby offer descriptions
- Expense items
- City names (Brussels/Brüssel/Bruxelles)
- Instructions and hints

Want to contribute translations? See [`client/TRANSLATIONS.md`](client/TRANSLATIONS.md) for the complete guide!

### Server-Side Validation & Token Signing

- ✅ **Challenge-Response System**: Server issues cryptographically secure challenge tokens
- ✅ **Replay Attack Prevention**: Each challenge can only be used once
- ✅ **Timestamp Validation**: Challenges expire after 5 minutes
- ✅ Client collects raw behavioral data (mouse movements, clicks, timing)
- ✅ Client sends task response + raw data + challenge token to server
- ✅ Server validates challenge token authenticity
- ✅ Server validates answer correctness
- ✅ Server calculates human score from raw behavioral data (cannot be manipulated)
- ✅ Server performs bot detection analysis
- ✅ Server signs JWT token if verification passes
- ✅ Token is cryptographically secure (HMAC SHA-256)
- ✅ Token expires after 5 minutes
- ✅ Your form backend validates token before processing

**Flow:**
```
1. Client → Server: Request challenge token (POST /start-task)
2. Server → Client: Issue challenge (64-byte hex token)
3. User → CAPTCHA: Completes task (collects raw data)
4. Client → Server: Submit response + challenge token (POST /verify)
5. Server: Validates challenge + answer + behavioral data
6. Server → Client: Signed JWT token (if passed)
7. Form → Backend: Submit with JWT token
8. Backend → Server: Validate token (POST /validate-token)
```

**Security Features:**
- **Challenge Tokens**: Cryptographically secure (crypto.randomBytes)
- **One-Time Use**: Each challenge can only be used once
- **Time-Limited**: Challenges expire after 5 minutes
- **Task-Bound**: Challenge is tied to specific task ID and type
- **Server-Side Scoring**: Human score calculated from raw data (cannot be faked)
- **No Client-Side Trust**: All validation happens server-side

### Privacy & Bot Detection

- ✅ **Without AWS, Google and Meta** - fully independent infrastructure
- ✅ No external API calls (except to your own verification server)
- ✅ No cookies or persistent tracking
- ✅ Mouse movement pattern analysis
- ✅ Touch support for mobile devices with adjusted thresholds
- ✅ Timing analysis (too fast = bot, too slow = suspicious)
- ✅ Interaction pattern detection
- ✅ Movement variation analysis (natural human movement has speed/direction variance)
- ✅ Server-side behavioral scoring (secure, cannot be manipulated)
- ✅ Server-side validation for all checks

## Project Structure

```
eu-politics-captcha/
├── client/                 # Frontend files
│   ├── index.html          # Demo page with language selector
│   ├── form-example.html   # Form integration example
│   ├── style.css           # CAPTCHA styles
│   ├── tasks.js            # Task definitions (dynamic i18n)
│   ├── tasksI18n.js        # Task translations (24 languages)
│   ├── euCaptcha.v2.js     # Main CAPTCHA component
│   ├── taskRenderers.js    # Task type renderers
│   ├── i18n.js             # UI translations (24 languages)
│   └── TRANSLATIONS.md     # Translation contribution guide
├── server/                 # Backend files
│   ├── index.js            # Express server with JWT signing
│   ├── config.js           # Server configuration (JWT secret)
│   ├── validator.js        # Server-side validation logic
│   └── tasks.js            # Task answers (language-independent)
├── docs/                   # GitHub Pages live demo (client-side mock mode)
├── vite.config.js          # Vite configuration
├── package.json
├── start.sh                # Quick start script
├── FORM_INTEGRATION.md     # Complete form integration guide
├── LICENSE                 # MIT license
└── README.md
```

## Usage in Your Project

### Quick Integration

```javascript
// Import from client/euCaptcha.v2.js
import { EUCaptcha } from './client/euCaptcha.v2.js';

const captcha = new EUCaptcha('your-container-id', {
  serverUrl: 'https://your-server.com/verify',
  language: 'en', // or auto-detect
  autoHide: true, // Auto-hide task after success (default: true)
  autoHideDelay: 2000, // Delay before hiding task (default: 2000ms)
  onSuccess: (result) => {
    console.log('Human verified!', result);
    console.log('Token:', result.token); // Signed JWT token
    // Store token for form submission
    // Task will disappear after 2s, success message stays visible
  },
  onFailure: (result) => {
    console.log('Verification failed', result);
    // Block form submission
  }
});

// Get token when submitting form
const token = captcha.getToken();
```

### Form Integration

The CAPTCHA uses JWT tokens for secure form validation:

1. User completes CAPTCHA
2. Server validates and returns signed JWT token
3. Token is included in form submission
4. Your backend validates token before processing

**See the complete guide:** [`FORM_INTEGRATION.md`](FORM_INTEGRATION.md)

**Live example:** `client/form-example.html`

```bash
npm run dev:all
# Open http://localhost:5173/form-example.html
```

## Contributing

### Adding Translations

Want to add translations for the remaining 18 EU languages?

**See [`client/TRANSLATIONS.md`](client/TRANSLATIONS.md) for the complete translation guide!**

Quick steps:
1. Add UI translations to `client/i18n.js`
2. Add all 8 task translations to `client/tasksI18n.js`
3. Test with the language selector
4. Submit a PR!

Each language needs:
- UI elements (buttons, messages, labels)
- All 8 interactive tasks (questions, instructions, options)

### Other Contributions

- Report bugs via GitHub issues
- Suggest new EU tasks
- Improve bot detection algorithms
- Add more EU scandal references

## Disclaimer

This is a CAPTCHA for educational purposes. All references to EU politicians and scandals are based on publicly reported information. 😄

## License

MIT — see [`LICENSE`](LICENSE).
