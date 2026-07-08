# CodeQuest Academy

CodeQuest Academy is a playable beginner coding app. Players build programs from command blocks to move a robot through puzzle levels while learning sequences, turns, loops, variables, conditions, and functions.

The app now includes five language tracks:

- HTML: tags, links, lists, forms, and attributes.
- Python: print, variables, loops, conditions, and functions.
- Java: typed variables, statements, loops, methods, and conditions.
- C++: `cout`, typed variables, loops, conditions, and functions.
- C#: console output, typed variables, loops, conditions, and Unity-style method patterns.

Each level combines a robot puzzle with a language-specific code challenge. The player must answer the language challenge before running the robot program.

## Run locally

Open `index.html` in a browser to play. To test the installable PWA features, serve the folder from a local web server and open the local URL.

Example:

```powershell
cd coding-quest
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Store path

This project is a PWA-ready app. Good next packaging options:

- Microsoft Store: use PWABuilder to package the hosted PWA as an MSIX.
- Google Play: use Bubblewrap or Capacitor to package the app as an Android project, then upload through Google Play Console.

Before publishing, host the app over HTTPS, replace the placeholder support contact in `privacy.html`, capture screenshots, and test on phone and tablet screens.

Extra publishing files are in `store-assets/`:

- `store-listing.md`: draft app listing copy.
- `launch-checklist.md`: practical upload checklist.
