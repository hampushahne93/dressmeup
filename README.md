# Dress me up

Modespel i 3D. Alla får samma tema, klär sin modell på tid, går catwalken och röstar på varandra. Spela online med en inbjudningslänk eller mot datorn, 3–8 modeller per visning.

## Köra på Render
Web Service, Language Node, Build Command `npm install`, Start Command `npm start`. Inga miljövariabler behövs.

## Köra på egen dator
`npm install` och `npm start`, öppna sedan http://localhost:3000

## Innehåll
455 klädesplagg, 167 smycken och accessoarer, 36 frisyrer, 15 poser och 50 teman. Stjärnor, titel och modellens utseende sparas i webbläsaren.

## Ändra i spelet
- Teman, regler och datorns smak: `server/rules.js`
- Spelets utseende och menyer: `src/` och `public/style.css`. Kör sedan `npm install --include=dev` och `npm run bundle`.
- Kläderna sys av skripten i `build/`. Kollektionen står i `build/catalog.py`.
- Bilden som visas i Wolt’s gamingstuga: `public/assets/dela.jpg`

## Tack till
- Kroppar, hud, ögon och några frisyrer: MakeHuman (CC0)
- Rörelser och publik: Microsoft Rocketbox (MIT), se `LICENS-Rocketbox.txt`
- 3D-motor: three.js (MIT)
- Typsnitt: Bodoni Moda och Outfit (SIL Open Font License)
