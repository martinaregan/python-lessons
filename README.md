# Python trainer

Short Python lessons with real code that runs in the browser. Works on a phone, and offline once it has loaded.

- `lessons.js` has the lessons and games. Edit the text there.
- `extras.js` has the cheat sheet, the 100 Days course tracker and the project steps.
- `traces.js` has the line-by-line steps for watching each lesson's code run.
- `app.js` runs the pages, checks the code and saves progress.
- `sw.js` keeps it working offline.

Progress is saved on the device, and to `python-lessons.json` in a private repo if an access key is connected. No key or progress is kept in this repo.

Python runs with [Skulpt](https://skulpt.org) (see LICENSE-skulpt.txt). The font is Familjen Grotesk (see fonts/LICENSE-familjen.txt).
