# Nemes Server

This project is a Node.js (Express) server primarily designed to automate the process of creating and processing files using external desktop applications—most notably **Adobe InDesign** (or other executable `.exe` files).

## How it works

The project follows a specific workflow managed through `NemesController.js`:
1. **Receiving Data:** The server receives a request with a JSON payload (containing a filename and content) and saves it as a `.json` file in the `files-meneger/input-json-files/` directory.
2. **Executing InDesign:** It starts the configured executable (by default `InDesign.exe`), which uses the provided JSON data to generate an InDesign document (`.indd`).
3. **Returning the Result:** The server reads the generated `.indd` file from the `files-meneger/output-indesign-files/` directory and returns it to the client (browser) as a downloadable file (`application/octet-stream`).
4. **Cleanup:** Finally, the server automatically removes the generated JSON and INDD files, as well as any temporary files from the working directories, to free up space.

## Configuration

To change the program executed by the server, you need to edit the `executablePath` variable in the `serves/controllers/NemesController.js` file:

```javascript
// Example for InDesign
var executablePath = 'C:\\Program Files (x86)\\Adobe\\Adobe InDesign CS6\\InDesign.exe';

// Example for PuTTY
// var executablePath = 'C:\\Program Files (x86)\\PuTTY\\putty.exe';
```

## Installation and Startup

1. Install the required dependencies (if not already installed):
```bash
npm install
```

2. Start the server:
```bash
npm start
# or
node serves.js
```

## Usage (API)

By default, the server listens on port **3017**. You can access the endpoints at:
- `http://localhost:3017/nemes`
- `http://<YOUR_LOCAL_IP_ADDRESS>:3017/nemes` (e.g., `http://192.168.1.15:3017/nemes`)

The server relies on the local folders inside `files-meneger` to handle input and output files during the process.