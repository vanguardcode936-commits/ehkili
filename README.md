# احكيلي

Ask about a monument, a street, a plate of food, or a building detail in Egypt, then add your own photo of that thing. A voice tells the name and the story behind it.

Each story has an empty photo space. A tourist adds their picture there, and it stays on the device. The camera can still be used when the browser allows it. If a new picture matches a photo already added, that story is told. Otherwise the tourist chooses the thing they asked about. The site works without an account. Sign-in with Google or email is optional, and it turns on when Firebase web config is present.

## GitHub Pages

The production build uses relative asset paths. The workflow in `.github/workflows/pages.yml` deploys the site to GitHub Pages when changes are pushed to `main`.

Optional sign-in reads public Firebase web config from `public/firebase-config.json`. Leave `"configured": false` until those values exist. Passwords are handled by Firebase and are not stored in this site.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.
