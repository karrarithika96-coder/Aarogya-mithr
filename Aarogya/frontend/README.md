# AarogyaMitr - Frontend Prototype

A clean, simple, and interactive healthcare companion UI built with HTML, CSS, and JavaScript.

## Features

- 🏠 **Home Screen** - Navigation hub with all app features
- 💬 **AI Chat** - Interactive chat with voice input support
- 🔍 **Symptom Checker** - Analyze symptoms and get preliminary guidance
- 🏥 **Hospital Finder** - Find nearby healthcare facilities
- 📋 **Government Schemes** - Information about health benefit schemes
- 📄 **Health Records** - Manage your health documents (UI only)
- ⚙️ **Settings** - Customize language, font size, and dark mode
- ℹ️ **About** - Learn more about the app

## Getting Started

1. Open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari)
2. No server or backend required - works directly from the file system
3. All features are frontend-only and work offline

## File Structure

```
frontend/
├── index.html          # Home screen
├── chat.html            # AI chat interface
├── symptoms.html        # Symptom checker form
├── hospitals.html       # Hospital finder
├── schemes.html         # Government schemes
├── records.html         # Health records
├── settings.html        # App settings
├── about.html           # About page
├── css/
│   └── styles.css       # Main stylesheet
└── js/
    ├── app.js           # Global functions and data
    ├── chat.js          # Chat functionality
    └── ui.js            # UI handling and navigation
```

## Browser Compatibility

- Chrome/Edge: Full support including voice recognition
- Firefox: Full support (voice recognition may vary)
- Safari: Full support (voice recognition may vary)

## Features Details

### Chat Screen
- Simulated AI responses based on keywords
- Voice input using Web Speech API (Chrome/Edge recommended)
- Text-to-speech for bot responses
- Smooth message animations

### Symptom Checker
- Comprehensive form with validation
- Rule-based symptom analysis
- Personalized recommendations
- Doctor consultation advice

### Hospital Finder
- Search functionality
- Hospital cards with details
- Map placeholder (ready for integration)

### Government Schemes
- Detailed information about:
  - Aarogyasri
  - Ayushman Bharat
  - Free PHC Services
  - Amma Odi

### Settings
- Dark mode toggle (saved in localStorage)
- Font size adjustment
- Language selection (UI ready for translation)

## Notes

- This is a **frontend-only prototype** - no backend or database
- All data is stored in localStorage (browser storage)
- Voice recognition works best in Chrome/Edge browsers
- File uploads are simulated (no actual upload occurs)

## Developer

Developed by **Rithika**

## License

This is a prototype/demo project.


