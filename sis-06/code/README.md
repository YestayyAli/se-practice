# Late Submission Calculator

## Run the tests and page

```sh
cd sis-06/code
node --test
python3 -m http.server 8000
```

After starting the server, open port 8000 and visit `http://localhost:8000` (or the forwarded
port URL provided by your development environment).

## Files

- `index.html` contains the mobile-friendly form, result area, and browser-side module entry point.
- `validation.js` validates the raw form strings in the required field order.
- `logic.js` applies the late policy to valid numeric values.
- `output.js` connects form submission to validation and calculation, and renders results with
  `textContent`.
- `logic.test.js` runs the eight contract cases with Node's built-in test runner.
- `package.json` enables ES modules and defines the `npm test` script; no packages are needed.

## Limitations

The calculator handles one submission at a time and stores no input or result. It has no accounts,
database, or connection to a grading system; refreshing the page clears the displayed result.
It accepts whole-number hours only and implements only the policy bands listed above. The page is
an unbundled static app and must be served over HTTP for its JavaScript modules to load.
