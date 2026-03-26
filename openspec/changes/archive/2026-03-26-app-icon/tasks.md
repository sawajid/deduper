## 1. Install Dependencies

- [x] 1.1 Run `npm install --save-dev sharp png-to-ico`
- [x] 1.2 Verify both packages appear in `devDependencies` in `package.json`

## 2. Create SVG Source Icon

- [x] 2.1 Create `assets/` directory at project root
- [x] 2.2 Author `assets/icon.svg` — two overlapping page shapes (rear page offset right+down, 50% opacity teal; front page solid dark teal), bold white × badge on front page, flat design, 256×256 viewBox

## 3. Build Icon Generation Script

- [x] 3.1 Create `scripts/build-icon.js`
- [x] 3.2 Script reads `assets/icon.svg`, uses `sharp` to render PNG at sizes 16, 32, 48, 64, 128, 256
- [x] 3.3 Script saves 256×256 as `assets/icon.png`
- [x] 3.4 Script passes all size buffers to `png-to-ico` and writes `assets/icon.ico`
- [x] 3.5 Add `"build:icon": "node scripts/build-icon.js"` to `scripts` in `package.json`

## 4. Generate Icon Assets

- [x] 4.1 Run `npm run build:icon` and verify `assets/icon.png` and `assets/icon.ico` are created
- [x] 4.2 Visually inspect `assets/icon.png` to confirm the design looks correct

## 5. Wire Icon into App

- [x] 5.1 In `src/main.js`, add `icon: path.join(__dirname, '..', 'assets', 'icon.png')` to the `BrowserWindow` options
- [x] 5.2 In `package.json` build config, add `"icon": "assets/icon.ico"` to the `win` section
- [x] 5.3 In `package.json` build config `files` array, add `"assets/icon.*"` alongside `"src/**/*"`

## 6. Verify

- [x] 6.1 Run `npm start` and confirm the custom icon appears in the taskbar and title bar
- [x] 6.2 Run `npm run dist` and confirm the installer and installed exe show the custom icon
