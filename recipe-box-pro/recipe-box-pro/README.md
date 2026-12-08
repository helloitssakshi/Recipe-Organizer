# Recipe Box

A colourful recipe organizer that runs entirely in the browser. No server, no build step, no database.

## Features

- 25 built-in recipes with illustrated food pictures, including many Indian dishes
- Create an account with a User ID and password (or continue as a guest)
- Save any recipe to **Favourites** with the heart button
- Add your own recipes, choose a picture style or upload your own photo
- Copy a built-in recipe to your own recipes and edit it
- Search by name, tag or ingredient
- **What can I cook?** mode: type the ingredients you have and see recipes ranked by how few extra items you need
- Scale servings up or down; quantities such as `1 1/2 cups` adjust automatically
- Tick off ingredients and steps while cooking
- Shopping list per user
- Backup and restore as text
- Light and dark mode, keyboard accessible

## Run it

Open `index.html` in your browser. Or serve the folder:

```bash
npx serve .
```

Note: secure account creation uses the browser's Web Crypto API, which needs `https://` or `localhost`. If you open the file directly and sign-up shows an error, use `npx serve .` or GitHub Pages instead (guest mode always works).

## Publish free on GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit: Recipe Box"
git branch -M main
git remote add origin https://github.com/<your-username>/recipe-box.git
git push -u origin main
```

Then on GitHub open **Settings, Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. Your site will be live at `https://<your-username>.github.io/recipe-box/`.

## How accounts work (important)

Accounts, recipes, favourites and shopping lists are stored in the browser's `localStorage`. Passwords are salted and hashed with PBKDF2 before being stored, but there is no server, so:

- Data stays on one browser on one device
- There is no password recovery
- This is not suitable for protecting sensitive information

For real accounts that sync across devices, add a backend such as Firebase, Supabase, or a Node/Express API with a database.

## Files

```
index.html   Page structure and dialogs
style.css    Styles (light and dark)
app.js       All logic, recipe library and SVG food illustrations
```

## Add your own built-in recipes

Edit the `LIB` array in `app.js`. Each recipe needs a unique `id` (`lib-26`, ...), a `title`, `time`, `servings`, `tags`, `ingredients`, `steps` and an `art` style (`pasta`, `dal`, `soup`, `pancakes`, `salad`, `rice`, `dessert`, `drink`, `toast`, `wrap`, `bread`, `plate`).

## Ideas to extend it

- Real accounts with a backend
- Photos stored in cloud storage
- Import recipes from a URL
- Meal planner and nutrition estimates

## License

MIT
