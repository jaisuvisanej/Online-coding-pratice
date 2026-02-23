export const challenges = [
  /* ─────────────── HTML ─────────────── */
  {
    id: 'html-01',
    category: 'HTML',
    difficulty: 'Beginner',
    title: 'Semantic Article',
    description: `Create a semantic HTML article with:
- An \`<article>\` wrapper
- An \`<h1>\` with the text "My First Article"
- A \`<p>\` with any text inside
- A \`<footer>\` inside the article with author name`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Article</title>
</head>
<body>
  <!-- Write your article here -->
</body>
</html>`,
    validate: (doc) => {
      const article = doc.querySelector('article');
      const h1 = doc.querySelector('article h1');
      const p = doc.querySelector('article p');
      const footer = doc.querySelector('article footer');
      if (!article) return { pass: false, message: 'Missing <article> element.' };
      if (!h1 || !h1.textContent.trim()) return { pass: false, message: '<h1> inside <article> is missing or empty.' };
      if (!p) return { pass: false, message: 'Missing <p> inside <article>.' };
      if (!footer) return { pass: false, message: 'Missing <footer> inside <article>.' };
      return { pass: true, message: 'Great job! Semantic HTML is key to accessibility.' };
    },
    hints: [
      'Wrap everything in an <article> tag.',
      'The <h1> must be a direct or nested child of <article>.',
      'Add a <footer> tag for the author information.',
    ],
  },
  {
    id: 'html-02',
    category: 'HTML',
    difficulty: 'Beginner',
    title: 'Navigation Menu',
    description: `Build a navigation with:
- A \`<nav>\` element
- An unordered list \`<ul>\` inside
- At least 3 \`<li>\` items with \`<a>\` links inside`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Nav</title>
</head>
<body>
  <!-- Build your nav here -->
</body>
</html>`,
    validate: (doc) => {
      const nav = doc.querySelector('nav');
      const ul = doc.querySelector('nav ul');
      const lis = doc.querySelectorAll('nav ul li');
      const links = doc.querySelectorAll('nav ul li a');
      if (!nav) return { pass: false, message: 'Missing <nav> element.' };
      if (!ul) return { pass: false, message: 'Missing <ul> inside <nav>.' };
      if (lis.length < 3) return { pass: false, message: `Need at least 3 <li> items, found ${lis.length}.` };
      if (links.length < 3) return { pass: false, message: 'Each <li> needs an <a> link.' };
      return { pass: true, message: 'Perfect navigation structure!' };
    },
    hints: [
      'Use <nav> as the outer wrapper.',
      'Inside <nav> place a <ul>, then <li> items.',
      'Each <li> should contain an <a href="#"> link.',
    ],
  },
  {
    id: 'html-03',
    category: 'HTML',
    difficulty: 'Intermediate',
    title: 'Form with Validation Fields',
    description: `Create an HTML form with:
- A \`<form>\` element with \`action="#"\`
- \`email\` input with \`required\` attribute
- \`password\` input with \`minlength="8"\` and \`required\`
- A submit button`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Form</title>
</head>
<body>
  <!-- Build your form here -->
</body>
</html>`,
    validate: (doc) => {
      const form = doc.querySelector('form');
      const email = doc.querySelector('input[type="email"]');
      const password = doc.querySelector('input[type="password"]');
      const submit = doc.querySelector('button[type="submit"], input[type="submit"]');
      if (!form) return { pass: false, message: 'Missing <form> element.' };
      if (!email) return { pass: false, message: 'Missing email input.' };
      if (!email.hasAttribute('required')) return { pass: false, message: 'Email input needs required attribute.' };
      if (!password) return { pass: false, message: 'Missing password input.' };
      if (!password.getAttribute('minlength')) return { pass: false, message: 'Password needs minlength attribute.' };
      if (!submit) return { pass: false, message: 'Missing submit button.' };
      return { pass: true, message: 'Excellent form structure!' };
    },
    hints: [
      'Use <input type="email"> for the email field.',
      'Add required attribute: <input required>.',
      'Password: <input type="password" minlength="8" required>.',
    ],
  },
  {
    id: 'html-04',
    category: 'HTML',
    difficulty: 'Intermediate',
    title: 'Data Table',
    description: `Build a proper HTML table with:
- A \`<table>\` with \`<thead>\` and \`<tbody>\`
- Header row with 3 columns: Name, Age, City
- At least 2 data rows`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Table</title>
</head>
<body>
  <!-- Build your table here -->
</body>
</html>`,
    validate: (doc) => {
      const table = doc.querySelector('table');
      const thead = doc.querySelector('thead');
      const tbody = doc.querySelector('tbody');
      const ths = doc.querySelectorAll('thead th');
      const rows = doc.querySelectorAll('tbody tr');
      if (!table) return { pass: false, message: 'Missing <table> element.' };
      if (!thead) return { pass: false, message: 'Missing <thead>.' };
      if (!tbody) return { pass: false, message: 'Missing <tbody>.' };
      if (ths.length < 3) return { pass: false, message: 'Header needs at least 3 <th> columns.' };
      if (rows.length < 2) return { pass: false, message: 'Need at least 2 data rows in <tbody>.' };
      return { pass: true, message: 'Well-structured table!' };
    },
    hints: [
      'Use <thead> for the header row and <tbody> for data rows.',
      'Header cells use <th>, data cells use <td>.',
      'Each row is a <tr> inside <thead> or <tbody>.',
    ],
  },
  {
    id: 'html-05',
    category: 'HTML',
    difficulty: 'Advanced',
    title: 'Accessible Figure',
    description: `Create an accessible figure:
- Use \`<figure>\` with an \`<img>\` inside
- The image must have a descriptive \`alt\` attribute (non-empty)
- Add a \`<figcaption>\` below the image
- Wrap everything in a \`<main>\` element`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Figure</title>
</head>
<body>
  <!-- Build accessible figure inside <main> -->
</body>
</html>`,
    validate: (doc) => {
      const main = doc.querySelector('main');
      const figure = doc.querySelector('figure');
      const img = doc.querySelector('figure img');
      const figcaption = doc.querySelector('figcaption');
      if (!main) return { pass: false, message: 'Missing <main> element.' };
      if (!figure) return { pass: false, message: 'Missing <figure> inside <main>.' };
      if (!img) return { pass: false, message: 'Missing <img> inside <figure>.' };
      if (!img.getAttribute('alt') || img.getAttribute('alt').trim() === '') {
        return { pass: false, message: 'Image needs a non-empty alt attribute.' };
      }
      if (!figcaption) return { pass: false, message: 'Missing <figcaption>.' };
      return { pass: true, message: 'Perfectly accessible figure!' };
    },
    hints: [
      'Wrap the whole thing in <main>.',
      '<figure> contains <img> and <figcaption>.',
      'alt="A descriptive text" is required and must not be empty.',
    ],
  },

  /* ─────────────── CSS ─────────────── */
  {
    id: 'css-01',
    category: 'CSS',
    difficulty: 'Beginner',
    title: 'Centered Box',
    description: `Style a box that is:
- Horizontally centered using Flexbox on \`body\`
- \`200px\` wide and \`200px\` tall
- Background color: \`#7c3aed\`
- Border radius: \`12px\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Centered Box</title>
  <style>
    /* Write your CSS here */
  </style>
</head>
<body>
  <div class="box"></div>
</body>
</html>`,
    validate: (doc) => {
      const box = doc.querySelector('.box');
      if (!box) return { pass: false, message: 'Missing element with class "box".' };
      const style = getComputedStyle(box);
      const bodyStyle = getComputedStyle(doc.body);
      if (!bodyStyle.display.includes('flex')) return { pass: false, message: 'body needs display: flex.' };
      if (parseInt(style.width) !== 200) return { pass: false, message: 'Box width must be 200px.' };
      if (parseInt(style.height) !== 200) return { pass: false, message: 'Box height must be 200px.' };
      return { pass: true, message: 'Beautiful centered box!' };
    },
    hints: [
      'Set body { display: flex; justify-content: center; align-items: center; min-height: 100vh; }',
      '.box { width: 200px; height: 200px; }',
      'Add background-color: #7c3aed and border-radius: 12px.',
    ],
  },
  {
    id: 'css-02',
    category: 'CSS',
    difficulty: 'Beginner',
    title: 'Button Hover Effect',
    description: `Style a \`.btn\` element:
- Background: \`#7c3aed\`, color: \`white\`
- Padding: \`12px 28px\`, border-radius: \`8px\`
- On hover: background changes to \`#9d5ff0\`
- Add a CSS transition of \`0.3s\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Button</title>
  <style>
    /* Write your CSS here */
  </style>
</head>
<body>
  <button class="btn">Click Me</button>
</body>
</html>`,
    validate: (doc) => {
      const btn = doc.querySelector('.btn');
      if (!btn) return { pass: false, message: 'Missing element with class "btn".' };
      const style = getComputedStyle(btn);
      if (!style.transition || style.transition === 'none 0s ease 0s') {
        return { pass: false, message: 'Missing CSS transition on .btn.' };
      }
      if (!style.borderRadius || style.borderRadius === '0px') {
        return { pass: false, message: 'border-radius is missing.' };
      }
      return { pass: true, message: 'Smooth button hover effect!' };
    },
    hints: [
      '.btn { background: #7c3aed; color: white; padding: 12px 28px; border-radius: 8px; border: none; transition: background 0.3s; }',
      '.btn:hover { background: #9d5ff0; }',
    ],
  },
  {
    id: 'css-03',
    category: 'CSS',
    difficulty: 'Intermediate',
    title: 'CSS Grid Layout',
    description: `Create a 3-column grid:
- \`.grid-container\` with \`display: grid\`
- 3 equal columns using \`repeat(3, 1fr)\`
- Gap of \`20px\` between cells
- At least 6 \`.grid-item\` children`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Grid</title>
  <style>
    /* Write your CSS here */
  </style>
</head>
<body>
  <div class="grid-container">
    <div class="grid-item">1</div>
    <div class="grid-item">2</div>
    <div class="grid-item">3</div>
    <div class="grid-item">4</div>
    <div class="grid-item">5</div>
    <div class="grid-item">6</div>
  </div>
</body>
</html>`,
    validate: (doc) => {
      const container = doc.querySelector('.grid-container');
      const items = doc.querySelectorAll('.grid-item');
      if (!container) return { pass: false, message: 'Missing .grid-container.' };
      const style = getComputedStyle(container);
      if (style.display !== 'grid') return { pass: false, message: '.grid-container needs display: grid.' };
      if (!style.gridTemplateColumns.includes('fr')) return { pass: false, message: 'Use fractional units (fr) for columns.' };
      if (items.length < 6) return { pass: false, message: `Need at least 6 .grid-item elements, found ${items.length}.` };
      return { pass: true, message: 'Excellent grid layout!' };
    },
    hints: [
      '.grid-container { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }',
      'Fractional units (fr) divide space equally.',
    ],
  },
  {
    id: 'css-04',
    category: 'CSS',
    difficulty: 'Intermediate',
    title: 'CSS Animation',
    description: `Create a bouncing ball animation:
- A \`.ball\` div: \`80px\` wide/tall, \`border-radius: 50%\`, any background
- A \`@keyframes bounce\` animation that moves it up by \`-60px\` at 50%
- Apply the animation with \`1s infinite alternate ease-in-out\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Bounce</title>
  <style>
    body { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #0a0a1a; }
    /* Write your CSS here */
  </style>
</head>
<body>
  <div class="ball"></div>
</body>
</html>`,
    validate: (doc) => {
      const ball = doc.querySelector('.ball');
      if (!ball) return { pass: false, message: 'Missing .ball element.' };
      const style = getComputedStyle(ball);
      if (style.animationName === 'none') return { pass: false, message: 'No animation applied to .ball.' };
      if (style.animationIterationCount !== 'infinite') return { pass: false, message: 'Animation should be infinite.' };
      return { pass: true, message: 'Awesome animation!' };
    },
    hints: [
      '@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-60px); } }',
      '.ball { animation: bounce 1s infinite alternate ease-in-out; }',
      'Set border-radius: 50% to make it a circle.',
    ],
  },
  {
    id: 'css-05',
    category: 'CSS',
    difficulty: 'Advanced',
    title: 'Glassmorphism Card',
    description: `Build a glassmorphism card:
- \`.card\` with \`backdrop-filter: blur()\` (any value)
- Semi-transparent background using rgba
- A visible border with low opacity
- Box shadow
- Padding of at least \`24px\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Glass Card</title>
  <style>
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    /* Write your glass card CSS here */
  </style>
</head>
<body>
  <div class="card">
    <h2>Glass Card</h2>
    <p>Beautiful glassmorphism effect</p>
  </div>
</body>
</html>`,
    validate: (doc) => {
      const card = doc.querySelector('.card');
      if (!card) return { pass: false, message: 'Missing .card element.' };
      const style = getComputedStyle(card);
      if (!style.backdropFilter || style.backdropFilter === 'none') {
        return { pass: false, message: 'Missing backdrop-filter on .card.' };
      }
      if (!style.border || style.border === '0px none rgb(0, 0, 0)') {
        return { pass: false, message: 'Add a border to the card.' };
      }
      return { pass: true, message: 'Stunning glassmorphism effect!' };
    },
    hints: [
      '.card { backdrop-filter: blur(20px); background: rgba(255,255,255,0.1); }',
      'Add border: 1px solid rgba(255,255,255,0.2);',
      'Add box-shadow and generous padding.',
    ],
  },

  /* ─────────────── JS ─────────────── */
  {
    id: 'js-01',
    category: 'JS',
    difficulty: 'Beginner',
    title: 'Click Counter',
    description: `Build a click counter:
- A \`<p id="count">0</p>\` to display the count
- A \`<button id="btn">Click me</button>\`
- Each click increments the count by 1
- Use JavaScript to update the DOM`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Counter</title>
</head>
<body>
  <p id="count">0</p>
  <button id="btn">Click me</button>

  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      const count = doc.querySelector('#count');
      const btn = doc.querySelector('#btn');
      if (!count) return { pass: false, message: 'Missing #count element.' };
      if (!btn) return { pass: false, message: 'Missing #btn element.' };
      // Simulate 3 clicks
      btn.click(); btn.click(); btn.click();
      const val = parseInt(count.textContent);
      if (isNaN(val) || val < 3) {
        return { pass: false, message: `Count should be 3 after 3 clicks, but got "${count.textContent}".` };
      }
      return { pass: true, message: 'Counter works perfectly!' };
    },
    hints: [
      'Get references: const btn = document.getElementById("btn");',
      'Use addEventListener: btn.addEventListener("click", () => { ... })',
      'Update textContent: count.textContent = ++n;',
    ],
  },
  {
    id: 'js-02',
    category: 'JS',
    difficulty: 'Beginner',
    title: 'Toggle Dark Mode',
    description: `Create a dark mode toggle:
- A \`<body>\` element (no class by default)
- A \`<button id="toggle">Toggle Dark Mode</button>\`
- Clicking the button adds/removes class \`dark\` on \`<body>\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Dark Mode</title>
  <style>
    body { background: white; color: black; transition: 0.3s; }
    body.dark { background: #1a1a2e; color: white; }
  </style>
</head>
<body>
  <button id="toggle">Toggle Dark Mode</button>
  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      const btn = doc.querySelector('#toggle');
      if (!btn) return { pass: false, message: 'Missing #toggle button.' };
      btn.click();
      if (!doc.body.classList.contains('dark')) return { pass: false, message: 'After click, body should have class "dark".' };
      btn.click();
      if (doc.body.classList.contains('dark')) return { pass: false, message: 'After second click, "dark" class should be removed.' };
      return { pass: true, message: 'Dark mode toggle works!' };
    },
    hints: [
      'const btn = document.getElementById("toggle");',
      'btn.addEventListener("click", () => document.body.classList.toggle("dark"));',
    ],
  },
  {
    id: 'js-03',
    category: 'JS',
    difficulty: 'Intermediate',
    title: 'Live Character Counter',
    description: `Build a character counter:
- A \`<textarea id="input"\` with \`maxlength="100"\`
- A \`<span id="counter">0/100</span>\`  
- As user types, update counter to show characters typed`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Char Counter</title>
</head>
<body>
  <textarea id="input" maxlength="100" placeholder="Type here..."></textarea>
  <p><span id="counter">0/100</span></p>
  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      const input = doc.querySelector('#input');
      const counter = doc.querySelector('#counter');
      if (!input) return { pass: false, message: 'Missing #input textarea.' };
      if (!counter) return { pass: false, message: 'Missing #counter span.' };
      // Simulate input
      input.value = 'Hello World';
      input.dispatchEvent(new Event('input'));
      if (!counter.textContent.includes('11')) {
        return { pass: false, message: `Counter should show 11 characters, but shows "${counter.textContent}".` };
      }
      return { pass: true, message: 'Live counter is working!' };
    },
    hints: [
      "input.addEventListener('input', () => { counter.textContent = `${input.value.length}/100`; });",
      'Listen for the "input" event on the textarea.',
    ],
  },
  {
    id: 'js-04',
    category: 'JS',
    difficulty: 'Intermediate',
    title: 'Dynamic List',
    description: `Build a dynamic to-do list:
- An \`<input id="item-input"\` and \`<button id="add-btn">Add</button>\`
- A \`<ul id="list">\`
- Clicking Add appends a new \`<li>\` with the input's value
- Clear input after adding`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Dynamic List</title>
</head>
<body>
  <input id="item-input" placeholder="Add item..." />
  <button id="add-btn">Add</button>
  <ul id="list"></ul>
  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      const input = doc.querySelector('#item-input');
      const btn = doc.querySelector('#add-btn');
      const list = doc.querySelector('#list');
      if (!input || !btn || !list) return { pass: false, message: 'Missing #item-input, #add-btn, or #list.' };
      input.value = 'Test Item';
      btn.click();
      const items = list.querySelectorAll('li');
      if (items.length === 0) return { pass: false, message: 'No <li> added after clicking Add.' };
      if (!items[0].textContent.includes('Test Item')) return { pass: false, message: 'Li text should contain "Test Item".' };
      return { pass: true, message: 'Dynamic list works great!' };
    },
    hints: [
      "btn.addEventListener('click', () => { const li = document.createElement('li'); li.textContent = input.value; list.appendChild(li); input.value = ''; });",
    ],
  },
  {
    id: 'js-05',
    category: 'JS',
    difficulty: 'Advanced',
    title: 'Fetch & Display Data',
    description: `Fetch data from an API and display it:
- Use \`fetch\` to GET \`https://jsonplaceholder.typicode.com/users/1\`
- Display the user's \`name\` inside \`<p id="name">\`
- Display the user's \`email\` inside \`<p id="email">\`
- Handle errors gracefully`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Fetch User</title>
</head>
<body>
  <p id="name">Loading...</p>
  <p id="email">Loading...</p>
  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      // We check if script uses fetch
      const scripts = doc.querySelectorAll('script');
      let hasFetch = false;
      scripts.forEach(s => { if (s.textContent.includes('fetch(')) hasFetch = true; });
      if (!hasFetch) return { pass: false, message: 'Use fetch() to call the API.' };
      const name = doc.querySelector('#name');
      const email = doc.querySelector('#email');
      if (!name) return { pass: false, message: 'Missing #name element.' };
      if (!email) return { pass: false, message: 'Missing #email element.' };
      return { pass: true, message: 'Fetch implementation looks correct! The preview will show real data.' };
    },
    hints: [
      "fetch('https://jsonplaceholder.typicode.com/users/1').then(r => r.json()).then(data => { ... })",
      'Use .then(data => { document.getElementById("name").textContent = data.name; })',
      'Chain .catch(err => console.error(err)) for error handling.',
    ],
  },

  /* ─────────────── HTML (extra) ─────────────── */
  {
    id: 'html-06',
    category: 'HTML',
    difficulty: 'Beginner',
    title: 'Ordered & Unordered Lists',
    description: `Create two lists:\n- An \`<ol>\` (ordered) with 3 \`<li>\` items about your favourite foods\n- An \`<ul>\` (unordered) with 3 \`<li>\` items about your hobbies\n- Both lists must be wrapped in a \`<section>\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Lists</title>
</head>
<body>
  <!-- Build your lists here -->
</body>
</html>`,
    validate: (doc) => {
      const section = doc.querySelector('section');
      const ol = doc.querySelector('section ol');
      const ul = doc.querySelector('section ul');
      const olItems = doc.querySelectorAll('section ol li');
      const ulItems = doc.querySelectorAll('section ul li');
      if (!section) return { pass: false, message: 'Wrap everything in a <section>.' };
      if (!ol) return { pass: false, message: 'Missing <ol> inside <section>.' };
      if (!ul) return { pass: false, message: 'Missing <ul> inside <section>.' };
      if (olItems.length < 3) return { pass: false, message: `Need at least 3 <li> inside <ol>, found ${olItems.length}.` };
      if (ulItems.length < 3) return { pass: false, message: `Need at least 3 <li> inside <ul>, found ${ulItems.length}.` };
      return { pass: true, message: 'Great use of both list types!' };
    },
    hints: [
      'Use <ol> for ordered (numbered) lists and <ul> for unordered (bullet) lists.',
      'Each list item is a <li> tag inside the list.',
      'Wrap both lists in a <section> element.',
    ],
  },
  {
    id: 'html-07',
    category: 'HTML',
    difficulty: 'Beginner',
    title: 'Image Gallery',
    description: `Create a simple image gallery:\n- A \`<section id="gallery">\`\n- At least 3 \`<img>\` elements each with a valid \`alt\` attribute and \`src\`\n- Each image wrapped in a \`<figure>\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Gallery</title>
</head>
<body>
  <!-- Build your gallery here -->
</body>
</html>`,
    validate: (doc) => {
      const gallery = doc.querySelector('#gallery');
      const figures = doc.querySelectorAll('#gallery figure');
      const imgs = doc.querySelectorAll('#gallery figure img');
      if (!gallery) return { pass: false, message: 'Missing <section id="gallery">.' };
      if (figures.length < 3) return { pass: false, message: `Need at least 3 <figure> elements, found ${figures.length}.` };
      for (const img of imgs) {
        if (!img.getAttribute('alt') || img.getAttribute('alt').trim() === '') {
          return { pass: false, message: 'Every <img> needs a non-empty alt attribute.' };
        }
      }
      if (imgs.length < 3) return { pass: false, message: 'Each <figure> needs an <img> inside.' };
      return { pass: true, message: 'Beautiful accessible gallery!' };
    },
    hints: [
      'Use <section id="gallery"> as the wrapper.',
      'Each <figure> contains one <img src="..." alt="description">.',
      'You can use placeholder URLs like https://picsum.photos/200.',
    ],
  },
  {
    id: 'html-08',
    category: 'HTML',
    difficulty: 'Intermediate',
    title: 'Contact Form',
    description: `Build a complete contact form:\n- A \`<form>\` with \`method="post"\`\n- \`<input type="text">\` for name with \`placeholder\` and \`required\`\n- \`<input type="email">\` for email with \`required\`\n- \`<textarea name="message">\` for message\n- A submit \`<button>\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Contact</title>
</head>
<body>
  <!-- Build your contact form -->
</body>
</html>`,
    validate: (doc) => {
      const form = doc.querySelector('form');
      const nameInput = doc.querySelector('input[type="text"]');
      const emailInput = doc.querySelector('input[type="email"]');
      const textarea = doc.querySelector('textarea[name="message"]');
      const btn = doc.querySelector('button[type="submit"], button:not([type]), input[type="submit"]');
      if (!form) return { pass: false, message: 'Missing <form> element.' };
      if (!nameInput) return { pass: false, message: 'Missing text input for name.' };
      if (!nameInput.hasAttribute('required')) return { pass: false, message: 'Name input needs the required attribute.' };
      if (!emailInput) return { pass: false, message: 'Missing email input.' };
      if (!textarea) return { pass: false, message: 'Missing <textarea name="message">.' };
      if (!btn) return { pass: false, message: 'Missing submit button.' };
      return { pass: true, message: 'Perfect contact form structure!' };
    },
    hints: [
      'Use <form method="post"> as the wrapper.',
      '<input type="text" name="name" placeholder="Your name" required>',
      '<textarea name="message" rows="5"></textarea>',
    ],
  },
  {
    id: 'html-09',
    category: 'HTML',
    difficulty: 'Intermediate',
    title: 'Video Embed',
    description: `Embed a video with fallback:\n- A \`<video>\` element with \`controls\` attribute\n- \`width="640"\` and \`height="360"\`\n- A \`<source>\` element inside with \`type="video/mp4"\`\n- A fallback text paragraph if video isn\'t supported`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Video</title>
</head>
<body>
  <!-- Embed your video here -->
</body>
</html>`,
    validate: (doc) => {
      const video = doc.querySelector('video');
      const source = doc.querySelector('video source');
      if (!video) return { pass: false, message: 'Missing <video> element.' };
      if (!video.hasAttribute('controls')) return { pass: false, message: '<video> needs the controls attribute.' };
      if (!source) return { pass: false, message: 'Missing <source> inside <video>.' };
      if (!source.getAttribute('type')?.includes('video')) return { pass: false, message: '<source> needs a video type attribute like type="video/mp4".' };
      return { pass: true, message: 'Video embed looks great!' };
    },
    hints: [
      '<video width="640" height="360" controls>',
      '<source src="your-video.mp4" type="video/mp4">',
      'Add a <p> fallback text: "Your browser does not support video."',
    ],
  },
  {
    id: 'html-10',
    category: 'HTML',
    difficulty: 'Advanced',
    title: 'Full Page Layout',
    description: `Build a complete semantic page:\n- \`<header>\` with a \`<nav>\`\n- \`<main>\` with an \`<article>\` and an \`<aside>\`\n- \`<footer>\` at the bottom\n- Each section must have at least one heading`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Full Page</title>
</head>
<body>
  <!-- Build your full page layout -->
</body>
</html>`,
    validate: (doc) => {
      const header = doc.querySelector('header');
      const nav = doc.querySelector('header nav');
      const main = doc.querySelector('main');
      const article = doc.querySelector('main article');
      const aside = doc.querySelector('main aside');
      const footer = doc.querySelector('footer');
      if (!header) return { pass: false, message: 'Missing <header>.' };
      if (!nav) return { pass: false, message: 'Missing <nav> inside <header>.' };
      if (!main) return { pass: false, message: 'Missing <main>.' };
      if (!article) return { pass: false, message: 'Missing <article> inside <main>.' };
      if (!aside) return { pass: false, message: 'Missing <aside> inside <main>.' };
      if (!footer) return { pass: false, message: 'Missing <footer>.' };
      return { pass: true, message: 'Excellent semantic page layout!' };
    },
    hints: [
      'Structure: <header><nav>...</nav></header>',
      '<main> holds <article> and <aside> side by side.',
      'End the page with a <footer> element.',
    ],
  },

  /* ─────────────── CSS (extra) ─────────────── */
  {
    id: 'css-06',
    category: 'CSS',
    difficulty: 'Beginner',
    title: 'Flexbox Navigation Bar',
    description: `Style a horizontal navigation bar:\n- \`.navbar\` with \`display: flex\` and \`justify-content: space-between\`\n- Background color: \`#1a1a2e\`\n- Padding of at least \`16px\`\n- \`.nav-links\` with \`display: flex\` and \`gap: 24px\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Navbar</title>
  <style>
    /* Write your CSS here */
  </style>
</head>
<body>
  <nav class="navbar">
    <span class="logo">MyBrand</span>
    <ul class="nav-links">
      <li><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
  </nav>
</body>
</html>`,
    validate: (doc) => {
      const navbar = doc.querySelector('.navbar');
      const navLinks = doc.querySelector('.nav-links');
      if (!navbar) return { pass: false, message: 'Missing .navbar element.' };
      if (!navLinks) return { pass: false, message: 'Missing .nav-links element.' };
      const nbStyle = getComputedStyle(navbar);
      const nlStyle = getComputedStyle(navLinks);
      if (nbStyle.display !== 'flex') return { pass: false, message: '.navbar needs display: flex.' };
      if (nlStyle.display !== 'flex') return { pass: false, message: '.nav-links needs display: flex.' };
      return { pass: true, message: 'Clean flexbox navbar!' };
    },
    hints: [
      '.navbar { display: flex; justify-content: space-between; align-items: center; background: #1a1a2e; padding: 16px 32px; }',
      '.nav-links { display: flex; gap: 24px; list-style: none; }',
    ],
  },
  {
    id: 'css-07',
    category: 'CSS',
    difficulty: 'Beginner',
    title: 'Card Component',
    description: `Style a \`.card\` component:\n- White or light background\n- Border radius of at least \`8px\`\n- A \`box-shadow\` for depth\n- Padding of at least \`20px\`\n- Max width of \`360px\`, centered with \`margin: auto\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Card</title>
  <style>
    body { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #f0f4f8; }
    /* Style your card here */
  </style>
</head>
<body>
  <div class="card">
    <h2>Card Title</h2>
    <p>This is a beautiful card component with proper depth and spacing.</p>
  </div>
</body>
</html>`,
    validate: (doc) => {
      const card = doc.querySelector('.card');
      if (!card) return { pass: false, message: 'Missing .card element.' };
      const style = getComputedStyle(card);
      if (style.borderRadius === '0px' || style.borderRadius === '') return { pass: false, message: 'Add border-radius to .card.' };
      if (!style.boxShadow || style.boxShadow === 'none') return { pass: false, message: 'Add a box-shadow to .card.' };
      if (parseInt(style.padding) < 16) return { pass: false, message: 'Add at least 20px padding to .card.' };
      return { pass: true, message: 'Gorgeous card design!' };
    },
    hints: [
      '.card { background: white; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); padding: 24px; max-width: 360px; margin: auto; }',
    ],
  },
  {
    id: 'css-08',
    category: 'CSS',
    difficulty: 'Intermediate',
    title: 'Responsive Two-Column',
    description: `Create a responsive two-column layout:\n- \`.container\` with \`display: flex\` and \`gap: 24px\`\n- \`.main-content\` taking \`flex: 2\` of the space\n- \`.sidebar\` taking \`flex: 1\` of the space\n- On screens under \`600px\`: stack columns vertically using a media query`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Two Column</title>
  <style>
    /* Write your CSS here */
  </style>
</head>
<body>
  <div class="container">
    <div class="main-content"><h2>Main</h2><p>Main content area.</p></div>
    <div class="sidebar"><h2>Sidebar</h2><p>Sidebar content.</p></div>
  </div>
</body>
</html>`,
    validate: (doc) => {
      const container = doc.querySelector('.container');
      const main = doc.querySelector('.main-content');
      const sidebar = doc.querySelector('.sidebar');
      if (!container) return { pass: false, message: 'Missing .container.' };
      if (!main) return { pass: false, message: 'Missing .main-content.' };
      if (!sidebar) return { pass: false, message: 'Missing .sidebar.' };
      const cStyle = getComputedStyle(container);
      if (cStyle.display !== 'flex') return { pass: false, message: '.container needs display: flex.' };
      return { pass: true, message: 'Excellent responsive two-column layout!' };
    },
    hints: [
      '.container { display: flex; gap: 24px; }',
      '.main-content { flex: 2; } .sidebar { flex: 1; }',
      '@media (max-width: 600px) { .container { flex-direction: column; } }',
    ],
  },
  {
    id: 'css-09',
    category: 'CSS',
    difficulty: 'Intermediate',
    title: 'CSS Variables Theme',
    description: `Use CSS custom properties to create a themed page:\n- Define \`--color-primary\`, \`--color-bg\`, \`--color-text\` in \`:root\`\n- Apply \`--color-bg\` to \`body\` background\n- A \`.btn\` that uses \`--color-primary\` for its background\n- A \`.heading\` that uses \`--color-text\` for color`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>CSS Variables</title>
  <style>
    /* Define your variables and use them */
  </style>
</head>
<body>
  <h1 class="heading">Hello World</h1>
  <button class="btn">Themed Button</button>
</body>
</html>`,
    validate: (doc) => {
      const rootStyle = getComputedStyle(doc.documentElement);
      const primaryVal = rootStyle.getPropertyValue('--color-primary').trim();
      const bgVal = rootStyle.getPropertyValue('--color-bg').trim();
      const textVal = rootStyle.getPropertyValue('--color-text').trim();
      if (!primaryVal) return { pass: false, message: 'Define --color-primary in :root.' };
      if (!bgVal) return { pass: false, message: 'Define --color-bg in :root.' };
      if (!textVal) return { pass: false, message: 'Define --color-text in :root.' };
      const btn = doc.querySelector('.btn');
      if (!btn) return { pass: false, message: 'Missing .btn element.' };
      return { pass: true, message: 'CSS Variables mastered!' };
    },
    hints: [
      ':root { --color-primary: #7c3aed; --color-bg: #0f0f23; --color-text: #e2e8f0; }',
      'body { background: var(--color-bg); color: var(--color-text); }',
      '.btn { background: var(--color-primary); }',
    ],
  },
  {
    id: 'css-10',
    category: 'CSS',
    difficulty: 'Advanced',
    title: 'Gradient Hero Section',
    description: `Build a full-screen hero section:\n- \`.hero\` with \`min-height: 100vh\`\n- A gradient background using \`linear-gradient\`\n- \`display: flex\` centered both axes\n- A \`.hero-title\` with font-size at least \`2.5rem\`\n- A \`.hero-btn\` with border-radius, padding and no border`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Hero</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    /* Write your hero CSS here */
  </style>
</head>
<body>
  <section class="hero">
    <div class="hero-content">
      <h1 class="hero-title">Welcome to CodeLab</h1>
      <p>Practice and improve your coding skills</p>
      <button class="hero-btn">Get Started</button>
    </div>
  </section>
</body>
</html>`,
    validate: (doc) => {
      const hero = doc.querySelector('.hero');
      const title = doc.querySelector('.hero-title');
      const btn = doc.querySelector('.hero-btn');
      if (!hero) return { pass: false, message: 'Missing .hero section.' };
      if (!title) return { pass: false, message: 'Missing .hero-title.' };
      if (!btn) return { pass: false, message: 'Missing .hero-btn.' };
      const heroStyle = getComputedStyle(hero);
      if (!heroStyle.backgroundImage || heroStyle.backgroundImage === 'none') {
        return { pass: false, message: 'Add a gradient background to .hero using linear-gradient.' };
      }
      if (heroStyle.display !== 'flex') return { pass: false, message: '.hero needs display: flex.' };
      return { pass: true, message: 'Stunning hero section!' };
    },
    hints: [
      '.hero { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #667eea, #764ba2); }',
      '.hero-title { font-size: 3rem; color: white; }',
      '.hero-btn { padding: 14px 32px; border-radius: 8px; border: none; background: white; }',
    ],
  },

  /* ─────────────── JS (extra) ─────────────── */
  {
    id: 'js-06',
    category: 'JS',
    difficulty: 'Beginner',
    title: 'Show / Hide Paragraph',
    description: `Toggle paragraph visibility:\n- A \`<p id="text">\` with any content\n- A \`<button id="toggle-btn">Show/Hide</button>\`\n- Clicking the button toggles the paragraph's visibility using \`style.display\`\n- Starts visible`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Toggle</title>
</head>
<body>
  <p id="text">This paragraph can be toggled!</p>
  <button id="toggle-btn">Show / Hide</button>

  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      const text = doc.querySelector('#text');
      const btn = doc.querySelector('#toggle-btn');
      if (!text) return { pass: false, message: 'Missing #text paragraph.' };
      if (!btn) return { pass: false, message: 'Missing #toggle-btn button.' };
      // Should be visible initially
      btn.click();
      if (text.style.display !== 'none') return { pass: false, message: 'After first click, paragraph should be hidden (display:none).' };
      btn.click();
      if (text.style.display === 'none') return { pass: false, message: 'After second click, paragraph should be visible again.' };
      return { pass: true, message: 'Toggle works perfectly!' };
    },
    hints: [
      'Use a variable to track visibility: let visible = true;',
      'On click: visible = !visible; text.style.display = visible ? "block" : "none";',
    ],
  },
  {
    id: 'js-07',
    category: 'JS',
    difficulty: 'Beginner',
    title: 'Background Color Changer',
    description: `Change background color with a button:\n- An \`<input type="color" id="picker">\` color picker\n- A \`<button id="apply-btn">Apply Color</button>\`\n- Clicking the button sets \`document.body.style.backgroundColor\` to the picker's value`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Color Changer</title>
</head>
<body>
  <h2>Pick a background color</h2>
  <input type="color" id="picker" value="#7c3aed" />
  <button id="apply-btn">Apply Color</button>

  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      const picker = doc.querySelector('#picker');
      const btn = doc.querySelector('#apply-btn');
      if (!picker) return { pass: false, message: 'Missing #picker color input.' };
      if (!btn) return { pass: false, message: 'Missing #apply-btn button.' };
      picker.value = '#ff0000';
      btn.click();
      const bg = doc.body.style.backgroundColor;
      if (!bg || bg === '') return { pass: false, message: 'Clicking the button should set body background color.' };
      return { pass: true, message: 'Color changer works!' };
    },
    hints: [
      'const picker = document.getElementById("picker");',
      'btn.addEventListener("click", () => { document.body.style.backgroundColor = picker.value; });',
    ],
  },
  {
    id: 'js-08',
    category: 'JS',
    difficulty: 'Intermediate',
    title: 'Countdown Timer',
    description: `Build a 10-second countdown timer:\n- A \`<p id="timer">10</p>\` starting at 10\n- A \`<button id="start-btn">Start</button>\`\n- Clicking Start decrements the number every second using \`setInterval\`\n- When it reaches 0, display "Time's up!" in \`#timer\``,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Countdown</title>
</head>
<body>
  <p id="timer">10</p>
  <button id="start-btn">Start</button>

  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      const timer = doc.querySelector('#timer');
      const btn = doc.querySelector('#start-btn');
      if (!timer) return { pass: false, message: 'Missing #timer element.' };
      if (!btn) return { pass: false, message: 'Missing #start-btn button.' };
      // Check script uses setInterval
      const scripts = doc.querySelectorAll('script');
      let hasInterval = false;
      scripts.forEach(s => { if (s.textContent.includes('setInterval')) hasInterval = true; });
      if (!hasInterval) return { pass: false, message: 'Use setInterval to create the countdown.' };
      return { pass: true, message: 'Countdown timer implemented correctly!' };
    },
    hints: [
      'let count = 10; const interval = setInterval(() => { ... }, 1000);',
      'Inside the interval: count--; timer.textContent = count;',
      "When count <= 0: clearInterval(interval); timer.textContent = \"Time's up!\";",
    ],
  },
  {
    id: 'js-09',
    category: 'JS',
    difficulty: 'Intermediate',
    title: 'Form Validator',
    description: `Build a client-side form validator:\n- An email input \`id="email-input"\`\n- A \`<button id="validate-btn">Validate</button>\`\n- A \`<p id="msg">\` to show feedback\n- Check if the value contains "@" and "." — show "Valid email!" or "Invalid email!" accordingly`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Validator</title>
</head>
<body>
  <input type="text" id="email-input" placeholder="Enter email..." />
  <button id="validate-btn">Validate</button>
  <p id="msg"></p>

  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      const input = doc.querySelector('#email-input');
      const btn = doc.querySelector('#validate-btn');
      const msg = doc.querySelector('#msg');
      if (!input) return { pass: false, message: 'Missing #email-input.' };
      if (!btn) return { pass: false, message: 'Missing #validate-btn.' };
      if (!msg) return { pass: false, message: 'Missing #msg element.' };
      // Test with valid email
      input.value = 'test@example.com';
      btn.click();
      if (!msg.textContent.toLowerCase().includes('valid')) {
        return { pass: false, message: 'For "test@example.com", #msg should say something like "Valid email!".' };
      }
      // Test with invalid
      input.value = 'notanemail';
      btn.click();
      if (!msg.textContent.toLowerCase().includes('invalid')) {
        return { pass: false, message: 'For "notanemail", #msg should say "Invalid email!".' };
      }
      return { pass: true, message: 'Form validator works correctly!' };
    },
    hints: [
      'const isValid = input.value.includes("@") && input.value.includes(".");',
      'msg.textContent = isValid ? "Valid email!" : "Invalid email!";',
    ],
  },
  {
    id: 'js-10',
    category: 'JS',
    difficulty: 'Advanced',
    title: 'Local Storage Notes',
    description: `Build a persistent note saver:\n- A \`<textarea id="note">\` for writing notes\n- A \`<button id="save-btn">Save</button>\`\n- On save: store the note in \`localStorage\` under key \`"myNote"\`\n- On page load: auto-load the saved note back into the textarea`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Notes</title>
</head>
<body>
  <textarea id="note" rows="6" placeholder="Write your note..."></textarea>
  <br />
  <button id="save-btn">Save Note</button>

  <script>
    // Write your JavaScript here

  </script>
</body>
</html>`,
    validate: (doc) => {
      const note = doc.querySelector('#note');
      const btn = doc.querySelector('#save-btn');
      if (!note) return { pass: false, message: 'Missing #note textarea.' };
      if (!btn) return { pass: false, message: 'Missing #save-btn button.' };
      // Check script uses localStorage
      const scripts = doc.querySelectorAll('script');
      let hasLS = false;
      scripts.forEach(s => { if (s.textContent.includes('localStorage')) hasLS = true; });
      if (!hasLS) return { pass: false, message: 'Use localStorage to save the note.' };
      // Test saving
      note.value = 'Test note content';
      btn.click();
      const saved = localStorage.getItem('myNote');
      if (saved !== 'Test note content') {
        return { pass: false, message: 'localStorage.setItem("myNote", note.value) should save the note.' };
      }
      return { pass: true, message: 'localStorage persistence implemented!' };
    },
    hints: [
      'On save: localStorage.setItem("myNote", note.value);',
      'On load: const saved = localStorage.getItem("myNote"); if (saved) note.value = saved;',
      'Put the load logic right when the script runs (no event needed).',
    ],
  },

  /* ─── HTML 11-30 ─── */
  {
    id:'html-11',category:'HTML',difficulty:'Beginner',title:'Blockquote & Cite',
    description:`Add a blockquote:\n- A \`<blockquote>\` with any text\n- A \`cite\` attribute on it\n- A \`<cite>\` element after it with the source name`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Quote</title></head>\n<body>\n  <!-- Add your blockquote here -->\n</body></html>`,
    validate:(doc)=>{
      const bq=doc.querySelector('blockquote');
      const cite=doc.querySelector('cite');
      if(!bq) return {pass:false,message:'Missing <blockquote>.'};
      if(!bq.getAttribute('cite')) return {pass:false,message:'blockquote needs a cite attribute.'};
      if(!cite) return {pass:false,message:'Missing <cite> element.'};
      return {pass:true,message:'Great use of blockquote and cite!'};
    },
    hints:['<blockquote cite="https://example.com">Quote text</blockquote>','Add <cite>Author Name</cite> below.'],
  },
  {
    id:'html-12',category:'HTML',difficulty:'Beginner',title:'Details & Summary',
    description:`Build a collapsible FAQ item:\n- A \`<details>\` element\n- A \`<summary>\` inside with a question\n- Any answer text after the summary`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>FAQ</title></head>\n<body>\n  <!-- Build your FAQ item -->\n</body></html>`,
    validate:(doc)=>{
      const details=doc.querySelector('details');
      const summary=doc.querySelector('details summary');
      if(!details) return {pass:false,message:'Missing <details> element.'};
      if(!summary||!summary.textContent.trim()) return {pass:false,message:'Missing non-empty <summary> inside <details>.'};
      return {pass:true,message:'Native collapsible works!'};
    },
    hints:['<details><summary>Question?</summary><p>Answer here.</p></details>'],
  },
  {
    id:'html-13',category:'HTML',difficulty:'Beginner',title:'Definition List',
    description:`Create a \`<dl>\` definition list with:\n- At least 3 \`<dt>\` terms\n- A \`<dd>\` definition after each term`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Definitions</title></head>\n<body>\n  <!-- Build your definition list -->\n</body></html>`,
    validate:(doc)=>{
      const dl=doc.querySelector('dl');
      const dts=doc.querySelectorAll('dl dt');
      const dds=doc.querySelectorAll('dl dd');
      if(!dl) return {pass:false,message:'Missing <dl> element.'};
      if(dts.length<3) return {pass:false,message:`Need at least 3 <dt> terms, found ${dts.length}.`};
      if(dds.length<3) return {pass:false,message:`Need at least 3 <dd> definitions, found ${dds.length}.`};
      return {pass:true,message:'Perfect definition list!'};
    },
    hints:['<dl><dt>Term</dt><dd>Definition</dd></dl>','Repeat dt/dd pairs for each entry.'],
  },
  {
    id:'html-14',category:'HTML',difficulty:'Intermediate',title:'Fieldset & Legend',
    description:`Group form fields with:\n- A \`<fieldset>\` wrapping a group of inputs\n- A \`<legend>\` as the title of the group\n- At least 2 labeled radio inputs inside`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Fieldset</title></head>\n<body><form>\n  <!-- Add fieldset here -->\n</form></body></html>`,
    validate:(doc)=>{
      const fs=doc.querySelector('fieldset');
      const legend=doc.querySelector('fieldset legend');
      const radios=doc.querySelectorAll('fieldset input[type="radio"]');
      if(!fs) return {pass:false,message:'Missing <fieldset>.'};
      if(!legend||!legend.textContent.trim()) return {pass:false,message:'Missing <legend> inside <fieldset>.'};
      if(radios.length<2) return {pass:false,message:`Need at least 2 radio inputs, found ${radios.length}.`};
      return {pass:true,message:'Great fieldset grouping!'};
    },
    hints:['<fieldset><legend>Choose one</legend><input type="radio" name="opt" value="a"><label>A</label></fieldset>'],
  },
  {
    id:'html-15',category:'HTML',difficulty:'Intermediate',title:'Progress Bar',
    description:`Add a native progress bar:\n- A \`<progress id="bar">\` with \`value="70"\` and \`max="100"\`\n- A \`<label>\` with text "Loading: 70%"\n- Both inside a \`<div class="progress-wrap">\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Progress</title></head>\n<body>\n  <!-- Add progress bar -->\n</body></html>`,
    validate:(doc)=>{
      const wrap=doc.querySelector('.progress-wrap');
      const prog=doc.querySelector('progress#bar');
      const label=doc.querySelector('label');
      if(!wrap) return {pass:false,message:'Missing <div class="progress-wrap">.'};
      if(!prog) return {pass:false,message:'Missing <progress id="bar">.'};
      if(prog.getAttribute('value')==='null'||!prog.getAttribute('value')) return {pass:false,message:'Set value attribute on <progress>.'};
      if(!label) return {pass:false,message:'Missing <label>.'};
      return {pass:true,message:'Native progress bar done!'};
    },
    hints:['<progress id="bar" value="70" max="100"></progress>','Wrap in <div class="progress-wrap">.'],
  },
  {
    id:'html-16',category:'HTML',difficulty:'Intermediate',title:'Meter Element',
    description:`Use a \`<meter>\` element to show disk usage:\n- \`id="disk"\`, \`min="0"\`, \`max="100"\`, \`value="65"\`\n- Low threshold at 20, high at 80\n- A \`<p>\` label explaining what the meter shows`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Meter</title></head>\n<body>\n  <!-- Add meter here -->\n</body></html>`,
    validate:(doc)=>{
      const meter=doc.querySelector('meter#disk');
      const p=doc.querySelector('p');
      if(!meter) return {pass:false,message:'Missing <meter id="disk">.'};
      if(!meter.getAttribute('max')) return {pass:false,message:'Set max attribute on <meter>.'};
      if(!p) return {pass:false,message:'Missing <p> label.'};
      return {pass:true,message:'Meter element used correctly!'};
    },
    hints:['<meter id="disk" min="0" max="100" value="65" low="20" high="80"></meter>'],
  },
  {
    id:'html-17',category:'HTML',difficulty:'Intermediate',title:'Responsive Picture',
    description:`Use the \`<picture>\` element for responsive images:\n- A \`<picture>\` wrapper\n- At least one \`<source media="...">\` with a \`srcset\`\n- A fallback \`<img alt="...">\` inside`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Picture</title></head>\n<body>\n  <!-- Add responsive picture -->\n</body></html>`,
    validate:(doc)=>{
      const picture=doc.querySelector('picture');
      const source=doc.querySelector('picture source');
      const img=doc.querySelector('picture img');
      if(!picture) return {pass:false,message:'Missing <picture> element.'};
      if(!source) return {pass:false,message:'Missing <source> inside <picture>.'};
      if(!img) return {pass:false,message:'Missing fallback <img> inside <picture>.'};
      if(!img.getAttribute('alt')) return {pass:false,message:'Fallback <img> needs an alt attribute.'};
      return {pass:true,message:'Responsive picture element done!'};
    },
    hints:['<picture><source media="(min-width:800px)" srcset="large.jpg"><img src="small.jpg" alt="..."></picture>'],
  },
  {
    id:'html-18',category:'HTML',difficulty:'Advanced',title:'HTML Dialog Modal',
    description:`Build a native modal dialog:\n- A \`<dialog id="modal">\` with some content inside\n- A \`<button id="open-btn">Open\` outside it\n- A \`<button id="close-btn">Close\` inside the dialog\n- JS: open-btn calls \`modal.showModal()\`, close-btn calls \`modal.close()\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Dialog</title></head>\n<body>\n  <button id="open-btn">Open Dialog</button>\n  <!-- Add dialog here -->\n  <script>/* wire buttons */</script>\n</body></html>`,
    validate:(doc)=>{
      const dialog=doc.querySelector('dialog#modal');
      const openBtn=doc.querySelector('#open-btn');
      const closeBtn=doc.querySelector('#close-btn');
      if(!dialog) return {pass:false,message:'Missing <dialog id="modal">.'};
      if(!openBtn) return {pass:false,message:'Missing #open-btn button.'};
      if(!closeBtn) return {pass:false,message:'Missing #close-btn inside the dialog.'};
      const scripts=doc.querySelectorAll('script');
      let hasShowModal=false;
      scripts.forEach(s=>{if(s.textContent.includes('showModal')) hasShowModal=true;});
      if(!hasShowModal) return {pass:false,message:'Call modal.showModal() when open-btn is clicked.'};
      return {pass:true,message:'Native dialog modal works!'};
    },
    hints:['document.getElementById("open-btn").addEventListener("click",()=>modal.showModal());','Inside dialog, button calls modal.close()'],
  },
  {
    id:'html-19',category:'HTML',difficulty:'Advanced',title:'Data Attributes',
    description:`Use custom data attributes:\n- At least 3 \`<div>\` elements each with a \`data-id\` and \`data-label\` attribute\n- A \`<ul id="output">\` list\n- JS that reads data attributes and appends \`<li>\` items to the list on load`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Data Attrs</title></head>\n<body>\n  <div data-id="1" data-label="First"></div>\n  <div data-id="2" data-label="Second"></div>\n  <div data-id="3" data-label="Third"></div>\n  <ul id="output"></ul>\n  <script>/* read data attrs */</script>\n</body></html>`,
    validate:(doc)=>{
      const divs=doc.querySelectorAll('[data-id][data-label]');
      const output=doc.querySelector('#output');
      if(divs.length<3) return {pass:false,message:`Need at least 3 elements with data-id and data-label, found ${divs.length}.`};
      if(!output) return {pass:false,message:'Missing <ul id="output">.'};
      const lis=output.querySelectorAll('li');
      if(lis.length<3) return {pass:false,message:'JS should populate #output with at least 3 <li> items from data attributes.'};
      return {pass:true,message:'Data attributes mastered!'};
    },
    hints:['document.querySelectorAll("[data-id]").forEach(el=>{ const li=document.createElement("li"); li.textContent=el.dataset.label; output.appendChild(li); });'],
  },
  {
    id:'html-20',category:'HTML',difficulty:'Advanced',title:'Accessible Heading Hierarchy',
    description:`Build a correctly nested heading structure:\n- One \`<h1>\` page title\n- Two \`<h2>\` section headings under it\n- At least one \`<h3>\` sub-heading under an \`<h2>\`\n- No skipped heading levels`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Headings</title></head>\n<body>\n  <!-- Build correct heading hierarchy -->\n</body></html>`,
    validate:(doc)=>{
      const h1s=doc.querySelectorAll('h1');
      const h2s=doc.querySelectorAll('h2');
      const h3s=doc.querySelectorAll('h3');
      if(h1s.length!==1) return {pass:false,message:`Page should have exactly 1 <h1>, found ${h1s.length}.`};
      if(h2s.length<2) return {pass:false,message:`Need at least 2 <h2> elements, found ${h2s.length}.`};
      if(h3s.length<1) return {pass:false,message:'Need at least 1 <h3> element.'};
      return {pass:true,message:'Perfect heading hierarchy!'};
    },
    hints:['Use only one <h1> per page.','<h2> sections come under <h1>, <h3> under <h2>.'],
  },
  {
    id:'html-21',category:'HTML',difficulty:'Beginner',title:'Superscript & Subscript',
    description:`Demonstrate text formatting:\n- A \`<p>\` showing a chemical formula using \`<sub>\` (e.g. H₂O)\n- A \`<p>\` showing a math expression using \`<sup>\` (e.g. x²)\n- Both paragraphs inside a \`<section>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Sub/Sup</title></head>\n<body>\n  <!-- Add sub and sup examples -->\n</body></html>`,
    validate:(doc)=>{
      const sub=doc.querySelector('sub');
      const sup=doc.querySelector('sup');
      const section=doc.querySelector('section');
      if(!section) return {pass:false,message:'Wrap everything in a <section>.'};
      if(!sub) return {pass:false,message:'Missing <sub> element.'};
      if(!sup) return {pass:false,message:'Missing <sup> element.'};
      return {pass:true,message:'Sub and sup elements used correctly!'};
    },
    hints:['<sub>2</sub> makes subscript, <sup>2</sup> makes superscript.'],
  },
  {
    id:'html-22',category:'HTML',difficulty:'Beginner',title:'Anchor Targets',
    description:`Create links with different targets:\n- A link that opens in a new tab using \`target="_blank"\` and \`rel="noopener"\`\n- A link that goes to an anchor \`#section1\` on the same page\n- A \`<div id="section1">\` to jump to`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Links</title></head>\n<body>\n  <!-- Add links and anchor -->\n</body></html>`,
    validate:(doc)=>{
      const newTabLink=doc.querySelector('a[target="_blank"]');
      const anchorLink=doc.querySelector('a[href="#section1"]');
      const section=doc.querySelector('#section1');
      if(!newTabLink) return {pass:false,message:'Missing link with target="_blank".'};
      if(!newTabLink.getAttribute('rel')?.includes('noopener')) return {pass:false,message:'New-tab link needs rel="noopener".'};
      if(!anchorLink) return {pass:false,message:'Missing link with href="#section1".'};
      if(!section) return {pass:false,message:'Missing element with id="section1".'};
      return {pass:true,message:'Link targets done correctly!'};
    },
    hints:['<a href="https://example.com" target="_blank" rel="noopener">External</a>','<a href="#section1">Jump</a> and <div id="section1">...'],
  },
  {
    id:'html-23',category:'HTML',difficulty:'Intermediate',title:'Select & Option Groups',
    description:`Build a \`<select>\` dropdown with grouped options:\n- A \`<select name="country">\`\n- Two \`<optgroup>\` elements (e.g. Asia, Europe)\n- At least 2 \`<option>\` items inside each group`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Select</title></head>\n<body><form>\n  <!-- Add grouped select -->\n</form></body></html>`,
    validate:(doc)=>{
      const select=doc.querySelector('select[name="country"]');
      const groups=doc.querySelectorAll('optgroup');
      const opts=doc.querySelectorAll('optgroup option');
      if(!select) return {pass:false,message:'Missing <select name="country">.'};
      if(groups.length<2) return {pass:false,message:`Need at least 2 <optgroup> elements, found ${groups.length}.`};
      if(opts.length<4) return {pass:false,message:'Each optgroup needs at least 2 options.'};
      return {pass:true,message:'Grouped dropdown done!'};
    },
    hints:['<select name="country"><optgroup label="Asia"><option>India</option><option>Japan</option></optgroup></select>'],
  },
  {
    id:'html-24',category:'HTML',difficulty:'Intermediate',title:'Input Types Showcase',
    description:`Demonstrate 4 different HTML5 input types in a form:\n- \`type="range"\`\n- \`type="date"\`\n- \`type="number"\`\n- \`type="search"\`\n- Each with a \`<label>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Inputs</title></head>\n<body><form>\n  <!-- Add 4 input types with labels -->\n</form></body></html>`,
    validate:(doc)=>{
      const range=doc.querySelector('input[type="range"]');
      const date=doc.querySelector('input[type="date"]');
      const number=doc.querySelector('input[type="number"]');
      const search=doc.querySelector('input[type="search"]');
      const labels=doc.querySelectorAll('label');
      if(!range) return {pass:false,message:'Missing input[type="range"].'};
      if(!date) return {pass:false,message:'Missing input[type="date"].'};
      if(!number) return {pass:false,message:'Missing input[type="number"].'};
      if(!search) return {pass:false,message:'Missing input[type="search"].'};
      if(labels.length<4) return {pass:false,message:'Each input needs a <label>.'};
      return {pass:true,message:'All 4 HTML5 input types used!'};
    },
    hints:['<label>Age: <input type="number" min="0" max="120"></label>'],
  },
  {
    id:'html-25',category:'HTML',difficulty:'Intermediate',title:'Autocomplete Datalist',
    description:`Build an autocomplete text field:\n- An \`<input list="fruits">\`\n- A \`<datalist id="fruits">\` with at least 5 \`<option>\` values\n- Wrapped in a \`<form>\` with a submit button`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Datalist</title></head>\n<body>\n  <!-- Add datalist autocomplete -->\n</body></html>`,
    validate:(doc)=>{
      const input=doc.querySelector('input[list="fruits"]');
      const datalist=doc.querySelector('datalist#fruits');
      const opts=doc.querySelectorAll('datalist#fruits option');
      if(!input) return {pass:false,message:'Missing <input list="fruits">.'};
      if(!datalist) return {pass:false,message:'Missing <datalist id="fruits">.'};
      if(opts.length<5) return {pass:false,message:`Need at least 5 options, found ${opts.length}.`};
      return {pass:true,message:'Datalist autocomplete done!'};
    },
    hints:['<input list="fruits" placeholder="Pick a fruit">','<datalist id="fruits"><option value="Apple"><option value="Mango"></datalist>'],
  },
  {
    id:'html-26',category:'HTML',difficulty:'Advanced',title:'ARIA Landmark Roles',
    description:`Add ARIA roles to a page layout:\n- A \`<header>\` with \`role="banner"\`\n- A \`<nav>\` with \`role="navigation"\` and \`aria-label\`\n- \`<main role="main">\` wrapping primary content\n- A \`<footer role="contentinfo">\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>ARIA</title></head>\n<body>\n  <!-- Build ARIA landmark layout -->\n</body></html>`,
    validate:(doc)=>{
      const banner=doc.querySelector('[role="banner"]');
      const nav=doc.querySelector('[role="navigation"]');
      const main=doc.querySelector('[role="main"]');
      const footer=doc.querySelector('[role="contentinfo"]');
      if(!banner) return {pass:false,message:'Missing element with role="banner".'};
      if(!nav) return {pass:false,message:'Missing element with role="navigation".'};
      if(!nav.getAttribute('aria-label')) return {pass:false,message:'Navigation needs aria-label.'};
      if(!main) return {pass:false,message:'Missing element with role="main".'};
      if(!footer) return {pass:false,message:'Missing element with role="contentinfo".'};
      return {pass:true,message:'ARIA landmarks implemented!'};
    },
    hints:['<header role="banner">...</header>','<nav role="navigation" aria-label="Main Navigation">'],
  },
  {
    id:'html-27',category:'HTML',difficulty:'Advanced',title:'HTML Template Tag',
    description:`Use the \`<template>\` tag:\n- A \`<template id="card-tmpl">\` with a \`.card\` div inside\n- A \`<div id="container">\`\n- JS clones the template 3 times and appends to the container`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Template</title></head>\n<body>\n  <template id="card-tmpl"><div class="card">Card</div></template>\n  <div id="container"></div>\n  <script>/* clone template 3 times */</script>\n</body></html>`,
    validate:(doc)=>{
      const tmpl=doc.querySelector('template#card-tmpl');
      const container=doc.querySelector('#container');
      if(!tmpl) return {pass:false,message:'Missing <template id="card-tmpl">.'};
      if(!container) return {pass:false,message:'Missing <div id="container">.'};
      const cards=container.querySelectorAll('.card');
      if(cards.length<3) return {pass:false,message:`Container should have 3 .card elements, found ${cards.length}.`};
      return {pass:true,message:'<template> element used perfectly!'};
    },
    hints:['const tmpl=document.getElementById("card-tmpl");','for(let i=0;i<3;i++){const clone=tmpl.content.cloneNode(true);container.appendChild(clone);}'],
  },
  {
    id:'html-28',category:'HTML',difficulty:'Advanced',title:'iFrame Embed',
    description:`Embed an external page safely:\n- An \`<iframe>\` with \`src\`, \`width="600"\`, \`height="400"\`\n- \`title\` attribute for accessibility\n- \`loading="lazy"\`\n- Wrapped in a \`<figure>\` with a \`<figcaption>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>iFrame</title></head>\n<body>\n  <!-- Embed an iframe in a figure -->\n</body></html>`,
    validate:(doc)=>{
      const figure=doc.querySelector('figure');
      const iframe=doc.querySelector('iframe');
      const caption=doc.querySelector('figcaption');
      if(!figure) return {pass:false,message:'Wrap iframe in a <figure>.'};
      if(!iframe) return {pass:false,message:'Missing <iframe>.'};
      if(!iframe.getAttribute('title')) return {pass:false,message:'iframe needs a title attribute.'};
      if(!caption) return {pass:false,message:'Missing <figcaption>.'};
      return {pass:true,message:'Accessible iframe embed done!'};
    },
    hints:['<figure><iframe src="https://example.com" width="600" height="400" title="Example" loading="lazy"></iframe><figcaption>Caption</figcaption></figure>'],
  },
  {
    id:'html-29',category:'HTML',difficulty:'Advanced',title:'Time Element',
    description:`Use the semantic \`<time>\` element:\n- At least 2 \`<time>\` elements on the page\n- Each must have a \`datetime\` attribute in valid ISO format (e.g. 2024-01-15)\n- One showing a date, one showing a time`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Time</title></head>\n<body>\n  <!-- Add time elements -->\n</body></html>`,
    validate:(doc)=>{
      const times=doc.querySelectorAll('time[datetime]');
      if(times.length<2) return {pass:false,message:`Need at least 2 <time datetime="..."> elements, found ${times.length}.`};
      return {pass:true,message:'Semantic time elements done!'};
    },
    hints:['<time datetime="2024-01-15">January 15, 2024</time>','<time datetime="14:30">2:30 PM</time>'],
  },
  {
    id:'html-30',category:'HTML',difficulty:'Beginner',title:'Keyboard Shortcut Hint',
    description:`Mark keyboard shortcuts in your UI:\n- Use the \`<kbd>\` element to show at least 3 keyboard shortcuts\n- Wrap each in a \`<p>\` describing what it does\n- All inside a \`<section>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Keyboard</title></head>\n<body>\n  <!-- Show keyboard shortcuts using <kbd> -->\n</body></html>`,
    validate:(doc)=>{
      const kbds=doc.querySelectorAll('kbd');
      const section=doc.querySelector('section');
      if(!section) return {pass:false,message:'Wrap in a <section>.'};
      if(kbds.length<3) return {pass:false,message:`Need at least 3 <kbd> elements, found ${kbds.length}.`};
      return {pass:true,message:'Keyboard hints marked up correctly!'};
    },
    hints:['<kbd>Ctrl</kbd> + <kbd>C</kbd> to Copy'],
  },

  /* ─── HTML 31-50 ─── */
  {
    id:'html-31',category:'HTML',difficulty:'Beginner',title:'Abbreviation Tag',
    description:`Use the \`<abbr>\` tag to define abbreviations:\n- At least 3 \`<abbr>\` elements\n- Each must have a \`title\` attribute with the full form\n- All inside a \`<p>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Abbr</title></head>\n<body>\n  <!-- Use abbr tags -->\n</body></html>`,
    validate:(doc)=>{
      const abbrs=doc.querySelectorAll('abbr[title]');
      if(abbrs.length<3) return {pass:false,message:`Need at least 3 <abbr title="..."> elements, found ${abbrs.length}.`};
      return {pass:true,message:'Abbreviations marked up correctly!'};
    },
    hints:['<abbr title="HyperText Markup Language">HTML</abbr>'],
  },
  {
    id:'html-32',category:'HTML',difficulty:'Beginner',title:'Mark Highlight',
    description:`Highlight important text with \`<mark>\`:\n- A paragraph with at least 2 \`<mark>\` elements highlighting key words\n- A heading above the paragraph\n- All inside a \`<article>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Mark</title></head>\n<body>\n  <!-- Use mark to highlight text -->\n</body></html>`,
    validate:(doc)=>{
      const marks=doc.querySelectorAll('mark');
      const article=doc.querySelector('article');
      if(!article) return {pass:false,message:'Wrap in an <article>.'};
      if(marks.length<2) return {pass:false,message:`Need at least 2 <mark> elements, found ${marks.length}.`};
      return {pass:true,message:'Text highlighted with <mark>!'};
    },
    hints:['<p>The <mark>important</mark> word is highlighted.</p>'],
  },
  {
    id:'html-33',category:'HTML',difficulty:'Beginner',title:'Address Element',
    description:`Use the \`<address>\` element for contact info:\n- Wrap contact info in \`<address>\`\n- Include a name, email link (\`mailto:\`), and phone link (\`tel:\`)\n- All inside a \`<footer>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Address</title></head>\n<body>\n  <!-- Add address in footer -->\n</body></html>`,
    validate:(doc)=>{
      const address=doc.querySelector('footer address');
      const mailto=doc.querySelector('a[href^="mailto:"]');
      const tel=doc.querySelector('a[href^="tel:"]');
      if(!address) return {pass:false,message:'Missing <address> inside <footer>.'};
      if(!mailto) return {pass:false,message:'Missing mailto link.'};
      if(!tel) return {pass:false,message:'Missing tel link.'};
      return {pass:true,message:'Contact info marked up correctly!'};
    },
    hints:['<address><a href="mailto:you@example.com">Email</a><br><a href="tel:+1234567890">Phone</a></address>'],
  },
  {
    id:'html-34',category:'HTML',difficulty:'Intermediate',title:'Figure with Responsive Image',
    description:`Add a responsive image:\n- \`<img>\` with \`srcset\` and \`sizes\` attributes\n- A fallback \`src\`\n- Non-empty \`alt\`\n- Wrapped in \`<figure>\` with \`<figcaption>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Responsive Img</title></head>\n<body>\n  <!-- Add responsive image -->\n</body></html>`,
    validate:(doc)=>{
      const img=doc.querySelector('figure img');
      const figcaption=doc.querySelector('figcaption');
      if(!img) return {pass:false,message:'Missing <img> inside <figure>.'};
      if(!img.getAttribute('srcset')) return {pass:false,message:'<img> needs a srcset attribute.'};
      if(!img.getAttribute('sizes')) return {pass:false,message:'<img> needs a sizes attribute.'};
      if(!img.getAttribute('alt')) return {pass:false,message:'<img> needs an alt attribute.'};
      if(!figcaption) return {pass:false,message:'Missing <figcaption>.'};
      return {pass:true,message:'Responsive image done!'};
    },
    hints:['<img srcset="small.jpg 480w, large.jpg 800w" sizes="(max-width:600px) 480px, 800px" src="fallback.jpg" alt="...">'],
  },
  {
    id:'html-35',category:'HTML',difficulty:'Intermediate',title:'Accessible Table',
    description:`Create an accessible data table:\n- \`<table>\` with a \`<caption>\`\n- \`<thead>\` with \`<th scope="col">\` for each column\n- \`<tbody>\` with at least 3 rows\n- At least one \`<th scope="row">\` in each body row`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Accessible Table</title></head>\n<body>\n  <!-- Build accessible table -->\n</body></html>`,
    validate:(doc)=>{
      const caption=doc.querySelector('table caption');
      const colThs=doc.querySelectorAll('thead th[scope="col"]');
      const rowThs=doc.querySelectorAll('tbody th[scope="row"]');
      const rows=doc.querySelectorAll('tbody tr');
      if(!caption) return {pass:false,message:'Missing <caption> inside <table>.'};
      if(colThs.length<2) return {pass:false,message:'Header needs <th scope="col"> for each column.'};
      if(rows.length<3) return {pass:false,message:'Need at least 3 rows in <tbody>.'};
      if(rowThs.length<1) return {pass:false,message:'Each row should have <th scope="row">.'};
      return {pass:true,message:'Accessible table complete!'};
    },
    hints:['<table><caption>Title</caption><thead><tr><th scope="col">Name</th></tr></thead>'],
  },
  {
    id:'html-36',category:'HTML',difficulty:'Intermediate',title:'Breadcrumb Navigation',
    description:`Build an accessible breadcrumb:\n- A \`<nav aria-label="Breadcrumb">\`\n- An \`<ol>\` inside it (ordered list)\n- At least 3 \`<li>\` items, last one with \`aria-current="page"\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Breadcrumb</title></head>\n<body>\n  <!-- Build breadcrumb navigation -->\n</body></html>`,
    validate:(doc)=>{
      const nav=doc.querySelector('nav[aria-label]');
      const ol=doc.querySelector('nav ol');
      const items=doc.querySelectorAll('nav ol li');
      const current=doc.querySelector('[aria-current="page"]');
      if(!nav) return {pass:false,message:'Missing <nav aria-label="Breadcrumb">.'};
      if(!ol) return {pass:false,message:'Missing <ol> inside nav.'};
      if(items.length<3) return {pass:false,message:`Need at least 3 <li> items, found ${items.length}.`};
      if(!current) return {pass:false,message:'Last item needs aria-current="page".'};
      return {pass:true,message:'Accessible breadcrumb done!'};
    },
    hints:['<nav aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Current</li></ol></nav>'],
  },
  {
    id:'html-37',category:'HTML',difficulty:'Advanced',title:'Skip Navigation Link',
    description:`Add a skip-to-content accessibility feature:\n- A \`<a href="#main-content" class="skip-link">\` as the first element in \`<body>\`\n- A \`<main id="main-content">\`\n- CSS to visually hide the link until focused`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Skip Nav</title>\n<style>/* Style skip link */</style></head>\n<body>\n  <!-- Add skip nav link then main content -->\n</body></html>`,
    validate:(doc)=>{
      const skip=doc.querySelector('a.skip-link[href="#main-content"]');
      const main=doc.querySelector('main#main-content');
      if(!skip) return {pass:false,message:'Missing <a href="#main-content" class="skip-link">.'};
      if(!main) return {pass:false,message:'Missing <main id="main-content">.'};
      return {pass:true,message:'Skip navigation implemented!'};
    },
    hints:['<a href="#main-content" class="skip-link">Skip to content</a>','CSS: .skip-link { position:absolute; top:-40px; } .skip-link:focus { top:0; }'],
  },
  {
    id:'html-38',category:'HTML',difficulty:'Advanced',title:'SVG Inline Icon',
    description:`Embed an SVG icon inline:\n- An \`<svg>\` element with \`role="img"\` and \`aria-label\`\n- A \`<title>\` inside the SVG\n- At least one SVG shape (\`<circle>\`, \`<rect>\`, or \`<path>\`)\n- Width and height set`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>SVG</title></head>\n<body>\n  <!-- Add inline SVG icon -->\n</body></html>`,
    validate:(doc)=>{
      const svg=doc.querySelector('svg[role="img"]');
      const title=doc.querySelector('svg title');
      const shape=doc.querySelector('svg circle,svg rect,svg path');
      if(!svg) return {pass:false,message:'Missing <svg role="img">.'};
      if(!svg.getAttribute('aria-label')) return {pass:false,message:'SVG needs aria-label.'};
      if(!title) return {pass:false,message:'Missing <title> inside SVG.'};
      if(!shape) return {pass:false,message:'SVG needs at least one shape (circle, rect, or path).'};
      return {pass:true,message:'Accessible inline SVG done!'};
    },
    hints:['<svg role="img" aria-label="Circle icon" width="50" height="50"><title>Circle</title><circle cx="25" cy="25" r="20" fill="blue"/></svg>'],
  },
  {
    id:'html-39',category:'HTML',difficulty:'Advanced',title:'Schema.org Microdata',
    description:`Add microdata to a product card:\n- A \`<div itemscope itemtype="https://schema.org/Product">\`\n- \`<span itemprop="name">\` for product name\n- \`<span itemprop="description">\`\n- \`<span itemprop="price">\` or a nested Offer`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Microdata</title></head>\n<body>\n  <!-- Add Schema.org microdata -->\n</body></html>`,
    validate:(doc)=>{
      const product=doc.querySelector('[itemscope][itemtype*="schema.org"]');
      const name=doc.querySelector('[itemprop="name"]');
      const desc=doc.querySelector('[itemprop="description"]');
      if(!product) return {pass:false,message:'Missing itemscope + itemtype attribute.'};
      if(!name) return {pass:false,message:'Missing itemprop="name".'};
      if(!desc) return {pass:false,message:'Missing itemprop="description".'};
      return {pass:true,message:'Schema.org microdata added!'};
    },
    hints:['<div itemscope itemtype="https://schema.org/Product"><span itemprop="name">Widget</span><span itemprop="description">Best widget ever</span></div>'],
  },
  {
    id:'html-40',category:'HTML',difficulty:'Advanced',title:'Open Graph Meta Tags',
    description:`Add Open Graph meta tags in \`<head>\`:\n- \`og:title\`\n- \`og:description\`\n- \`og:image\` with a URL\n- \`og:url\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/>\n  <!-- Add OG tags here -->\n  <title>OG Tags</title>\n</head>\n<body><h1>My Page</h1></body></html>`,
    validate:(doc)=>{
      const ogTitle=doc.querySelector('meta[property="og:title"]');
      const ogDesc=doc.querySelector('meta[property="og:description"]');
      const ogImg=doc.querySelector('meta[property="og:image"]');
      const ogUrl=doc.querySelector('meta[property="og:url"]');
      if(!ogTitle) return {pass:false,message:'Missing og:title meta tag.'};
      if(!ogDesc) return {pass:false,message:'Missing og:description meta tag.'};
      if(!ogImg) return {pass:false,message:'Missing og:image meta tag.'};
      if(!ogUrl) return {pass:false,message:'Missing og:url meta tag.'};
      return {pass:true,message:'Open Graph tags complete!'};
    },
    hints:['<meta property="og:title" content="My Page">','<meta property="og:image" content="https://example.com/img.jpg">'],
  },
  {
    id:'html-41',category:'HTML',difficulty:'Beginner',title:'Code & Pre Tags',
    description:`Display code snippets:\n- A \`<pre><code>\` block showing an HTML example (any code)\n- An inline \`<code>\` inside a paragraph\n- Both inside a \`<section>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Code</title></head>\n<body>\n  <!-- Display code snippets -->\n</body></html>`,
    validate:(doc)=>{
      const preCode=doc.querySelector('pre code');
      const inlineCode=doc.querySelector('p code');
      const section=doc.querySelector('section');
      if(!section) return {pass:false,message:'Wrap in a <section>.'};
      if(!preCode) return {pass:false,message:'Missing <pre><code> block.'};
      if(!inlineCode) return {pass:false,message:'Missing inline <code> inside a <p>.'};
      return {pass:true,message:'Code elements used correctly!'};
    },
    hints:['<pre><code>&lt;p&gt;Hello&lt;/p&gt;</code></pre>','Use &lt; &gt; to escape HTML inside code.'],
  },
  {
    id:'html-42',category:'HTML',difficulty:'Beginner',title:'Ruby Annotation',
    description:`Add ruby annotations (common in East Asian typography):\n- At least 2 \`<ruby>\` elements\n- Each with \`<rt>\` annotation above\n- Wrapped in a \`<p>\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Ruby</title></head>\n<body>\n  <!-- Add ruby annotations -->\n</body></html>`,
    validate:(doc)=>{
      const rubies=doc.querySelectorAll('ruby');
      const rts=doc.querySelectorAll('rt');
      if(rubies.length<2) return {pass:false,message:`Need at least 2 <ruby> elements, found ${rubies.length}.`};
      if(rts.length<2) return {pass:false,message:'Each <ruby> needs an <rt> annotation.'};
      return {pass:true,message:'Ruby annotations added!'};
    },
    hints:['<ruby>漢<rt>かん</rt></ruby>','<ruby>字<rt>じ</rt></ruby>'],
  },
  {
    id:'html-43',category:'HTML',difficulty:'Intermediate',title:'Multi-column Checkbox List',
    description:`Build a preference form:\n- A \`<fieldset>\` titled "Interests"\n- At least 6 checkbox inputs each with a paired \`<label>\`\n- Use \`for\` attribute on labels matching input \`id\`s\n- A submit button`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Checkboxes</title></head>\n<body><form>\n  <!-- Add fieldset with checkboxes -->\n</form></body></html>`,
    validate:(doc)=>{
      const fs=doc.querySelector('fieldset');
      const checks=doc.querySelectorAll('input[type="checkbox"]');
      const labels=doc.querySelectorAll('label[for]');
      if(!fs) return {pass:false,message:'Missing <fieldset>.'};
      if(checks.length<6) return {pass:false,message:`Need at least 6 checkboxes, found ${checks.length}.`};
      if(labels.length<6) return {pass:false,message:'Each checkbox needs a <label for="...">.'};
      return {pass:true,message:'Checkbox preference form done!'};
    },
    hints:['<input type="checkbox" id="sports" name="interests" value="sports"><label for="sports">Sports</label>'],
  },
  {
    id:'html-44',category:'HTML',difficulty:'Intermediate',title:'Stepper Number Input',
    description:`Build a quantity selector:\n- An \`<input type="number" id="qty">\` with \`min="1"\`, \`max="10"\`, \`step="1"\`, \`value="1"\`\n- A \`<label for="qty">\`\n- A \`<button id="dec">\` to decrement\n- A \`<button id="inc">\` to increment\n- JS wires dec/inc buttons`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Stepper</title></head>\n<body>\n  <label for="qty">Quantity:</label>\n  <button id="dec">-</button>\n  <input type="number" id="qty" min="1" max="10" step="1" value="1">\n  <button id="inc">+</button>\n  <script>/* wire buttons */</script>\n</body></html>`,
    validate:(doc)=>{
      const qty=doc.querySelector('#qty');
      const dec=doc.querySelector('#dec');
      const inc=doc.querySelector('#inc');
      if(!qty||!dec||!inc) return {pass:false,message:'Missing #qty, #dec or #inc.'};
      inc.click();
      if(parseInt(qty.value)<2) return {pass:false,message:'Clicking + should increase quantity.'};
      dec.click();dec.click();
      if(parseInt(qty.value)<1) return {pass:false,message:'Value should not go below min=1.'};
      return {pass:true,message:'Stepper works correctly!'};
    },
    hints:['inc.addEventListener("click",()=>{ if(qty.value<10) qty.value++; });','dec.addEventListener("click",()=>{ if(qty.value>1) qty.value--; });'],
  },
  {
    id:'html-45',category:'HTML',difficulty:'Advanced',title:'Drag & Drop List',
    description:`Build a draggable list:\n- A \`<ul id="drag-list">\` with 4 \`<li draggable="true">\` items\n- JS handles \`dragstart\`, \`dragover\`, and \`drop\` events to reorder items`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Drag Drop</title></head>\n<body>\n  <ul id="drag-list">\n    <li draggable="true">Item 1</li>\n    <li draggable="true">Item 2</li>\n    <li draggable="true">Item 3</li>\n    <li draggable="true">Item 4</li>\n  </ul>\n  <script>/* add drag events */</script>\n</body></html>`,
    validate:(doc)=>{
      const items=doc.querySelectorAll('#drag-list li[draggable="true"]');
      if(items.length<4) return {pass:false,message:`Need at least 4 draggable <li> items, found ${items.length}.`};
      const scripts=doc.querySelectorAll('script');
      let hasDrag=false;
      scripts.forEach(s=>{if(s.textContent.includes('dragover')||s.textContent.includes('dragstart')) hasDrag=true;});
      if(!hasDrag) return {pass:false,message:'Add dragstart and dragover event listeners.'};
      return {pass:true,message:'Drag and drop list done!'};
    },
    hints:['li.addEventListener("dragstart",e=>e.dataTransfer.setData("text",li.outerHTML));','list.addEventListener("dragover",e=>e.preventDefault());'],
  },
  {
    id:'html-46',category:'HTML',difficulty:'Intermediate',title:'Multi-Step Form',
    description:`Build a 2-step form:\n- Step 1: div \`#step1\` with name and email inputs\n- Step 2: div \`#step2\` (hidden initially) with a message textarea\n- A "Next" button that hides step 1 and shows step 2\n- A "Submit" button on step 2`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Multi Step</title></head>\n<body><form id="form">\n  <div id="step1"><!-- step 1 inputs --></div>\n  <div id="step2" style="display:none"><!-- step 2 inputs --></div>\n  <script>/* handle next */</script>\n</form></body></html>`,
    validate:(doc)=>{
      const step1=doc.querySelector('#step1');
      const step2=doc.querySelector('#step2');
      const nextBtn=doc.querySelector('button[id*="next"],button[class*="next"]')||Array.from(doc.querySelectorAll('button')).find(b=>b.textContent.toLowerCase().includes('next'));
      if(!step1) return {pass:false,message:'Missing #step1.'};
      if(!step2) return {pass:false,message:'Missing #step2.'};
      if(!nextBtn) return {pass:false,message:'Add a Next button.'};
      nextBtn.click();
      if(step2.style.display==='none') return {pass:false,message:'Clicking Next should show #step2.'};
      return {pass:true,message:'Multi-step form works!'};
    },
    hints:['nextBtn.addEventListener("click",()=>{step1.style.display="none";step2.style.display="block";});'],
  },
  {
    id:'html-47',category:'HTML',difficulty:'Beginner',title:'Strikethrough & Insertion',
    description:`Mark edits in text:\n- A \`<p>\` with \`<del>\` for deleted text\n- A \`<p>\` with \`<ins>\` for inserted text\n- Both inside a \`<section class="changelog">\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Edits</title></head>\n<body>\n  <!-- Show del and ins elements -->\n</body></html>`,
    validate:(doc)=>{
      const del=doc.querySelector('del');
      const ins=doc.querySelector('ins');
      const section=doc.querySelector('.changelog');
      if(!section) return {pass:false,message:'Missing <section class="changelog">.'};
      if(!del) return {pass:false,message:'Missing <del> element.'};
      if(!ins) return {pass:false,message:'Missing <ins> element.'};
      return {pass:true,message:'Edit markup done correctly!'};
    },
    hints:['<del>Old price: $50</del>','<ins>New price: $30</ins>'],
  },
  {
    id:'html-48',category:'HTML',difficulty:'Intermediate',title:'Output Element',
    description:`Use the native \`<output>\` element:\n- Two \`<input type="range">\` sliders for width and height\n- An \`<output id="result">\` that updates with the values\n- JS listens to input events on both sliders`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Output</title></head>\n<body>\n  <label>Width: <input type="range" id="w" min="1" max="500" value="100"></label>\n  <label>Height: <input type="range" id="h" min="1" max="500" value="100"></label>\n  <output id="result">100 x 100</output>\n  <script>/* update output */</script>\n</body></html>`,
    validate:(doc)=>{
      const output=doc.querySelector('output#result');
      const w=doc.querySelector('#w');
      const h=doc.querySelector('#h');
      if(!output) return {pass:false,message:'Missing <output id="result">.'};
      if(!w||!h) return {pass:false,message:'Missing #w or #h range inputs.'};
      w.value=200;w.dispatchEvent(new Event('input'));
      if(!output.textContent.includes('200')) return {pass:false,message:'Output should update when slider changes (include the value 200).'};
      return {pass:true,message:'Output element wired correctly!'};
    },
    hints:['[w,h].forEach(el=>el.addEventListener("input",()=>result.value=`${w.value} x ${h.value}`));'],
  },
  {
    id:'html-49',category:'HTML',difficulty:'Advanced',title:'Live Search Filter',
    description:`Build a live search filter:\n- An \`<input id="search">\`\n- A \`<ul id="items">\` with at least 6 \`<li>\` items\n- JS filters visible items as user types (hide non-matches with display:none)`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Search</title></head>\n<body>\n  <input id="search" placeholder="Search...">\n  <ul id="items">\n    <li>Apple</li><li>Banana</li><li>Cherry</li>\n    <li>Date</li><li>Elderberry</li><li>Fig</li>\n  </ul>\n  <script>/* filter items */</script>\n</body></html>`,
    validate:(doc)=>{
      const search=doc.querySelector('#search');
      const items=doc.querySelector('#items');
      if(!search) return {pass:false,message:'Missing #search input.'};
      if(!items) return {pass:false,message:'Missing #items list.'};
      const lis=items.querySelectorAll('li');
      if(lis.length<6) return {pass:false,message:`Need at least 6 <li> items, found ${lis.length}.`};
      search.value='App';
      search.dispatchEvent(new Event('input'));
      const visible=[...lis].filter(li=>li.style.display!=='none');
      if(visible.length>3) return {pass:false,message:'Typing "App" should hide most items.'};
      return {pass:true,message:'Live search filter works!'};
    },
    hints:['search.addEventListener("input",()=>{ lis.forEach(li=>{ li.style.display=li.textContent.toLowerCase().includes(search.value.toLowerCase())?"":"none"; }); });'],
  },
  {
    id:'html-50',category:'HTML',difficulty:'Advanced',title:'Print Stylesheet',
    description:`Create a page with a print-specific stylesheet:\n- A visible \`<style media="screen">\` that gives body a dark background\n- A \`<style media="print">\` that resets background to white and hides \`.no-print\` elements\n- A \`<div class="no-print">\` that should be hidden in print\n- A \`<main>\` with content to print`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Print</title>\n  <!-- Add screen and print styles -->\n</head>\n<body>\n  <div class="no-print">Navigation (hidden in print)</div>\n  <main><h1>Print Me</h1><p>This content will print.</p></main>\n</body></html>`,
    validate:(doc)=>{
      const printStyle=doc.querySelector('style[media="print"]');
      const noPrint=doc.querySelector('.no-print');
      const main=doc.querySelector('main');
      if(!printStyle) return {pass:false,message:'Missing <style media="print">.'};
      if(!noPrint) return {pass:false,message:'Missing element with class no-print.'};
      if(!main) return {pass:false,message:'Missing <main> element.'};
      return {pass:true,message:'Print stylesheet implemented!'};
    },
    hints:['<style media="print">.no-print{display:none;}body{background:white;}</style>'],
  },

  /* ─── CSS 11-30 ─── */
  {id:'css-11',category:'CSS',difficulty:'Beginner',title:'Text Styling',
    description:`Style a \`.headline\` element:\n- \`font-family\` sans-serif\n- \`font-size\` at least \`2rem\`\n- \`letter-spacing\` at least \`2px\`\n- \`text-transform: uppercase\`\n- \`color\` not black`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Text</title>\n<style>/* style .headline */</style></head>\n<body><h1 class="headline">Hello World</h1></body></html>`,
    validate:(doc)=>{const el=doc.querySelector('.headline');if(!el)return{pass:false,message:'Missing .headline'};const s=getComputedStyle(el);if(parseInt(s.fontSize)<30)return{pass:false,message:'font-size must be at least 2rem.'};if(!s.letterSpacing||s.letterSpacing==='0px')return{pass:false,message:'Add letter-spacing.'};if(s.textTransform!=='uppercase')return{pass:false,message:'Set text-transform:uppercase.'};return{pass:true,message:'Text styled beautifully!'};},
    hints:['.headline{font-family:sans-serif;font-size:2.5rem;letter-spacing:4px;text-transform:uppercase;color:#7c3aed;}'],
  },
  {id:'css-12',category:'CSS',difficulty:'Beginner',title:'Button Hover Effect',
    description:`Style a \`.btn\` button:\n- Background \`#7c3aed\`, white text\n- \`padding\` 12px 28px, \`border-radius\` 8px\n- On \`:hover\`: scale to 1.05 with \`transform\` and change background`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Button</title>\n<style>/* style .btn */</style></head>\n<body><button class="btn">Click Me</button></body></html>`,
    validate:(doc)=>{const btn=doc.querySelector('.btn');if(!btn)return{pass:false,message:'Missing .btn'};const s=getComputedStyle(btn);if(s.borderRadius==='0px')return{pass:false,message:'Add border-radius.'};if(parseInt(s.paddingTop)<10)return{pass:false,message:'Add padding.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes(':hover'))return{pass:false,message:'Add a :hover rule.'};return{pass:true,message:'Button hover effect done!'};},
    hints:['.btn:hover{transform:scale(1.05);background:#6d28d9;}'],
  },
  {id:'css-13',category:'CSS',difficulty:'Beginner',title:'Box Model Visualizer',
    description:`Create a \`.box\` that demonstrates all box model parts:\n- \`width:200px\`, \`height:100px\`\n- \`padding:20px\`\n- \`border:4px solid\`\n- \`margin:40px auto\`\n- A contrasting background color`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Box Model</title>\n<style>/* style .box */</style></head>\n<body><div class="box">Box Model</div></body></html>`,
    validate:(doc)=>{const box=doc.querySelector('.box');if(!box)return{pass:false,message:'Missing .box'};const s=getComputedStyle(box);if(s.width!=='200px')return{pass:false,message:'width must be 200px.'};if(parseInt(s.paddingTop)<16)return{pass:false,message:'padding must be at least 20px.'};if(s.borderTopWidth==='0px')return{pass:false,message:'Add a border.'};return{pass:true,message:'Box model demonstrated!'};},
    hints:['.box{width:200px;height:100px;padding:20px;border:4px solid #7c3aed;margin:40px auto;background:#ede9fe;}'],
  },
  {id:'css-14',category:'CSS',difficulty:'Intermediate',title:'CSS Grid Photo Gallery',
    description:`Build a grid gallery:\n- \`.gallery\` with \`display:grid\`\n- \`grid-template-columns\`: 3 equal columns using \`repeat\` and \`1fr\`\n- \`gap\` of at least \`16px\`\n- At least 6 \`.photo\` items with a background color and \`aspect-ratio:1\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Gallery</title>\n<style>/* style gallery */</style></head>\n<body>\n<div class="gallery">\n  <div class="photo"></div><div class="photo"></div><div class="photo"></div>\n  <div class="photo"></div><div class="photo"></div><div class="photo"></div>\n</div></body></html>`,
    validate:(doc)=>{const g=doc.querySelector('.gallery');if(!g)return{pass:false,message:'Missing .gallery'};const s=getComputedStyle(g);if(s.display!=='grid')return{pass:false,message:'.gallery needs display:grid.'};const photos=doc.querySelectorAll('.photo');if(photos.length<6)return{pass:false,message:'Need at least 6 .photo items.'};return{pass:true,message:'Grid gallery done!'};},
    hints:['.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}','.photo{aspect-ratio:1;background:#7c3aed;}'],
  },
  {id:'css-15',category:'CSS',difficulty:'Intermediate',title:'Sticky Header',
    description:`Make a header stick to the top:\n- \`.header\` with \`position:sticky\`, \`top:0\`, \`z-index\` ≥ 10\n- A \`background-color\` (not transparent)\n- Enough content below to scroll`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Sticky</title>\n<style>body{height:200vh;}/* style header */</style></head>\n<body>\n<header class="header"><h1>Sticky Nav</h1></header>\n<main><p>Scroll down...</p></main></body></html>`,
    validate:(doc)=>{const h=doc.querySelector('.header');if(!h)return{pass:false,message:'Missing .header'};const s=getComputedStyle(h);if(s.position!=='sticky')return{pass:false,message:'position must be sticky.'};if(s.top!=='0px')return{pass:false,message:'top must be 0.'};if(!s.zIndex||s.zIndex==='auto')return{pass:false,message:'Add a z-index.'};return{pass:true,message:'Sticky header works!'};},
    hints:['.header{position:sticky;top:0;z-index:100;background:#1a1a2e;color:white;padding:16px;}'],
  },
  {id:'css-16',category:'CSS',difficulty:'Intermediate',title:'Dark Mode Toggle',
    description:`Implement a CSS-only dark mode:\n- Default light: \`body\` white background, dark text\n- A \`#dark-toggle\` checkbox (hidden with CSS)\n- When checked: \`body\` gets dark background and light text via sibling selector`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Dark Mode</title>\n<style>/* implement dark mode */</style></head>\n<body>\n<input type="checkbox" id="dark-toggle">\n<label for="dark-toggle">Toggle Dark Mode</label>\n<p>This text changes with dark mode.</p></body></html>`,
    validate:(doc)=>{const toggle=doc.querySelector('#dark-toggle');if(!toggle)return{pass:false,message:'Missing #dark-toggle.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes(':checked'))return{pass:false,message:'Use :checked selector for dark mode.'};return{pass:true,message:'CSS dark mode toggle done!'};},
    hints:['#dark-toggle:checked ~ body{background:#0f0f23;color:#e2e8f0;}','#dark-toggle{display:none;}'],
  },
  {id:'css-17',category:'CSS',difficulty:'Intermediate',title:'Animated Loading Spinner',
    description:`Create a CSS loading spinner:\n- \`.spinner\` with \`width\` and \`height\` of at least 40px\n- \`border-radius:50%\`\n- A transparent border with one colored side\n- \`animation\` using \`@keyframes\` to spin 360° infinitely`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Spinner</title>\n<style>body{display:flex;align-items:center;justify-content:center;min-height:100vh;}\n/* add spinner */</style></head>\n<body><div class="spinner"></div></body></html>`,
    validate:(doc)=>{const sp=doc.querySelector('.spinner');if(!sp)return{pass:false,message:'Missing .spinner'};const s=getComputedStyle(sp);if(s.borderRadius!=='50%')return{pass:false,message:'border-radius must be 50%.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes('@keyframes'))return{pass:false,message:'Add @keyframes for spin animation.'};if(!styleTag.textContent.includes('animation'))return{pass:false,message:'Apply animation to .spinner.'};return{pass:true,message:'Spinner animating!'};},
    hints:['@keyframes spin{to{transform:rotate(360deg)}}','.spinner{width:48px;height:48px;border-radius:50%;border:4px solid #e2e8f0;border-top-color:#7c3aed;animation:spin 0.8s linear infinite;}'],
  },
  {id:'css-18',category:'CSS',difficulty:'Intermediate',title:'Tooltip on Hover',
    description:`Build a pure CSS tooltip:\n- A \`.tooltip-trigger\` element\n- A \`.tooltip\` sibling hidden by default (opacity 0)\n- On \`.tooltip-trigger:hover + .tooltip\`: opacity 1, visible\n- Position the tooltip above the trigger`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Tooltip</title>\n<style>/* build tooltip */</style></head>\n<body style="padding:100px">\n<button class="tooltip-trigger">Hover me</button>\n<span class="tooltip">I am a tooltip!</span></body></html>`,
    validate:(doc)=>{const trigger=doc.querySelector('.tooltip-trigger');const tt=doc.querySelector('.tooltip');if(!trigger)return{pass:false,message:'Missing .tooltip-trigger.'};if(!tt)return{pass:false,message:'Missing .tooltip.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes(':hover'))return{pass:false,message:'Add :hover rule to show tooltip.'};return{pass:true,message:'CSS tooltip done!'};},
    hints:['.tooltip{opacity:0;position:absolute;background:#1a1a2e;color:white;padding:8px;border-radius:4px;}','.tooltip-trigger:hover+.tooltip{opacity:1;}'],
  },
  {id:'css-19',category:'CSS',difficulty:'Advanced',title:'CSS Grid Dashboard Layout',
    description:`Build a dashboard grid:\n- \`.dashboard\` with \`display:grid\`\n- \`grid-template-areas\` defining: sidebar, header, main, footer\n- Each area filled by a child with matching \`grid-area\`\n- Min height \`100vh\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Dashboard</title>\n<style>*{margin:0;box-sizing:border-box;}/* layout */</style></head>\n<body>\n<div class="dashboard">\n  <header class="dash-header">Header</header>\n  <aside class="dash-sidebar">Sidebar</aside>\n  <main class="dash-main">Main Content</main>\n  <footer class="dash-footer">Footer</footer>\n</div></body></html>`,
    validate:(doc)=>{const d=doc.querySelector('.dashboard');if(!d)return{pass:false,message:'Missing .dashboard'};const s=getComputedStyle(d);if(s.display!=='grid')return{pass:false,message:'.dashboard needs display:grid.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes('grid-template-areas'))return{pass:false,message:'Use grid-template-areas.'};if(!styleTag.textContent.includes('grid-area'))return{pass:false,message:'Set grid-area on child elements.'};return{pass:true,message:'Dashboard grid layout done!'};},
    hints:['.dashboard{display:grid;grid-template-areas:"sidebar header""sidebar main""sidebar footer";grid-template-columns:240px 1fr;min-height:100vh;}'],
  },
  {id:'css-20',category:'CSS',difficulty:'Advanced',title:'Glassmorphism Card',
    description:`Create a glassmorphism card:\n- \`.glass-card\` on a gradient \`body\` background\n- \`background: rgba(255,255,255,0.1)\`\n- \`backdrop-filter: blur(...)\`\n- \`border: 1px solid rgba(255,255,255,0.2)\`\n- Centered on the page`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Glass</title>\n<style>body{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#667eea,#764ba2);}/* glass card */</style></head>\n<body><div class="glass-card"><h2>Glass Card</h2><p>Frosted glass effect</p></div></body></html>`,
    validate:(doc)=>{const card=doc.querySelector('.glass-card');if(!card)return{pass:false,message:'Missing .glass-card'};const s=getComputedStyle(card);if(!s.backdropFilter||s.backdropFilter==='none')return{pass:false,message:'Add backdrop-filter:blur(...).'};if(!s.background.includes('rgba'))return{pass:false,message:'Use rgba background for glass effect.'};return{pass:true,message:'Glassmorphism achieved!'};},
    hints:['.glass-card{background:rgba(255,255,255,0.1);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.2);border-radius:16px;padding:32px;}'],
  },
  {id:'css-21',category:'CSS',difficulty:'Beginner',title:'CSS Reset & Normalize',
    description:`Apply a basic CSS reset:\n- Set \`*\` to \`box-sizing:border-box\`, \`margin:0\`, \`padding:0\`\n- Set \`body\` \`font-family\` to a sans-serif stack\n- Set \`img\` to \`max-width:100%\` and \`display:block\`\n- Set \`a\` \`color:inherit\` and \`text-decoration:none\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Reset</title>\n<style>/* add your CSS reset here */</style></head>\n<body><p>Defaults reset!</p><a href="#">Link</a><img src="https://picsum.photos/100" alt="img"></body></html>`,
    validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('box-sizing'))return{pass:false,message:'Set box-sizing:border-box on *.'};if(!css.includes('font-family'))return{pass:false,message:'Set font-family on body.'};if(!css.includes('max-width'))return{pass:false,message:'Set max-width:100% on img.'};return{pass:true,message:'CSS reset applied!'};},
    hints:['*{box-sizing:border-box;margin:0;padding:0;}','img{max-width:100%;display:block;}','a{color:inherit;text-decoration:none;}'],
  },
  {id:'css-22',category:'CSS',difficulty:'Beginner',title:'Pseudo-element Underline',
    description:`Use \`::after\` to add a decorative underline:\n- A \`.underline-title\` element with \`position:relative\`\n- A \`::after\` pseudo-element absolutely positioned below the text\n- Width 60%, height 3px, colored background\n- \`transition\` on hover: width 100%`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Pseudo</title>\n<style>/* add underline effect */</style></head>\n<body><h2 class="underline-title">Hover Me</h2></body></html>`,
    validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('::after')&&!css.includes(':after'))return{pass:false,message:'Use ::after pseudo-element.'};if(!css.includes('position'))return{pass:false,message:'Use position:absolute on ::after.'};if(!css.includes('transition'))return{pass:false,message:'Add a transition for the effect.'};return{pass:true,message:'Pseudo-element underline done!'};},
    hints:['.underline-title{position:relative;display:inline-block;}','.underline-title::after{content:"";position:absolute;bottom:-4px;left:0;width:60%;height:3px;background:#7c3aed;transition:width 0.3s;}','.underline-title:hover::after{width:100%;}'],
  },
  {id:'css-23',category:'CSS',difficulty:'Intermediate',title:'Aspect Ratio Box',
    description:`Create a responsive 16:9 video container:\n- \`.video-wrap\` with \`aspect-ratio:16/9\`\n- \`width:100%\`, \`max-width:800px\`, \`margin:auto\`\n- A child \`.video-inner\` filling 100% width/height\n- A contrasting background color on the inner element`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Aspect Ratio</title>\n<style>/* style video wrap */</style></head>\n<body><div class="video-wrap"><div class="video-inner">Video Here</div></div></body></html>`,
    validate:(doc)=>{const wrap=doc.querySelector('.video-wrap');if(!wrap)return{pass:false,message:'Missing .video-wrap'};const s=getComputedStyle(wrap);if(!s.aspectRatio||s.aspectRatio==='auto')return{pass:false,message:'Set aspect-ratio:16/9 on .video-wrap.'};const inner=doc.querySelector('.video-inner');if(!inner)return{pass:false,message:'Missing .video-inner'};return{pass:true,message:'Aspect ratio container done!'};},
    hints:['.video-wrap{aspect-ratio:16/9;width:100%;max-width:800px;margin:auto;}','.video-inner{width:100%;height:100%;background:#7c3aed;}'],
  },
  {id:'css-24',category:'CSS',difficulty:'Intermediate',title:'CSS Clip-Path Shape',
    description:`Create a decorative shape using \`clip-path\`:\n- A \`.shape\` div with at least \`200px\` width and height\n- Apply \`clip-path:polygon(...)\` or \`clip-path:circle(...)\`\n- A vibrant background color or gradient\n- Centered on the page`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Clip Path</title>\n<style>body{display:flex;align-items:center;justify-content:center;min-height:100vh;background:#f0f4f8;}/* add shape */</style></head>\n<body><div class="shape"></div></body></html>`,
    validate:(doc)=>{const shape=doc.querySelector('.shape');if(!shape)return{pass:false,message:'Missing .shape'};const s=getComputedStyle(shape);if(!s.clipPath||s.clipPath==='none')return{pass:false,message:'Apply clip-path to .shape.'};return{pass:true,message:'Clip-path shape created!'};},
    hints:['.shape{width:200px;height:200px;background:linear-gradient(135deg,#7c3aed,#06b6d4);clip-path:polygon(50% 0%,100% 100%,0% 100%);}'],
  },
  {id:'css-25',category:'CSS',difficulty:'Intermediate',title:'CSS Counter',
    description:`Use CSS counters to auto-number a list:\n- A \`.counted-list\` \`<ol>\` with at least 4 \`<li>\` items\n- Reset counter on \`.counted-list\`\n- Use \`counter-increment\` and \`::before\` to show custom numbers like "Step 1:"`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Counter</title>\n<style>/* add CSS counter */</style></head>\n<body><ol class="counted-list"><li>First step</li><li>Second step</li><li>Third step</li><li>Fourth step</li></ol></body></html>`,
    validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('counter-reset'))return{pass:false,message:'Use counter-reset on .counted-list.'};if(!css.includes('counter-increment'))return{pass:false,message:'Use counter-increment on li.'};if(!css.includes('::before')&&!css.includes(':before'))return{pass:false,message:'Display counter with ::before.'};return{pass:true,message:'CSS counter working!'};},
    hints:['.counted-list{counter-reset:steps;list-style:none;}','.counted-list li{counter-increment:steps;}','.counted-list li::before{content:"Step "counter(steps)": ";}'],
  },
  {id:'css-26',category:'CSS',difficulty:'Advanced',title:'Scroll Snap Slider',
    description:`Build a horizontal scroll snap slider:\n- \`.slider\` with \`display:flex\`, \`overflow-x:scroll\`, \`scroll-snap-type:x mandatory\`\n- Each \`.slide\` with \`scroll-snap-align:start\`, \`min-width:100%\`, \`height:300px\`\n- At least 4 slides with different background colors`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Slider</title>\n<style>*{box-sizing:border-box;}/* add slider styles */</style></head>\n<body>\n<div class="slider">\n  <div class="slide" style="background:#7c3aed"></div>\n  <div class="slide" style="background:#06b6d4"></div>\n  <div class="slide" style="background:#f59e0b"></div>\n  <div class="slide" style="background:#10b981"></div>\n</div></body></html>`,
    validate:(doc)=>{const slider=doc.querySelector('.slider');if(!slider)return{pass:false,message:'Missing .slider'};const s=getComputedStyle(slider);if(!s.scrollSnapType||s.scrollSnapType==='none')return{pass:false,message:'Add scroll-snap-type:x mandatory to .slider.'};const slides=doc.querySelectorAll('.slide');if(slides.length<4)return{pass:false,message:'Need at least 4 .slide elements.'};return{pass:true,message:'Scroll snap slider done!'};},
    hints:['.slider{display:flex;overflow-x:scroll;scroll-snap-type:x mandatory;}','.slide{scroll-snap-align:start;min-width:100%;height:300px;}'],
  },
  {id:'css-27',category:'CSS',difficulty:'Advanced',title:'CSS Neon Glow Effect',
    description:`Create a neon glow text effect:\n- \`.neon\` text on a dark background\n- \`color\` a vibrant cyan or pink\n- \`text-shadow\` with multiple layers for glow\n- A \`@keyframes\` flicker animation that alternates shadow intensity`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Neon</title>\n<style>body{background:#0a0a0a;display:flex;align-items:center;justify-content:center;min-height:100vh;}/* add neon */</style></head>\n<body><h1 class="neon">NEON</h1></body></html>`,
    validate:(doc)=>{const el=doc.querySelector('.neon');if(!el)return{pass:false,message:'Missing .neon'};const s=getComputedStyle(el);if(!s.textShadow||s.textShadow==='none')return{pass:false,message:'Add text-shadow for glow effect.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes('@keyframes'))return{pass:false,message:'Add flicker @keyframes animation.'};return{pass:true,message:'Neon glow effect done!'};},
    hints:['.neon{color:#0ff;text-shadow:0 0 10px #0ff,0 0 40px #0ff,0 0 80px #0ff;animation:flicker 2s infinite;}','@keyframes flicker{0%,100%{text-shadow:0 0 10px #0ff,0 0 40px #0ff;}50%{text-shadow:none;}}'],
  },
  {id:'css-28',category:'CSS',difficulty:'Advanced',title:'CSS Masonry Layout',
    description:`Approximate a masonry layout:\n- \`.masonry\` with \`columns:3\` and \`column-gap:16px\`\n- At least 6 \`.masonry-item\` children with varying heights\n- \`break-inside:avoid\` on items\n- \`margin-bottom\` on items`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Masonry</title>\n<style>/* masonry layout */</style></head>\n<body>\n<div class="masonry">\n  <div class="masonry-item" style="height:120px;background:#7c3aed"></div>\n  <div class="masonry-item" style="height:200px;background:#06b6d4"></div>\n  <div class="masonry-item" style="height:80px;background:#f59e0b"></div>\n  <div class="masonry-item" style="height:160px;background:#10b981"></div>\n  <div class="masonry-item" style="height:140px;background:#ef4444"></div>\n  <div class="masonry-item" style="height:100px;background:#8b5cf6"></div>\n</div></body></html>`,
    validate:(doc)=>{const m=doc.querySelector('.masonry');if(!m)return{pass:false,message:'Missing .masonry'};const s=getComputedStyle(m);if(!s.columnCount||s.columnCount==='auto')return{pass:false,message:'Set columns:3 on .masonry.'};const items=doc.querySelectorAll('.masonry-item');if(items.length<6)return{pass:false,message:'Need at least 6 .masonry-item elements.'};return{pass:true,message:'Masonry layout done!'};},
    hints:['.masonry{columns:3;column-gap:16px;}','.masonry-item{break-inside:avoid;margin-bottom:16px;}'],
  },
  {id:'css-29',category:'CSS',difficulty:'Advanced',title:'Custom Checkbox',
    description:`Style a custom checkbox:\n- Hide the native \`input[type="checkbox"]\`\n- Show a styled \`label::before\` as the box\n- On \`:checked\`: change \`::before\` to show a checkmark (via content or background)\n- Smooth \`transition\``,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Checkbox</title>\n<style>/* custom checkbox */</style></head>\n<body>\n<input type="checkbox" id="cb" class="custom-cb">\n<label for="cb">Accept terms</label>\n</body></html>`,
    validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('::before')&&!css.includes(':before'))return{pass:false,message:'Use ::before on label to create custom box.'};if(!css.includes(':checked'))return{pass:false,message:'Style the :checked state.'};const cb=doc.querySelector('.custom-cb');if(!cb)return{pass:false,message:'Missing .custom-cb input.'};return{pass:true,message:'Custom checkbox done!'};},
    hints:['.custom-cb{display:none;}','.custom-cb+label{display:flex;align-items:center;cursor:pointer;}','.custom-cb+label::before{content:"";width:18px;height:18px;border:2px solid #7c3aed;border-radius:4px;margin-right:8px;transition:background 0.2s;}','.custom-cb:checked+label::before{background:#7c3aed;content:"✓";}'],
  },
  {id:'css-30',category:'CSS',difficulty:'Intermediate',title:'CSS Accordion',
    description:`Build a CSS-only accordion:\n- Use \`<details>\` and \`<summary>\` elements\n- Style \`.accordion\` wrapper, \`summary\` with custom arrow using \`::after\`\n- Smooth height transition on \`details[open]\`\n- At least 3 accordion items`,
    starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Accordion</title>\n<style>/* style accordion */</style></head>\n<body>\n<div class="accordion">\n  <details><summary>Item 1</summary><p>Content 1</p></details>\n  <details><summary>Item 2</summary><p>Content 2</p></details>\n  <details><summary>Item 3</summary><p>Content 3</p></details>\n</div></body></html>`,
    validate:(doc)=>{const items=doc.querySelectorAll('.accordion details');if(items.length<3)return{pass:false,message:'Need at least 3 <details> in .accordion.'};const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('summary'))return{pass:false,message:'Style the summary elements.'};if(!css.includes('::after')&&!css.includes(':after'))return{pass:false,message:'Add ::after arrow on summary.'};return{pass:true,message:'CSS accordion done!'};},
    hints:['summary::after{content:"▼";float:right;}','details[open] summary::after{content:"▲";}'],
  },

  /* ─── CSS 31-50 ─── */
  {id:'css-31',category:'CSS',difficulty:'Beginner',title:'Font Size Scale',description:`Define a type scale using only CSS:\n- \`h1\` → \`3rem\`, \`h2\` → \`2rem\`, \`h3\` → \`1.5rem\`, \`p\` → \`1rem\`\n- All inside a \`.content\` wrapper`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Type Scale</title><style>/* type scale */</style></head><body><div class="content"><h1>H1</h1><h2>H2</h2><h3>H3</h3><p>Paragraph</p></div></body></html>`,validate:(doc)=>{const h1=doc.querySelector('h1');if(!h1)return{pass:false,message:'Missing h1'};const s=getComputedStyle(h1);if(parseInt(s.fontSize)<44)return{pass:false,message:'h1 must be at least 3rem (≈48px).'};const h2=doc.querySelector('h2');if(parseInt(getComputedStyle(h2).fontSize)<28)return{pass:false,message:'h2 must be at least 2rem.'};return{pass:true,message:'Type scale applied!'};},hints:['h1{font-size:3rem;}h2{font-size:2rem;}h3{font-size:1.5rem;}p{font-size:1rem;}']},
  {id:'css-32',category:'CSS',difficulty:'Beginner',title:'Focus Ring Styling',description:`Style a custom focus ring for accessibility:\n- An \`<input>\` and a \`<button>\`\n- Remove default outline\n- On \`:focus\`: add a visible colored \`box-shadow\` or \`outline\`\n- Transition effect`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Focus</title><style>/* style focus */</style></head><body><input placeholder="Type here"><br><br><button>Click me</button></body></html>`,validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes(':focus'))return{pass:false,message:'Add :focus styles.'};if(!css.includes('outline')&&!css.includes('box-shadow'))return{pass:false,message:'Use outline or box-shadow on :focus.'};return{pass:true,message:'Focus ring styled!'};},hints:['input:focus,button:focus{outline:3px solid #7c3aed;outline-offset:2px;}']},
  {id:'css-33',category:'CSS',difficulty:'Intermediate',title:'Frosted Sidebar',description:`Create a frosted-glass sidebar:\n- \`.sidebar\` fixed on left, full height, \`width:260px\`\n- \`backdrop-filter:blur\`, semi-transparent dark background\n- \`.main\` with \`margin-left:260px\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Sidebar</title><style>*{margin:0;box-sizing:border-box;}body{background:linear-gradient(135deg,#667eea,#764ba2);min-height:100vh;}/* sidebar */</style></head><body><aside class="sidebar"><p>Menu</p></aside><main class="main"><h1>Content</h1></main></body></html>`,validate:(doc)=>{const sb=doc.querySelector('.sidebar');if(!sb)return{pass:false,message:'Missing .sidebar'};const s=getComputedStyle(sb);if(s.position!=='fixed')return{pass:false,message:'.sidebar must be position:fixed.'};if(!s.backdropFilter||s.backdropFilter==='none')return{pass:false,message:'Add backdrop-filter:blur.'};return{pass:true,message:'Frosted sidebar done!'};},hints:['.sidebar{position:fixed;left:0;top:0;height:100vh;width:260px;backdrop-filter:blur(10px);background:rgba(0,0,0,0.3);}']},
  {id:'css-34',category:'CSS',difficulty:'Intermediate',title:'Pricing Card Highlight',description:`Build 3 pricing cards, one highlighted:\n- \`.card\` base style: padding, border-radius, border\n- \`.card.featured\` with different background and \`transform:scale(1.05)\`\n- Layout: flex row, centered`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Pricing</title><style>/* pricing cards */</style></head><body>\n<div class="cards">\n  <div class="card"><h2>Basic</h2><p>$9/mo</p></div>\n  <div class="card featured"><h2>Pro</h2><p>$29/mo</p></div>\n  <div class="card"><h2>Elite</h2><p>$59/mo</p></div>\n</div></body></html>`,validate:(doc)=>{const featured=doc.querySelector('.card.featured');if(!featured)return{pass:false,message:'Missing .card.featured'};const s=getComputedStyle(featured);if(!s.transform||s.transform==='none')return{pass:false,message:'.card.featured needs transform:scale(1.05).'};const cards=doc.querySelector('.cards');if(!cards)return{pass:false,message:'Missing .cards wrapper'};if(getComputedStyle(cards).display!=='flex')return{pass:false,message:'.cards needs display:flex.'};return{pass:true,message:'Pricing cards done!'};},hints:['.cards{display:flex;gap:24px;justify-content:center;}','.card{padding:32px;border-radius:12px;border:2px solid #e2e8f0;}','.card.featured{background:#7c3aed;color:white;transform:scale(1.05);}']},
  {id:'css-35',category:'CSS',difficulty:'Intermediate',title:'CSS Skeleton Loader',description:`Create a skeleton loading screen:\n- At least 3 \`.skeleton\` elements of different sizes\n- Background: \`#e2e8f0\`, border-radius\n- A \`@keyframes shimmer\` animation using \`background-position\`\n- Apply the animation to all skeleton elements`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Skeleton</title><style>body{padding:24px;}/* skeleton */</style></head><body>\n<div class="skeleton" style="height:20px;width:60%;"></div><br>\n<div class="skeleton" style="height:20px;width:80%;"></div><br>\n<div class="skeleton" style="height:20px;width:40%;"></div></body></html>`,validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('@keyframes'))return{pass:false,message:'Add @keyframes shimmer animation.'};if(!css.includes('animation'))return{pass:false,message:'Apply animation to .skeleton.'};const items=doc.querySelectorAll('.skeleton');if(items.length<3)return{pass:false,message:'Need at least 3 .skeleton elements.'};return{pass:true,message:'Skeleton loader done!'};},hints:['.skeleton{background:linear-gradient(90deg,#e2e8f0 25%,#f8fafc 50%,#e2e8f0 75%);background-size:200%;border-radius:4px;animation:shimmer 1.5s infinite;}','@keyframes shimmer{0%{background-position:200%}100%{background-position:-200%}}']},
  {id:'css-36',category:'CSS',difficulty:'Advanced',title:'CSS Parallax Section',description:`Create a parallax scrolling hero:\n- \`.parallax\` section with \`background-attachment:fixed\`\n- A background image or gradient\n- \`min-height:60vh\`\n- A text overlay centered inside`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Parallax</title><style>body{margin:0;}/* parallax */</style></head><body>\n<div class="parallax"><h1 class="overlay-text">Parallax</h1></div>\n<div style="height:100vh;background:#fff;padding:40px"><p>Scroll to see the effect</p></div></body></html>`,validate:(doc)=>{const p=doc.querySelector('.parallax');if(!p)return{pass:false,message:'Missing .parallax'};const s=getComputedStyle(p);if(s.backgroundAttachment!=='fixed')return{pass:false,message:'Set background-attachment:fixed on .parallax.'};if(parseInt(s.minHeight)<300)return{pass:false,message:'min-height should be at least 60vh.'};return{pass:true,message:'Parallax effect done!'};},hints:['.parallax{background:url("https://picsum.photos/1600/900") center/cover;background-attachment:fixed;min-height:60vh;display:flex;align-items:center;justify-content:center;}']},
  {id:'css-37',category:'CSS',difficulty:'Advanced',title:'CSS Grid Named Lines',description:`Use named grid lines:\n- \`.grid\` with \`grid-template-columns:[sidebar-start] 250px [sidebar-end main-start] 1fr [main-end]\`\n- Place \`.sidebar\` from sidebar-start to sidebar-end\n- Place \`.content\` from main-start to main-end`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Named Lines</title><style>*{box-sizing:border-box;}/* grid */</style></head><body><div class="grid"><aside class="sidebar">Sidebar</aside><main class="content">Content</main></div></body></html>`,validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('['))return{pass:false,message:'Use named grid lines with [].'};const grid=doc.querySelector('.grid');if(!grid)return{pass:false,message:'Missing .grid'};if(getComputedStyle(grid).display!=='grid')return{pass:false,message:'.grid needs display:grid.'};return{pass:true,message:'Named grid lines used!'};},hints:['.grid{display:grid;grid-template-columns:[sidebar-start] 250px [sidebar-end main-start] 1fr [main-end];min-height:100vh;}','.sidebar{grid-column:sidebar-start/sidebar-end;}','.content{grid-column:main-start/main-end;}']},
  {id:'css-38',category:'CSS',difficulty:'Advanced',title:'CSS-Only Hamburger Menu',description:`Build a CSS-only hamburger menu:\n- A hidden \`#menu-toggle\` checkbox\n- Three \`<span>\` lines forming the burger icon, styled with \`::before\`/\`::after\` or separate spans\n- When checked: animate lines into an ✕\n- Nav links hidden by default, visible when checked`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Hamburger</title><style>/* hamburger */</style></head><body>\n<input type="checkbox" id="menu-toggle">\n<label for="menu-toggle" class="burger">\n  <span></span><span></span><span></span>\n</label>\n<nav class="nav"><a href="#">Home</a><a href="#">About</a></nav></body></html>`,validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes(':checked'))return{pass:false,message:'Use :checked to toggle the menu.'};const toggle=doc.querySelector('#menu-toggle');if(!toggle)return{pass:false,message:'Missing #menu-toggle checkbox.'};const nav=doc.querySelector('.nav');if(!nav)return{pass:false,message:'Missing .nav element.'};return{pass:true,message:'CSS hamburger menu done!'};},hints:['#menu-toggle{display:none;}','.nav{display:none;}','#menu-toggle:checked~.nav{display:flex;}']},
  {id:'css-39',category:'CSS',difficulty:'Advanced',title:'CSS Grid Auto-Fit',description:`Create a responsive auto-fit grid:\n- \`.auto-grid\` with \`display:grid\`\n- \`grid-template-columns: repeat(auto-fit, minmax(200px,1fr))\`\n- \`gap:16px\`\n- At least 6 \`.item\` children with fixed height and colored backgrounds`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Auto-fit</title><style>/* auto-fit grid */</style></head><body>\n<div class="auto-grid">\n  <div class="item" style="background:#7c3aed;height:120px"></div>\n  <div class="item" style="background:#06b6d4;height:120px"></div>\n  <div class="item" style="background:#f59e0b;height:120px"></div>\n  <div class="item" style="background:#10b981;height:120px"></div>\n  <div class="item" style="background:#ef4444;height:120px"></div>\n  <div class="item" style="background:#8b5cf6;height:120px"></div>\n</div></body></html>`,validate:(doc)=>{const g=doc.querySelector('.auto-grid');if(!g)return{pass:false,message:'Missing .auto-grid'};const s=getComputedStyle(g);if(s.display!=='grid')return{pass:false,message:'.auto-grid needs display:grid.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes('auto-fit'))return{pass:false,message:'Use repeat(auto-fit,...) in grid-template-columns.'};return{pass:true,message:'Auto-fit grid done!'};},hints:['.auto-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;}']},
  {id:'css-40',category:'CSS',difficulty:'Advanced',title:'CSS Paint Worklet (Houdini)',description:`Demonstrate CSS custom property animation:\n- Define \`--progress\` CSS variable on \`.bar\`\n- Animate \`--progress\` from 0 to 100 using \`@keyframes\`\n- Use \`@property\` to register \`--progress\` as \`<number>\`\n- Display as a width: \`calc(var(--progress) * 1%)\` on an inner element`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Houdini</title><style>/* CSS custom property animation */</style></head><body><div class="bar"><div class="fill"></div></div></body></html>`,validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('@property'))return{pass:false,message:'Register --progress with @property.'};if(!css.includes('--progress'))return{pass:false,message:'Define and use --progress CSS variable.'};if(!css.includes('@keyframes'))return{pass:false,message:'Animate with @keyframes.'};return{pass:true,message:'CSS Houdini animation done!'};},hints:['@property --progress{syntax:"<number>";initial-value:0;inherits:false;}','.bar{animation:load 2s forwards;}','@keyframes load{to{--progress:100}}','.fill{width:calc(var(--progress)*1%);height:20px;background:#7c3aed;}']},
  {id:'css-41',category:'CSS',difficulty:'Beginner',title:'Overflow Hidden Crop',description:`Crop an image using overflow:\n- \`.image-crop\` wrapper with \`width:200px\`, \`height:200px\`, \`overflow:hidden\`, \`border-radius:50%\`\n- An \`<img>\` inside scaled larger than the wrapper`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Crop</title><style>/* crop image */</style></head><body><div class="image-crop"><img src="https://picsum.photos/300/300" alt="avatar"></div></body></html>`,validate:(doc)=>{const crop=doc.querySelector('.image-crop');if(!crop)return{pass:false,message:'Missing .image-crop'};const s=getComputedStyle(crop);if(s.overflow!=='hidden')return{pass:false,message:'overflow must be hidden.'};if(s.borderRadius==='0px')return{pass:false,message:'Add border-radius:50% for circle crop.'};return{pass:true,message:'Image cropped to circle!'};},hints:['.image-crop{width:200px;height:200px;overflow:hidden;border-radius:50%;}','.image-crop img{width:100%;height:100%;object-fit:cover;}']},
  {id:'css-42',category:'CSS',difficulty:'Intermediate',title:'CSS Tabs',description:`Build CSS-only tabs:\n- 3 hidden radio inputs, each with a matching \`<label>\`\n- 3 \`.tab-content\` panels\n- When radio checked: corresponding panel visible, label highlighted\n- Default first tab active`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Tabs</title><style>/* tabs */</style></head><body>\n<input type="radio" name="tab" id="t1" checked>\n<input type="radio" name="tab" id="t2">\n<input type="radio" name="tab" id="t3">\n<div class="tab-bar">\n  <label for="t1">Tab 1</label>\n  <label for="t2">Tab 2</label>\n  <label for="t3">Tab 3</label>\n</div>\n<div class="tab-content" id="c1">Content 1</div>\n<div class="tab-content" id="c2">Content 2</div>\n<div class="tab-content" id="c3">Content 3</div></body></html>`,validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes(':checked'))return{pass:false,message:'Use :checked to show/hide tab content.'};const radios=doc.querySelectorAll('input[type="radio"][name="tab"]');if(radios.length<3)return{pass:false,message:'Need 3 radio inputs with name="tab".'};return{pass:true,message:'CSS tabs done!'};},hints:['input[type=radio]{display:none;}','.tab-content{display:none;}','#t1:checked~#c1,#t2:checked~#c2,#t3:checked~#c3{display:block;}']},
  {id:'css-43',category:'CSS',difficulty:'Intermediate',title:'Stacked Cards Effect',description:`Create stacked cards using \`::before\`/\`::after\`:\n- \`.stacked-card\` with \`position:relative\`\n- \`::before\` and \`::after\` as background layers offset slightly\n- Different background colors per pseudo-element\n- Box shadow for depth`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Stacked</title><style>body{display:flex;align-items:center;justify-content:center;min-height:100vh;background:#f0f4f8;}/* stacked card */</style></head><body><div class="stacked-card"><h2>Card Title</h2><p>Card content here</p></div></body></html>`,validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('::before')&&!css.includes(':before'))return{pass:false,message:'Use ::before for stacking effect.'};if(!css.includes('::after')&&!css.includes(':after'))return{pass:false,message:'Use ::after for stacking effect.'};const card=doc.querySelector('.stacked-card');if(!card)return{pass:false,message:'Missing .stacked-card'};return{pass:true,message:'Stacked cards effect done!'};},hints:['.stacked-card{position:relative;z-index:1;padding:24px;border-radius:12px;background:white;}','.stacked-card::before,.stacked-card::after{content:"";position:absolute;border-radius:12px;background:#7c3aed20;}','.stacked-card::before{inset:8px -8px -8px 8px;z-index:-1;}','.stacked-card::after{inset:16px -16px -16px 16px;z-index:-2;}']},
  {id:'css-44',category:'CSS',difficulty:'Beginner',title:'Color Palette',description:`Display a color palette:\n- A \`.palette\` flex container\n- At least 5 \`.swatch\` divs, each \`80px × 80px\`\n- Each swatch has a different background-color\n- A small \`<span>\` label inside showing the color name or hex`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Palette</title><style>/* palette */</style></head><body><div class="palette"></div></body></html>`,validate:(doc)=>{const palette=doc.querySelector('.palette');if(!palette)return{pass:false,message:'Missing .palette.'};const swatches=doc.querySelectorAll('.swatch');if(swatches.length<5)return{pass:false,message:`Need at least 5 .swatch items, found ${swatches.length}.`};const labels=doc.querySelectorAll('.swatch span');if(labels.length<5)return{pass:false,message:'Each swatch needs a <span> label.'};return{pass:true,message:'Color palette done!'};},hints:['.palette{display:flex;gap:8px;}','.swatch{width:80px;height:80px;border-radius:8px;display:flex;align-items:flex-end;padding:4px;}']},
  {id:'css-45',category:'CSS',difficulty:'Intermediate',title:'Reading Progress Bar',description:`Build a reading progress bar at top of page:\n- \`#progress-bar\` fixed at top, full width, \`height:4px\`, \`z-index:999\`\n- JS updates \`width\` as user scrolls based on \`scrollY / (scrollHeight - innerHeight)\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Progress</title><style>body{height:400vh;padding:20px;}/* progress bar */</style></head><body><div id="progress-bar"></div><h1>Scroll Down</h1><script>/* update progress */</script></body></html>`,validate:(doc)=>{const bar=doc.querySelector('#progress-bar');if(!bar)return{pass:false,message:'Missing #progress-bar.'};const s=getComputedStyle(bar);if(s.position!=='fixed')return{pass:false,message:'#progress-bar must be position:fixed.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes('#progress-bar'))return{pass:false,message:'Style #progress-bar in CSS.'};const scripts=doc.querySelectorAll('script');let hasScroll=false;scripts.forEach(s=>{ if(s.textContent.includes('scroll')) hasScroll=true;});if(!hasScroll)return{pass:false,message:'JS should listen to scroll event.'};return{pass:true,message:'Reading progress bar done!'};},hints:['#progress-bar{position:fixed;top:0;left:0;height:4px;background:#7c3aed;z-index:999;width:0%;}','window.addEventListener("scroll",()=>{ const pct=window.scrollY/(document.body.scrollHeight-window.innerHeight)*100; bar.style.width=pct+"%"; });']},
  {id:'css-46',category:'CSS',difficulty:'Advanced',title:'CSS Reveal on Scroll',description:`Animate elements in as they scroll into view:\n- At least 4 \`.reveal\` elements with \`opacity:0\` and \`transform:translateY(40px)\`\n- JS uses \`IntersectionObserver\` to add class \`.visible\`\n- \`.reveal.visible\`: \`opacity:1\`, \`transform:none\`, with \`transition\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Reveal</title><style>body{padding:20px;}/* reveal */</style></head><body>\n<div class="reveal"><h2>Section 1</h2></div>\n<div class="reveal"><h2>Section 2</h2></div>\n<div class="reveal"><h2>Section 3</h2></div>\n<div class="reveal"><h2>Section 4</h2></div>\n<script>/* intersection observer */</script></body></html>`,validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('.reveal'))return{pass:false,message:'Style .reveal elements.'};if(!css.includes('transition'))return{pass:false,message:'Add transition to .reveal.'};const scripts=doc.querySelectorAll('script');let hasObserver=false;scripts.forEach(s=>{if(s.textContent.includes('IntersectionObserver')) hasObserver=true;});if(!hasObserver)return{pass:false,message:'Use IntersectionObserver in JS.'};return{pass:true,message:'Scroll reveal animation done!'};},hints:['.reveal{opacity:0;transform:translateY(40px);transition:all 0.6s ease;}','.reveal.visible{opacity:1;transform:none;}','const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible");})});document.querySelectorAll(".reveal").forEach(el=>obs.observe(el));']},
  {id:'css-47',category:'CSS',difficulty:'Intermediate',title:'CSS Ribbon Badge',description:`Add a corner ribbon badge to a card:\n- \`.ribbon-card\` with \`position:relative\` and \`overflow:hidden\`\n- A \`.ribbon\` span absolutely positioned in top-right corner\n- Rotated 45° with \`transform:rotate(45deg)\`\n- Text "NEW", colored background`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Ribbon</title><style>body{display:flex;align-items:center;justify-content:center;min-height:100vh;background:#f0f4f8;}/* ribbon */</style></head><body><div class="ribbon-card"><span class="ribbon">NEW</span><h2>Product Title</h2><p>Product description here</p></div></body></html>`,validate:(doc)=>{const card=doc.querySelector('.ribbon-card');const ribbon=doc.querySelector('.ribbon');if(!card)return{pass:false,message:'Missing .ribbon-card'};if(!ribbon)return{pass:false,message:'Missing .ribbon'};const cs=getComputedStyle(card);const rs=getComputedStyle(ribbon);if(cs.position!=='relative')return{pass:false,message:'.ribbon-card needs position:relative.'};if(rs.position!=='absolute')return{pass:false,message:'.ribbon needs position:absolute.'};if(!rs.transform||rs.transform==='none')return{pass:false,message:'Rotate .ribbon with transform.'};return{pass:true,message:'Ribbon badge done!'};},hints:['.ribbon-card{position:relative;overflow:hidden;padding:32px;border-radius:12px;background:white;}','.ribbon{position:absolute;top:14px;right:-22px;background:#7c3aed;color:white;padding:4px 40px;transform:rotate(45deg);}']},
  {id:'css-48',category:'CSS',difficulty:'Beginner',title:'CSS Gradient Text',description:`Make text filled with a gradient:\n- \`.gradient-text\` with \`background: linear-gradient(...)\`\n- \`-webkit-background-clip: text\`\n- \`-webkit-text-fill-color: transparent\`\n- Font size at least \`3rem\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Gradient Text</title><style>body{display:flex;align-items:center;justify-content:center;min-height:100vh;}/* gradient text */</style></head><body><h1 class="gradient-text">Gradient</h1></body></html>`,validate:(doc)=>{const el=doc.querySelector('.gradient-text');if(!el)return{pass:false,message:'Missing .gradient-text'};const s=getComputedStyle(el);if(!s.backgroundImage||s.backgroundImage==='none')return{pass:false,message:'Apply linear-gradient as background.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes('background-clip'))return{pass:false,message:'Add background-clip:text.'};return{pass:true,message:'Gradient text done!'};},hints:['.gradient-text{font-size:3rem;background:linear-gradient(to right,#7c3aed,#06b6d4);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}']},
  {id:'css-49',category:'CSS',difficulty:'Advanced',title:'CSS Morphing Shape',description:`Animate a morphing blob shape:\n- \`.blob\` div with \`border-radius\` set to asymmetric values\n- \`@keyframes morph\` animating between different border-radius values\n- \`animation\` infinite alternate\n- A gradient background`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Blob</title><style>body{display:flex;align-items:center;justify-content:center;min-height:100vh;background:#0f0f23;}/* blob */</style></head><body><div class="blob"></div></body></html>`,validate:(doc)=>{const blob=doc.querySelector('.blob');if(!blob)return{pass:false,message:'Missing .blob'};const s=getComputedStyle(blob);if(!s.animation||s.animation==='none 0s ease 0s 1 normal none running')return{pass:false,message:'Add animation to .blob.'};const styleTag=doc.querySelector('style');if(!styleTag?.textContent.includes('@keyframes'))return{pass:false,message:'Add @keyframes morph.'};return{pass:true,message:'Morphing blob done!'};},hints:['.blob{width:200px;height:200px;background:linear-gradient(135deg,#7c3aed,#06b6d4);border-radius:60% 40% 30% 70% / 60% 30% 70% 40%;animation:morph 4s ease-in-out infinite alternate;}','@keyframes morph{to{border-radius:30% 70% 70% 30% / 30% 30% 70% 70%;}}']},
  {id:'css-50',category:'CSS',difficulty:'Advanced',title:'CSS Container Queries',description:`Use container queries for responsive components:\n- \`.card-container\` with \`container-type:inline-size\`\n- A \`.card\` inside defaulting to stacked layout\n- \`@container (min-width: 400px)\`: switch \`.card\` to row layout\n- Test by resizing the container`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Container Q</title><style>/* container query */</style></head><body>\n<div class="card-container" style="width:300px;border:2px solid #ccc;resize:horizontal;overflow:hidden">\n  <div class="card">\n    <div class="card-img" style="background:#7c3aed;height:80px"></div>\n    <div class="card-body"><h2>Title</h2><p>Description here.</p></div>\n  </div>\n</div></body></html>`,validate:(doc)=>{const styleTag=doc.querySelector('style');const css=styleTag?.textContent||'';if(!css.includes('container-type'))return{pass:false,message:'Set container-type on .card-container.'};if(!css.includes('@container'))return{pass:false,message:'Add @container query rule.'};return{pass:true,message:'Container queries done!'};},hints:['.card-container{container-type:inline-size;}','.card{display:flex;flex-direction:column;}','@container (min-width:400px){.card{flex-direction:row;}}']},
  /* ─── JS 31-50 ─── */
  {id:'js-31',category:'JS',difficulty:'Beginner',title:'String Methods',description:`Use string methods to transform text:\n- \`window.shout\` = \`"hello world"\` uppercased\n- \`window.trimmed\` = \`"  spaces  "\` trimmed\n- \`window.replaced\` = \`"foo bar foo"\` with "foo" replaced by "baz"\n- \`window.words\` = \`"one two three"\` split into array`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Strings</title></head><body>\n<script>\n// manipulate strings\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(v?.shout!=='HELLO WORLD')return{pass:false,message:'window.shout should be "HELLO WORLD".'};if(v?.trimmed!=='spaces')return{pass:false,message:'window.trimmed should be "spaces".'};if(v?.replaced!=='baz bar baz')return{pass:false,message:'window.replaced should be "baz bar baz".'};if(!Array.isArray(v?.words)||v.words.length!==3)return{pass:false,message:'window.words should be ["one","two","three"].'};return{pass:true,message:'String methods mastered!'};},hints:["window.shout='hello world'.toUpperCase();",'window.trimmed="  spaces  ".trim();',"window.replaced='foo bar foo'.replaceAll('foo','baz');",'window.words="one two three".split(" ");']},
  {id:'js-32',category:'JS',difficulty:'Beginner',title:'Number Methods',description:`Use number methods:\n- \`window.fixed\` = \`3.14159\` fixed to 2 decimal places (string)\n- \`window.parsed\` = parse \`"42.5px"\` to float\n- \`window.isNaN\` = check if \`"hello"\` converted to number is NaN (boolean)\n- \`window.max\` = Math.max of \`5, 9, 2, 7\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Numbers</title></head><body>\n<script>// number methods\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(v?.fixed!=='3.14')return{pass:false,message:'window.fixed should be "3.14".'};if(v?.parsed!==42.5)return{pass:false,message:'window.parsed should be 42.5.'};if(v?.isNaN!==true)return{pass:false,message:'window.isNaN should be true.'};if(v?.max!==9)return{pass:false,message:'window.max should be 9.'};return{pass:true,message:'Number methods done!'};},hints:["window.fixed=(3.14159).toFixed(2);",'window.parsed=parseFloat("42.5px");','window.isNaN=isNaN(Number("hello"));','window.max=Math.max(5,9,2,7);']},
  {id:'js-33',category:'JS',difficulty:'Beginner',title:'Date Object',description:`Use the Date object:\n- \`window.year\` = current year (number)\n- \`window.timestamp\` = \`Date.now()\`\n- \`window.formatted\` = format a specific date \`new Date(2024,0,15)\` as \`"2024-01-15"\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Date</title></head><body>\n<script>// date operations\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(typeof v?.year!=='number'||v.year<2024)return{pass:false,message:'window.year should be the current year.'};if(typeof v?.timestamp!=='number')return{pass:false,message:'window.timestamp should be a number from Date.now().'};if(v?.formatted!=='2024-01-15')return{pass:false,message:'window.formatted should be "2024-01-15".'};return{pass:true,message:'Date object done!'};},hints:['window.year=new Date().getFullYear();','window.timestamp=Date.now();','const d=new Date(2024,0,15);window.formatted=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;']},
  {id:'js-34',category:'JS',difficulty:'Intermediate',title:'Regular Expressions',description:`Use regex to:\n- \`window.hasEmail\` = test if \`"contact@example.com"\` is an email (boolean)\n- \`window.digits\` = extract all digits from \`"abc123def456"\` as array\n- \`window.clean\` = remove all non-alphanumeric from \`"Hello, World!"\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Regex</title></head><body>\n<script>// regex operations\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(v?.hasEmail!==true)return{pass:false,message:'window.hasEmail should be true.'};if(!Array.isArray(v?.digits)||v.digits.join('')!=='123456')return{pass:false,message:'window.digits should be ["123","456"] or similar.'};if(v?.clean!=='HelloWorld')return{pass:false,message:'window.clean should be "HelloWorld".'};return{pass:true,message:'Regular expressions done!'};},hints:['window.hasEmail=/^[^@]+@[^@]+\\.[^@]+$/.test("contact@example.com");','window.digits="abc123def456".match(/\\d+/g);','window.clean="Hello, World!".replace(/[^a-zA-Z0-9]/g,"");']},
  {id:'js-35',category:'JS',difficulty:'Intermediate',title:'Map & Set',description:`Use Map and Set:\n- \`window.map\` = Map with keys "a","b","c" → values 1,2,3\n- \`window.mapVal\` = value at key "b"\n- \`window.set\` = Set from \`[1,2,2,3,3,3]\`\n- \`window.setSize\` = size of the set (should be 3)`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Map Set</title></head><body>\n<script>// Map and Set\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(!(v?.map instanceof Map))return{pass:false,message:'window.map must be a Map instance.'};if(v?.mapVal!==2)return{pass:false,message:'window.mapVal should be 2.'};if(!(v?.set instanceof Set))return{pass:false,message:'window.set must be a Set instance.'};if(v?.setSize!==3)return{pass:false,message:'window.setSize should be 3.'};return{pass:true,message:'Map and Set done!'};},hints:['window.map=new Map([["a",1],["b",2],["c",3]]);','window.mapVal=window.map.get("b");','window.set=new Set([1,2,2,3,3,3]);','window.setSize=window.set.size;']},
  {id:'js-36',category:'JS',difficulty:'Intermediate',title:'Generator Function',description:`Create a generator:\n- \`function* count(start, end)\` that yields integers from start to end\n- \`window.gen = [...count(1, 5)]\` → \`[1,2,3,4,5]\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Generator</title></head><body>\n<script>\nfunction* count(start, end) {\n  // implement\n}\nwindow.gen = [...count(1, 5)];\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(!Array.isArray(v?.gen))return{pass:false,message:'window.gen must be an array.'};if(JSON.stringify(v.gen)!==JSON.stringify([1,2,3,4,5]))return{pass:false,message:`Expected [1,2,3,4,5], got [${v.gen}].`};const scripts=doc.querySelectorAll('script');let hasGen=false;scripts.forEach(s=>{if(s.textContent.includes('function*'))hasGen=true;});if(!hasGen)return{pass:false,message:'Use a generator function with function*.'};return{pass:true,message:'Generator done!'};},hints:['function* count(start,end){for(let i=start;i<=end;i++)yield i;}']},
  {id:'js-37',category:'JS',difficulty:'Intermediate',title:'Fetch & Render List',description:`Fetch data and render to DOM:\n- Fetch \`https://jsonplaceholder.typicode.com/users?_limit=3\`\n- Render user names as \`<li>\` inside \`#user-list\`\n- \`window.userCount\` = number of users rendered`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Fetch List</title></head><body>\n<ul id="user-list"></ul>\n<script>\nwindow.userCount = 0;\n// fetch and render\n</script></body></html>`,validate:async(doc)=>{await new Promise(r=>setTimeout(r,2000));const items=doc.querySelectorAll('#user-list li');if(items.length<3)return{pass:false,message:`Need at least 3 list items, found ${items.length}.`};const v=doc.defaultView;if(v?.userCount<3)return{pass:false,message:'window.userCount should be at least 3.'};return{pass:true,message:'Fetch and render done!'};},hints:['fetch("https://jsonplaceholder.typicode.com/users?_limit=3").then(r=>r.json()).then(users=>{const ul=document.querySelector("#user-list");users.forEach(u=>{const li=document.createElement("li");li.textContent=u.name;ul.appendChild(li);});window.userCount=users.length;});']},
  {id:'js-38',category:'JS',difficulty:'Advanced',title:'Curry Function',description:`Implement \`curry(fn)\`:\n- Converts a multi-arg function into a curried form\n- \`const add = curry((a,b,c) => a+b+c)\`\n- \`window.result = add(1)(2)(3)\` → \`6\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Curry</title></head><body>\n<script>\nfunction curry(fn) {\n  // implement\n}\nconst add = curry((a, b, c) => a + b + c);\nwindow.result = add(1)(2)(3);\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(!v?.curry)return{pass:false,message:'Define curry function.'};if(v?.result!==6)return{pass:false,message:`Expected 6, got ${v?.result}.`};return{pass:true,message:'Curry implemented!'};},hints:['function curry(fn){return function curried(...args){if(args.length>=fn.length)return fn(...args);return(...more)=>curried(...args,...more);};}']},
  {id:'js-39',category:'JS',difficulty:'Advanced',title:'Pipe & Compose',description:`Implement \`pipe\` and \`compose\`:\n- \`pipe(f1, f2, f3)(x)\` = \`f3(f2(f1(x)))\` (left to right)\n- \`compose(f1, f2, f3)(x)\` = \`f1(f2(f3(x)))\` (right to left)\n- \`window.piped = pipe(x=>x+1, x=>x*2, x=>x-3)(5)\` → \`9\`\n- \`window.composed = compose(x=>x-3, x=>x*2, x=>x+1)(5)\` → \`9\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Pipe</title></head><body>\n<script>\nfunction pipe(...fns) {\n  // implement\n}\nfunction compose(...fns) {\n  // implement\n}\nwindow.piped = pipe(x=>x+1, x=>x*2, x=>x-3)(5);\nwindow.composed = compose(x=>x-3, x=>x*2, x=>x+1)(5);\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(v?.piped!==9)return{pass:false,message:`pipe result should be 9, got ${v?.piped}.`};if(v?.composed!==9)return{pass:false,message:`compose result should be 9, got ${v?.composed}.`};return{pass:true,message:'Pipe and compose done!'};},hints:['function pipe(...fns){return x=>fns.reduce((v,f)=>f(v),x);}','function compose(...fns){return x=>fns.reduceRight((v,f)=>f(v),x);}']},
  {id:'js-40',category:'JS',difficulty:'Advanced',title:'WeakMap Cache',description:`Use WeakMap as a private cache:\n- A \`createCounter()\` factory returns an object with \`increment()\` and \`value()\`\n- State stored in a WeakMap (not on the object itself)\n- \`window.c = createCounter(); c.increment(); c.increment();\`\n- \`window.count = c.value()\` → \`2\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>WeakMap</title></head><body>\n<script>\nconst cache = new WeakMap();\nfunction createCounter() {\n  // implement using WeakMap\n}\nwindow.c = createCounter();\nwindow.c.increment();\nwindow.c.increment();\nwindow.count = window.c.value();\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(!v?.c)return{pass:false,message:'window.c not set.'};if(typeof v.c.increment!=='function')return{pass:false,message:'counter needs increment() method.'};if(typeof v.c.value!=='function')return{pass:false,message:'counter needs value() method.'};if(v?.count!==2)return{pass:false,message:`window.count should be 2, got ${v?.count}.`};const scripts=doc.querySelectorAll('script');let hasWeak=false;scripts.forEach(s=>{if(s.textContent.includes('WeakMap'))hasWeak=true;});if(!hasWeak)return{pass:false,message:'Use WeakMap for private state.'};return{pass:true,message:'WeakMap cache done!'};},hints:['function createCounter(){const obj={};cache.set(obj,{count:0});return{increment(){cache.get(obj).count++;},value(){return cache.get(obj).count;}};}']},
  {id:'js-41',category:'JS',difficulty:'Intermediate',title:'DOM Virtual List',description:`Implement a simple virtual list:\n- 1000 items total, only render visible ones\n- \`.virtual-list\` container: \`height:300px\`, \`overflow-y:scroll\`\n- A spacer div to maintain scroll height\n- Render items visible in viewport on scroll\n- \`window.rendered\` = count of currently rendered items`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Virtual List</title>\n<style>.virtual-list{height:300px;overflow-y:scroll;position:relative;border:1px solid #ccc;}.item{height:40px;display:flex;align-items:center;padding:0 16px;border-bottom:1px solid #eee;}</style></head><body>\n<div class="virtual-list" id="vlist"></div>\n<script>\nwindow.rendered = 0;\n// implement virtual list\n</script></body></html>`,validate:(doc)=>{const vlist=doc.querySelector('#vlist');if(!vlist)return{pass:false,message:'Missing #vlist.'};const v=doc.defaultView;if(typeof v?.rendered==='undefined')return{pass:false,message:'window.rendered not set.'};const items=doc.querySelectorAll('.item');if(items.length>50)return{pass:false,message:`Too many items rendered at once (${items.length}). Virtual list should only render visible items.`};if(items.length<1)return{pass:false,message:'No items rendered. Implement the virtual list rendering.'};return{pass:true,message:'Virtual list done!'};},hints:['const ITEM_H=40,TOTAL=1000;','const spacer=document.createElement("div");spacer.style.height=(TOTAL*ITEM_H)+"px";vlist.appendChild(spacer);','function render(){const start=Math.floor(vlist.scrollTop/ITEM_H);const end=Math.min(TOTAL,start+Math.ceil(vlist.clientHeight/ITEM_H)+1);/* render start..end */}']},
  {id:'js-42',category:'JS',difficulty:'Intermediate',title:'Clipboard API',description:`Use the Clipboard API:\n- A \`#copy-btn\` that copies text from \`#copy-source\` to clipboard\n- A \`#paste-area\` textarea and \`#paste-btn\` that pastes clipboard content\n- Show a \`#status\` message on success`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Clipboard</title></head><body>\n<p id="copy-source">Copy this text!</p>\n<button id="copy-btn">Copy</button>\n<textarea id="paste-area" placeholder="Paste here"></textarea>\n<button id="paste-btn">Paste</button>\n<p id="status"></p>\n<script>// implement clipboard</script></body></html>`,validate:(doc)=>{const copyBtn=doc.querySelector('#copy-btn');const pasteBtn=doc.querySelector('#paste-btn');const status=doc.querySelector('#status');if(!copyBtn)return{pass:false,message:'Missing #copy-btn.'};if(!pasteBtn)return{pass:false,message:'Missing #paste-btn.'};if(!status)return{pass:false,message:'Missing #status.'};const scripts=doc.querySelectorAll('script');let hasClipboard=false;scripts.forEach(s=>{if(s.textContent.includes('clipboard'))hasClipboard=true;});if(!hasClipboard)return{pass:false,message:'Use navigator.clipboard API.'};return{pass:true,message:'Clipboard API done!'};},hints:['document.querySelector("#copy-btn").addEventListener("click",async()=>{await navigator.clipboard.writeText(document.querySelector("#copy-source").textContent);document.querySelector("#status").textContent="Copied!";});','document.querySelector("#paste-btn").addEventListener("click",async()=>{const text=await navigator.clipboard.readText();document.querySelector("#paste-area").value=text;});']},
  {id:'js-43',category:'JS',difficulty:'Advanced',title:'IndexedDB Basic',description:`Use IndexedDB to persist data:\n- Open \`"mydb"\` database, version 1\n- Create \`"notes"\` object store\n- Add note \`{id:1, text:"Hello DB"}\`\n- Read it back and store in \`window.note\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>IndexedDB</title></head><body>\n<script>\n// IndexedDB operations\n</script></body></html>`,validate:async(doc)=>{await new Promise(r=>setTimeout(r,500));const v=doc.defaultView;if(!v?.note)return{pass:false,message:'window.note not set. IndexedDB read may not have completed.'};if(v.note?.text!=='Hello DB')return{pass:false,message:'note.text should be "Hello DB".'};return{pass:true,message:'IndexedDB done!'};},hints:['const req=indexedDB.open("mydb",1);','req.onupgradeneeded=e=>{e.target.result.createObjectStore("notes",{keyPath:"id"});};','req.onsuccess=e=>{const db=e.target.result;const tx=db.transaction("notes","readwrite");tx.objectStore("notes").add({id:1,text:"Hello DB"});tx.oncomplete=()=>{const tx2=db.transaction("notes","readonly");tx2.objectStore("notes").get(1).onsuccess=e=>{window.note=e.target.result;};};};']},
  {id:'js-44',category:'JS',difficulty:'Advanced',title:'Service Worker Registration',description:`Register a service worker:\n- Create an inline SW via Blob URL\n- SW responds to fetch with \`"SW intercepted"\`\n- Register it and store \`window.swRegistered = true\` on success`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>SW</title></head><body>\n<script>\nwindow.swRegistered = false;\n// register service worker\n</script></body></html>`,validate:async(doc)=>{await new Promise(r=>setTimeout(r,1000));const v=doc.defaultView;if(!v?.swRegistered)return{pass:false,message:'window.swRegistered should be true after registration.'};const scripts=doc.querySelectorAll('script');let hasSW=false;scripts.forEach(s=>{if(s.textContent.includes('serviceWorker'))hasSW=true;});if(!hasSW)return{pass:false,message:'Use navigator.serviceWorker.register.'};return{pass:true,message:'Service Worker registered!'};},hints:['const code=`self.addEventListener("fetch",e=>e.respondWith(new Response("SW intercepted")));`;','const blob=new Blob([code],{type:"text/javascript"});','navigator.serviceWorker.register(URL.createObjectURL(blob)).then(()=>{window.swRegistered=true;});']},
  {id:'js-45',category:'JS',difficulty:'Intermediate',title:'Canvas Drawing',description:`Draw on an HTML canvas:\n- A \`#canvas\` element, at least \`400×300\`\n- Draw a filled colored rectangle\n- Draw a circle using \`arc\`\n- Draw a text label\n- \`window.drawn = true\` after drawing`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Canvas</title></head><body>\n<canvas id="canvas" width="400" height="300" style="border:1px solid #ccc"></canvas>\n<script>\nwindow.drawn = false;\n// draw on canvas\n</script></body></html>`,validate:(doc)=>{const canvas=doc.querySelector('#canvas');if(!canvas)return{pass:false,message:'Missing #canvas.'};const scripts=doc.querySelectorAll('script');let hasArc=false,hasRect=false,hasText=false;scripts.forEach(s=>{if(s.textContent.includes('arc'))hasArc=true;if(s.textContent.includes('fillRect')||s.textContent.includes('strokeRect'))hasRect=true;if(s.textContent.includes('fillText')||s.textContent.includes('strokeText'))hasText=true;});if(!hasArc)return{pass:false,message:'Draw a circle using arc().'};if(!hasRect)return{pass:false,message:'Draw a rectangle using fillRect.'};if(!hasText)return{pass:false,message:'Draw text using fillText.'};const v=doc.defaultView;if(!v?.drawn)return{pass:false,message:'Set window.drawn = true after drawing.'};return{pass:true,message:'Canvas drawing done!'};},hints:['const ctx=document.querySelector("#canvas").getContext("2d");','ctx.fillStyle="#7c3aed";ctx.fillRect(20,20,120,80);','ctx.beginPath();ctx.arc(240,100,50,0,Math.PI*2);ctx.fillStyle="#06b6d4";ctx.fill();','ctx.fillStyle="#fff";ctx.font="20px sans-serif";ctx.fillText("Hello Canvas",160,200);','window.drawn=true;']},
  {id:'js-46',category:'JS',difficulty:'Advanced',title:'WebSocket Mock',description:`Simulate WebSocket messaging:\n- Create a class \`MockWebSocket\` with \`send(msg)\` and \`onmessage\` handler\n- \`send\` echoes back the message after 50ms by calling \`onmessage({data: msg})\`\n- Create an instance, set \`onmessage\`, send \`"ping"\`\n- \`window.response\` should be the echoed message`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>WebSocket</title></head><body>\n<script>\nclass MockWebSocket {\n  // implement\n}\n// test it\n</script></body></html>`,validate:async(doc)=>{await new Promise(r=>setTimeout(r,300));const v=doc.defaultView;if(!v?.MockWebSocket)return{pass:false,message:'Define MockWebSocket class.'};if(!v?.response)return{pass:false,message:'window.response not set.'};if(v.response!=='ping')return{pass:false,message:`Expected "ping", got "${v.response}".`};return{pass:true,message:'MockWebSocket done!'};},hints:['class MockWebSocket{send(msg){setTimeout(()=>{if(this.onmessage)this.onmessage({data:msg});},50);}onmessage=null;}','const ws=new MockWebSocket();ws.onmessage=e=>{window.response=e.data;};ws.send("ping");']},
  {id:'js-47',category:'JS',difficulty:'Advanced',title:'State Machine',description:`Implement a simple state machine:\n- States: \`idle → loading → success | error\`\n- \`transition(state, event)\` returns the next state\n- \`window.s1 = transition("idle","FETCH")\` → \`"loading"\`\n- \`window.s2 = transition("loading","SUCCESS")\` → \`"success"\`\n- \`window.s3 = transition("loading","ERROR")\` → \`"error"\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>State Machine</title></head><body>\n<script>\nfunction transition(state, event) {\n  // implement\n}\nwindow.s1 = transition("idle","FETCH");\nwindow.s2 = transition("loading","SUCCESS");\nwindow.s3 = transition("loading","ERROR");\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(v?.s1!=='loading')return{pass:false,message:`transition("idle","FETCH") should return "loading", got "${v?.s1}".`};if(v?.s2!=='success')return{pass:false,message:`transition("loading","SUCCESS") should return "success", got "${v?.s2}".`};if(v?.s3!=='error')return{pass:false,message:`transition("loading","ERROR") should return "error", got "${v?.s3}".`};return{pass:true,message:'State machine done!'};},hints:['const machine={idle:{FETCH:"loading"},loading:{SUCCESS:"success",ERROR:"error"},success:{},error:{}};','function transition(state,event){return machine[state]?.[event]??state;}']},
  {id:'js-48',category:'JS',difficulty:'Advanced',title:'Observable Pattern',description:`Implement a simple Observable:\n- \`Observable\` class with \`subscribe(observer)\` and \`next(value)\`\n- Observer has \`next\`, \`error\`, \`complete\` methods\n- \`window.log = []\`, subscribe and push emitted values\n- Emit 1, 2, 3 then call complete`,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Observable</title></head><body>\n<script>\nwindow.log = [];\nclass Observable {\n  // implement\n}\n// test\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(!v?.Observable)return{pass:false,message:'Define Observable class.'};if(!Array.isArray(v?.log))return{pass:false,message:'window.log must be an array.'};if(v.log.length<3)return{pass:false,message:'Emit at least 3 values.'};if(JSON.stringify(v.log.slice(0,3))!==JSON.stringify([1,2,3]))return{pass:false,message:`Expected [1,2,3], got [${v.log.slice(0,3)}].`};return{pass:true,message:'Observable done!'};},hints:['class Observable{constructor(){this._observers=[];}subscribe(obs){this._observers.push(obs);}next(v){this._observers.forEach(o=>o.next?.(v));}complete(){this._observers.forEach(o=>o.complete?.());}}','const obs=new Observable();obs.subscribe({next:v=>window.log.push(v),complete:()=>{}});obs.next(1);obs.next(2);obs.next(3);obs.complete();']},
  {id:'js-49',category:'JS',difficulty:'Advanced',title:'Linked List',description:`Implement a singly linked list:\n- \`LinkedList\` class with \`push(val)\`, \`pop()\`, \`toArray()\`\n- \`window.list = new LinkedList()\`\n- Push 1, 2, 3; pop; \`window.arr = list.toArray()\` → \`[1,2]\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Linked List</title></head><body>\n<script>\nclass LinkedList {\n  // implement\n}\nwindow.list = new LinkedList();\nwindow.list.push(1);window.list.push(2);window.list.push(3);\nwindow.list.pop();\nwindow.arr = window.list.toArray();\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(!v?.LinkedList)return{pass:false,message:'Define LinkedList class.'};if(!Array.isArray(v?.arr))return{pass:false,message:'window.arr must be an array.'};if(JSON.stringify(v.arr)!==JSON.stringify([1,2]))return{pass:false,message:`Expected [1,2], got [${v.arr}].`};return{pass:true,message:'Linked list done!'};},hints:['class Node{constructor(v){this.v=v;this.next=null;}}','class LinkedList{constructor(){this.head=null;}push(v){const n=new Node(v);if(!this.head){this.head=n;return;}let c=this.head;while(c.next)c=c.next;c.next=n;}pop(){if(!this.head)return;if(!this.head.next){this.head=null;return;}let c=this.head;while(c.next.next)c=c.next;c.next=null;}toArray(){const a=[];let c=this.head;while(c){a.push(c.v);c=c.next;}return a;}}']},
  {id:'js-50',category:'JS',difficulty:'Advanced',title:'Binary Search',description:`Implement binary search:\n- \`binarySearch(arr, target)\` returns index or -1\n- Array must be sorted\n- \`window.idx1 = binarySearch([1,3,5,7,9,11],7)\` → \`3\`\n- \`window.idx2 = binarySearch([2,4,6,8],5)\` → \`-1\``,starterCode:`<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"/><title>Binary Search</title></head><body>\n<script>\nfunction binarySearch(arr, target) {\n  // implement\n}\nwindow.idx1 = binarySearch([1,3,5,7,9,11], 7);\nwindow.idx2 = binarySearch([2,4,6,8], 5);\n</script></body></html>`,validate:(doc)=>{const v=doc.defaultView;if(!v?.binarySearch)return{pass:false,message:'Define binarySearch function.'};if(v?.idx1!==3)return{pass:false,message:`idx1 should be 3, got ${v?.idx1}.`};if(v?.idx2!==-1)return{pass:false,message:`idx2 should be -1, got ${v?.idx2}.`};return{pass:true,message:'Binary search done!'};},hints:['function binarySearch(arr,target){let lo=0,hi=arr.length-1;while(lo<=hi){const mid=Math.floor((lo+hi)/2);if(arr[mid]===target)return mid;if(arr[mid]<target)lo=mid+1;else hi=mid-1;}return -1;}']},
];
export const CATEGORIES = ['HTML', 'CSS', 'JS'];

export const getChallengesByCategory = (category) =>
  challenges.filter((c) => c.category === category);

export const getChallengeById = (id) =>
  challenges.find((c) => c.id === id);

export const getDifficultyOrder = { Beginner: 1, Intermediate: 2, Advanced: 3 };
