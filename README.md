# My hobbies site

## Publish on GitHub Pages
1. Create a repository and upload the contents of this folder, so index.html is at the top level.
2. In the repository, open Settings, then Pages.
3. Choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute or so the site is at `https://username.github.io/repository-name/`.

## Fill in your details
Search all files for `[` and replace each placeholder. Put photos in `images/` and update the `src` and `alt` in the page, plus `image` and `alt` in `script.js`.

## Add a hobby
1. Copy a hobby page, for example to `hobby-11.html`, and edit its title, category link, image and text.
2. In `script.js`, add this after the loop that builds the list:

       hobbies.push({ file: 'hobby-11.html', category: 'category-1', title: 'Name', image: 'images/photo.jpg', alt: 'What the photo shows', keywords: 'extra search words' });

To remove placeholder hobbies, replace the loop with one `hobbies.push` per real hobby and delete unused pages. The first hobby in a category is featured, the next three are listed beside it, and any others appear in the grid.

## Add or rename a category
Edit `categories` in `script.js` and the matching `category-N.html` page.

The menu, search and hobby lists need JavaScript.
