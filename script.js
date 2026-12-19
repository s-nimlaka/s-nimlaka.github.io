/* Sandil Nimlaka: portfolio
   Plain JavaScript. GSAP, ScrollTrigger and Lenis load from the CDN tags in index.html.
   The film is three video clips scrubbed by scroll (image sequences on phones).

   1. Settings        5. Draft view          9. Scene players
   2. Projects        6. Project browser     10. Scroll, type and motion
   3. Helpers                                11. Start
   4. Kinetic text
*/

(() => {
  'use strict';

  // The site is in English. Kinetic text keeps spaces and whole words together.
  const EN = true;

  /* 1. Settings: everything you are likely to change. */

  const SITE = {
    // Scene clips. Desktop plays the video; phones scrub an image sequence,
    // because iOS seeks video slowly. Build both with tools/encode-scenes.mjs.
    scenes: {
      orbit: { video: 'assets/video/scene-1-orbit.mp4', sequence: { path: 'assets/sequence/orbit/', frames: 120 } },
      builder: { video: 'assets/video/scene-2-builder.mp4', sequence: { path: 'assets/sequence/builder/', frames: 120 } },
      gallery: { video: 'assets/video/scene-3-gallery.mp4', sequence: { path: 'assets/sequence/gallery/', frames: 120 } },
    },
  };

  /* 2. Projects. Each one is a "project sheet" rendered by tools/build-sheets.mjs
        into assets/works/<slug>/ (pc-1.webp…, sp-1.webp…, and two thumbnails).
        `pc` and `sp` are how many image slices that script printed. */

  const SITES = {
    hostel: {
      name: 'Hostel Management System',
      summary: 'A platform for hostel students, wardens and administrators, built by a team of four as five services. I built the rooms and allocation service (its API, database, rules, audit log and screens), the Kafka events that keep it in step with the identity service, and the CI and Docker setup that builds, tests and packages the system.',
      facts: [
        ['Course', 'Case Study Project (SE3022), Year 3'],
        ['My part', 'Rooms and allocation, CI and Docker'],
        ['Stack', 'C#, ASP.NET Core, React, MySQL, Kafka, Azure'],
        ['Tests', '41 unit tests: 19 for my service, 22 for the identity service'],
      ],
      repo: 'https://github.com/it24101502/Hostel-Management-System',
    },
    trap: {
      name: 'Trap Setter AI for a 3D game',
      summary: 'A first-person Unity game set in an eight-room bunker, made by a team of four for two modules at once. I built the bunker level, and the Trap Setter: an agent that remembers the routes the player keeps using and scores possible sites to decide where a trap will do the most good.',
      facts: [
        ['Courses', 'Graphics and Visualization (SE3032), Intelligent Systems (SE3062)'],
        ['My part', 'The bunker level and the Trap Setter agent'],
        ['Approach', 'Utility AI with a fading memory of routes'],
        ['Checks', '20 of 20 core checks pass'],
      ],
      repo: 'https://github.com/it24101502/SE3032-SE3062-IS-GV-project',
    },
    capricorn: {
      name: 'Capricorn Adventures',
      summary: 'A booking platform for a hotel and adventure-tour business, built by a team. I built places nearby (from the Google Places API, cached for 24 hours), adventures ranked by distance, car rental with a partner search in the guest\'s currency and a fallback when the partner is down, and the guest checkout, each with its React screens.',
      facts: [
        ['Year', '2026'],
        ['My part', 'Places nearby, recommendations, car rental, checkout'],
        ['Stack', 'Java, Spring Boot, React, PostgreSQL'],
        ['Tests', '34 unit tests with JUnit and Mockito'],
      ],
      repos: [
        ['Backend code on GitHub', 'https://github.com/ChandiraVihan/Capricorn_Adventures-backend'],
        ['Frontend code on GitHub', 'https://github.com/ChandiraVihan/Capricorn_Adventures-frontend'],
      ],
    },
    sum: {
      name: 'Parallel sum with MPI collectives',
      summary: 'One problem solved six ways: adding up the numbers 1 to 1,000,000 across 2 to 8 MPI processes. Each version swaps in a different collective (broadcast, scatter, gather, reduce, all-reduce, scan) and checks its total against 500,000,500,000.',
      facts: [
        ['Course', 'Parallel Computing (SE3082)'],
        ['Language', 'C with MPI'],
        ['Ran on', '2 and 8 processes'],
        ['Checks', 'Every total against the expected answer'],
      ],
      repo: 'https://github.com/s-nimlaka/SE3082-2026-sem02-Lab07',
    },
    pi: {
      name: 'Monte Carlo π and benchmarking',
      summary: 'Point-to-point MPI in C++: a parallel sum, π estimated by random sampling, a deliberate deadlock to see how one happens, and buffered sends that avoid it. A Bash script times each program five times and keeps the best run, and Python plots the results.',
      facts: [
        ['Course', 'Parallel Computing (SE3082)'],
        ['Language', 'C++ with MPI'],
        ['Measured', '1 to 16 processes, best of 5 runs'],
        ['Charts', 'Python and matplotlib'],
      ],
      repo: 'https://github.com/s-nimlaka/SE3082-2026-sem02-Lab08',
    },
    cuda: {
      name: 'GPU kernels with CUDA',
      summary: 'A first look at GPU programming in a Google Colab notebook: a hello-world kernel, adding vectors with blocks and with threads, multiplying two vectors of 10 million numbers, and multiplying a 10,000 × 10,000 matrix element by element.',
      facts: [
        ['Course', 'Parallel Computing (SE3082)'],
        ['Language', 'CUDA C++'],
        ['Ran on', 'An NVIDIA GPU on Google Colab'],
        ['Largest job', '100 million matrix cells'],
      ],
      repo: 'https://github.com/s-nimlaka/SE3082-2026-sem02-Lab09',
    },
  };

  // `home` is where a thumbnail rests, as a share of the free space across and down.
  const THUMBS = [
    {
      site: 'hostel', slug: 'hostel', kind: 'pc', pc: 1, sp: 2,
      label: 'Hostel Management System', page: 'Team project · C#, React and Kafka', path: 'github.com/it24101502/Hostel-Management-System',
      home: { wide: [0.02, 0.03], narrow: [0, 0] }, tilt: -2,
    },
    {
      site: 'trap', slug: 'trap-ai', kind: 'pc', pc: 1, sp: 2,
      label: 'Trap Setter AI in Unity', page: 'Team project · Unity and C#', path: 'github.com/it24101502/SE3032-SE3062-IS-GV-project',
      home: { wide: [0.48, 0], narrow: [1, 0.12] }, tilt: 1.5,
    },
    {
      site: 'capricorn', slug: 'capricorn', kind: 'sp', pc: 1, sp: 1,
      label: 'Capricorn Adventures', page: 'Team project · Spring Boot and React', path: 'github.com/ChandiraVihan/Capricorn_Adventures-backend',
      home: { wide: [0.99, 0.04], narrow: [0.06, 0.33] }, tilt: 2.5,
    },
    {
      site: 'sum', slug: 'mpi-sum', kind: 'pc', pc: 1, sp: 1,
      label: 'Parallel sum with MPI', page: 'Lab 07 · C and MPI', path: 'github.com/s-nimlaka/SE3082-2026-sem02-Lab07',
      home: { wide: [0, 0.96], narrow: [1, 0.45] }, tilt: 1.5,
    },
    {
      site: 'cuda', slug: 'cuda', kind: 'sp', pc: 1, sp: 1,
      label: 'GPU kernels with CUDA', page: 'Lab 09 · CUDA on Colab', path: 'github.com/s-nimlaka/SE3082-2026-sem02-Lab09',
      home: { wide: [0.3, 0.88], narrow: [0.42, 0.55] }, tilt: -2.5,
    },
    {
      site: 'pi', slug: 'mpi-pi', kind: 'pc', pc: 1, sp: 1,
      label: 'Monte Carlo π and benchmarking', page: 'Lab 08 · C++, MPI and Python', path: 'github.com/s-nimlaka/SE3082-2026-sem02-Lab08',
      home: { wide: [0.56, 0.99], narrow: [0, 0.86] }, tilt: -1.5,
    },
    {
      slot: true, kind: 'pc', href: 'https://github.com/s-nimlaka',
      label: 'Open my GitHub', title: 'All my code, with notes on how to run it.',
      home: { wide: [0.99, 0.97], narrow: [1, 1] }, tilt: 1.5,
    },
  ];

  /* 3. Helpers */

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = matchMedia('(max-width: 720px)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lowPower = narrow.matches || matchMedia('(pointer: coarse)').matches;

  // Data saver or a very slow connection gets Still mode. Add ?motion to the address
  // to see the full film anyway (for testing and demos); reduced motion is still respected.
  const forceMotion = /[?&]motion\b/.test(location.search);
  const lightData = !forceMotion && (Boolean(navigator.connection?.saveData)
    || /2g/.test(navigator.connection?.effectiveType ?? ''));

  let lenis = null;

  function goTo(hash) {
    const target = hash === '#top' ? 0 : $(hash);
    if (target === null) return;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.8, easing: (t) => 1 - (1 - t) ** 4 });
    } else if (target === 0) {
      window.scrollTo({ top: 0 });
    } else {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }

  /* 4. Kinetic text
     Splits text into characters for animation. A hidden copy stays for screen
     readers. With `mask`, each character sits in a cell it can rise out of. */

  function splitChars(node, { mask = false } = {}) {
    const spoken = el('span', 'vh', node.textContent.trim());
    const shown = el('span', 'split');
    shown.setAttribute('aria-hidden', 'true');
    shown.append(...node.childNodes);

    const chars = [];
    const walk = (parent) => {
      [...parent.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const letters = document.createDocumentFragment();
          // English keeps its spaces, and each word stays on one line.
          let word = null;
          for (const letter of child.textContent) {
            if (/\s/.test(letter)) {
              if (EN) letters.append(' ');
              word = null;
              continue;
            }
            const ch = el('span', 'ch', letter);
            chars.push(ch);
            let piece = ch;
            if (mask) {
              piece = el('span', 'cm');
              piece.append(ch);
            }
            if (EN) {
              if (!word) {
                word = el('span', 'word');
                letters.append(word);
              }
              word.append(piece);
            } else {
              letters.append(piece);
            }
          }
          child.replaceWith(letters);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    walk(shown);

    node.append(spoken, shown);
    return chars;
  }

  // Phones raise whole phrases. Splitting every heading into characters costs far
  // more to set up and to animate, and at this size the rise reads the same.
  function splitPhrases(node) {
    return $$('.ph', node).map((phrase) => {
      const cell = el('span', 'cm');
      phrase.replaceWith(cell);
      cell.append(phrase);
      return phrase;
    });
  }

  /* CV: the buttons stay hidden until assets/cv/sandil-nimlaka-cv.pdf exists, so
     uploading the PDF to the repository is all it takes to switch them on. */

  function initCv() {
    const parts = $$('[data-cv]');
    if (!parts.length) return;
    fetch('assets/cv/sandil-nimlaka-cv.pdf', { method: 'HEAD', cache: 'no-store' })
      .then((response) => {
        if (response.ok) parts.forEach((node) => { node.hidden = false; });
      })
      .catch(() => {});
  }

  /* 5. Draft view: open the page with ?draft to see, highlighted, everything that
        still needs Sandil's details. tools/check-todos.mjs lists the same items. */

  function initDraft() {
    if (!root.classList.contains('draft')) return;
    const todos = $$('[data-todo]');
    const panel = el('aside', 'draft-panel');
    panel.setAttribute('aria-label', 'Draft notes');
    panel.append(el('strong', '', `${todos.length} items need Sandil's details`));
    const list = el('ol');
    todos.forEach((node) => {
      const item = el('li');
      const link = el('button', '', node.dataset.todo);
      link.type = 'button';
      link.addEventListener('click', () => node.scrollIntoView({ block: 'center' }));
      item.append(link);
      list.append(item);
    });
    panel.append(list);
    document.body.append(panel);
  }

  /* 6. Project browser: thumbnails you can throw around, and a card that opens
        inside the same window as a new tab. */

  function initWorks() {
    const HOME_ADDRESS = 'github.com/s-nimlaka';
    const HOME_STATUS = finePointer
      ? 'Drag to move, click to open'
      : 'Tap to open, swipe sideways to move';
    const DRAG_START = 6;
    const WALL_BOUNCE = 0.55;

    const browser = $('#browser');
    const stage = $('#stage');
    const layer = $('#thumbs');
    const tabs = $('#tabs');
    const homeTab = $('#tab-home');
    const back = $('#back');
    const address = $('#address');
    const status = $('#status');
    status.textContent = HOME_STATUS;
    address.textContent = HOME_ADDRESS;
    const coords = $('#coords');
    const guideX = $('#guide-x');
    const guideY = $('#guide-y');

    let bounds = { w: 0, h: 0 };
    let top = 1;
    let running = false;
    let lastStep = 0;
    let open = null;

    const items = THUMBS.map((data, index) => {
      const node = el('button', `thumb thumb--${data.kind}${data.slot ? ' thumb--slot' : ''}`);
      node.type = 'button';
      node.style.setProperty('--i', index);
      node.dataset.cursor = data.slot ? 'Open' : 'Drag';
      // The spoken name starts with the words on screen, so voice control can find it.
      node.setAttribute('aria-label', data.slot
        ? `${data.title} ${data.label} (opens in a new tab)`
        : `Open ${data.label}`);

      const shot = el('span', 'thumb__shot');
      if (data.slot) {
        shot.textContent = data.title;
      } else {
        const img = el('img');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.src = `assets/works/${data.slug}/${data.kind}-thumb.webp`;
        img.alt = '';
        img.draggable = false;
        shot.append(img);
      }
      node.append(shot, el('span', 'thumb__label', data.label));
      layer.append(node);

      return { data, node, x: 0, y: 0, vx: 0, vy: 0, rot: data.tilt, moved: false, drag: null };
    });

    function place(item) {
      const size = item.drag ? 1.04 : 1;
      item.node.style.transform =
        `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0) rotate(${item.rot.toFixed(2)}deg) scale(${size})`;
    }

    function limits(item) {
      return {
        maxX: Math.max(bounds.w - item.node.offsetWidth, 0),
        maxY: Math.max(bounds.h - item.node.offsetHeight, 0),
      };
    }

    function home(item) {
      const [fx, fy] = item.data.home[narrow.matches ? 'narrow' : 'wide'];
      const { maxX, maxY } = limits(item);
      return { x: fx * maxX, y: fy * maxY };
    }

    function layout({ all = false } = {}) {
      bounds = { w: layer.clientWidth, h: layer.clientHeight };
      items.forEach((item) => {
        if (all || !item.moved) {
          Object.assign(item, home(item));
          item.rot = item.data.tilt;
          item.vx = 0;
          item.vy = 0;
        } else {
          const { maxX, maxY } = limits(item);
          item.x = clamp(item.x, 0, maxX);
          item.y = clamp(item.y, 0, maxY);
        }
        place(item);
      });
    }

    function settle(update) {
      if (reduced) {
        update();
        return;
      }
      layer.classList.add('is-settling');
      // Let the class land first, so the change below is the one that animates.
      requestAnimationFrame(() => {
        update();
        window.setTimeout(() => layer.classList.remove('is-settling'), 1300);
      });
    }

    /* Physics, only while something is moving */

    function step(now) {
      const dt = Math.min((now - lastStep) / 1000, 0.05);
      lastStep = now;
      const friction = Math.exp(-3.4 * dt);
      let moving = false;

      items.forEach((item) => {
        if (item.drag) return;
        if (Math.hypot(item.vx, item.vy) < 6) {
          item.vx = 0;
          item.vy = 0;
          return;
        }
        moving = true;
        item.x += item.vx * dt;
        item.y += item.vy * dt;
        item.vx *= friction;
        item.vy *= friction;

        const { maxX, maxY } = limits(item);
        if (item.x < 0) { item.x = 0; item.vx = Math.abs(item.vx) * WALL_BOUNCE; }
        if (item.x > maxX) { item.x = maxX; item.vx = -Math.abs(item.vx) * WALL_BOUNCE; }
        if (item.y < 0) { item.y = 0; item.vy = Math.abs(item.vy) * WALL_BOUNCE; }
        if (item.y > maxY) { item.y = maxY; item.vy = -Math.abs(item.vy) * WALL_BOUNCE; }

        item.rot += item.vx * dt * 0.012;
        place(item);
      });

      if (moving) {
        requestAnimationFrame(step);
      } else {
        running = false;
      }
    }

    function wake() {
      if (running || reduced) return;
      running = true;
      lastStep = performance.now();
      requestAnimationFrame(step);
    }

    function showGuides(item) {
      const cx = Math.round(item.x + item.node.offsetWidth / 2);
      const cy = Math.round(item.y + item.node.offsetHeight / 2);
      guideX.style.transform = `translateX(${cx + layer.offsetLeft}px)`;
      guideY.style.transform = `translateY(${cy + layer.offsetTop}px)`;
      coords.textContent = `X ${cx}  Y ${cy}`;
    }

    function activate(item) {
      if (item.data.slot) {
        window.open(item.data.href, '_blank', 'noopener');
        return;
      }
      openCard(item);
    }

    /* Dragging */

    items.forEach((item) => {
      const { node } = item;

      node.addEventListener('pointerdown', (event) => {
        if (event.button !== 0 || open) return;
        node.setPointerCapture(event.pointerId);
        item.drag = {
          id: event.pointerId,
          grabX: event.clientX - item.x,
          grabY: event.clientY - item.y,
          startX: event.clientX,
          startY: event.clientY,
          lastX: event.clientX,
          lastY: event.clientY,
          lastT: event.timeStamp,
          travelled: false,
        };
        item.vx = 0;
        item.vy = 0;
        top += 1;
        node.style.zIndex = top;
        node.classList.add('is-held');
        place(item);
      });

      node.addEventListener('pointermove', (event) => {
        const { drag } = item;
        if (!drag || drag.id !== event.pointerId) return;

        if (!drag.travelled) {
          const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
          if (distance < DRAG_START) return;
          drag.travelled = true;
          item.moved = true;
          stage.classList.add('is-dragging');
        }

        const { maxX, maxY } = limits(item);
        item.x = clamp(event.clientX - drag.grabX, 0, maxX);
        item.y = clamp(event.clientY - drag.grabY, 0, maxY);

        const elapsed = Math.max((event.timeStamp - drag.lastT) / 1000, 0.004);
        const blend = 0.35;
        item.vx = item.vx * (1 - blend) + ((event.clientX - drag.lastX) / elapsed) * blend;
        item.vy = item.vy * (1 - blend) + ((event.clientY - drag.lastY) / elapsed) * blend;
        drag.lastX = event.clientX;
        drag.lastY = event.clientY;
        drag.lastT = event.timeStamp;

        item.rot = clamp(item.data.tilt + item.vx * 0.006, -14, 14);
        place(item);
        showGuides(item);
      });

      function release(event) {
        const { drag } = item;
        if (!drag || drag.id !== event.pointerId) return;
        item.drag = null;
        node.classList.remove('is-held');
        stage.classList.remove('is-dragging');
        coords.textContent = '';

        if (!drag.travelled) {
          place(item);
          if (event.type === 'pointerup') activate(item);
          return;
        }

        // A pause before letting go means a placement, not a throw.
        if (event.timeStamp - drag.lastT > 90) {
          item.vx = 0;
          item.vy = 0;
        }
        item.vx = clamp(item.vx, -2600, 2600);
        item.vy = clamp(item.vy, -2600, 2600);
        place(item);
        wake();
      }

      node.addEventListener('pointerup', release);
      node.addEventListener('pointercancel', release);

      // Keyboard activation arrives as a click with no pointer behind it.
      node.addEventListener('click', (event) => {
        if (event.detail === 0) activate(item);
      });

      node.addEventListener('keydown', (event) => {
        const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
        const move = moves[event.key];
        if (!move) return;
        event.preventDefault();
        const { maxX, maxY } = limits(item);
        item.x = clamp(item.x + move[0] * 24, 0, maxX);
        item.y = clamp(item.y + move[1] * 24, 0, maxY);
        item.moved = true;
        place(item);
      });

      const point = () => {
        if (!open && !item.data.slot) address.textContent = item.data.path;
      };
      const unpoint = () => {
        if (!open) address.textContent = HOME_ADDRESS;
      };
      node.addEventListener('pointerenter', point);
      node.addEventListener('focus', point);
      node.addEventListener('pointerleave', unpoint);
      node.addEventListener('blur', unpoint);
    });

    /* Card */

    function pageImages(data, mode) {
      const page = el('div', `card__page card__page--${mode}`);
      for (let i = 1; i <= data[mode]; i += 1) {
        const img = el('img');
        img.src = `assets/works/${data.slug}/${mode}-${i}.webp`;
        img.alt = i === 1 ? `Project sheet: ${data.label}` : '';
        img.draggable = false;
        page.append(img);
      }
      return page;
    }

    function buildCard(item) {
      const { data } = item;
      const site = SITES[data.site];

      const card = el('article', 'card');
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-label', `${site.name} ${data.page}`);

      const view = el('div', 'card__view');
      const scroll = el('div', 'card__scroll');
      scroll.tabIndex = 0;
      scroll.dataset.cursor = 'Scroll';
      scroll.dataset.lenisPrevent = '';
      scroll.setAttribute('aria-label', 'Project sheet. You can scroll it');
      let mode = data.kind === 'sp' ? 'sp' : 'pc';
      scroll.append(pageImages(data, mode));
      const hint = el('p', 'card__hint', 'You can scroll inside');
      view.append(scroll, hint);
      scroll.addEventListener('scroll', () => hint.classList.add('is-gone'), { once: true, passive: true });

      const info = el('div', 'card__info');
      info.dataset.lenisPrevent = '';
      const heading = el('div');
      heading.append(el('h3', 'card__name', site.name), el('p', 'card__page-name', data.page));

      const segmented = el('div', `segmented${mode === 'sp' ? ' is-sp' : ''}`);
      segmented.setAttribute('role', 'group');
      segmented.setAttribute('aria-label', 'View');
      const buttons = [['pc', 'Desktop'], ['sp', 'Phone']].map(([value, label]) => {
        const button = el('button', '', label);
        button.type = 'button';
        button.setAttribute('aria-pressed', String(value === mode));
        button.addEventListener('click', () => {
          if (mode === value) return;
          mode = value;
          scroll.replaceChildren(pageImages(data, mode));
          scroll.scrollTop = 0;
          segmented.classList.toggle('is-sp', mode === 'sp');
          buttons.forEach((other) => {
            other.setAttribute('aria-pressed', String(other === button));
          });
        });
        segmented.append(button);
        return button;
      });

      const facts = el('dl', 'card__facts');
      site.facts.forEach(([term, value]) => {
        facts.append(el('dt', '', term), el('dd', '', value));
      });

      const links = el('div', 'card__links');
      const repos = site.repos ?? (site.repo ? [['View the code on GitHub', site.repo]] : []);
      repos.forEach(([label, href], i) => {
        const code = el('a', i ? 'btn btn--ghost' : 'btn', label);
        code.href = href;
        code.target = '_blank';
        code.rel = 'noopener';
        links.append(code);
      });

      info.append(heading, segmented, el('p', 'card__text', site.summary), facts, links);
      card.append(view, info);
      return { card, scroll };
    }

    function flightPath(card, node) {
      const from = node.getBoundingClientRect();
      const to = card.getBoundingClientRect();
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      return `translate(${dx}px, ${dy}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    }

    function openCard(item) {
      if (open) return;
      const { data } = item;
      const site = SITES[data.site];
      const { card, scroll } = buildCard(item);
      stage.append(card);

      if (!reduced) {
        card.animate(
          [
            { transform: flightPath(card, item.node), opacity: 0.4 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' }
        );
      }

      stage.classList.add('is-open');
      layer.inert = true;
      back.disabled = false;

      const tab = el('div', 'tab is-active');
      tab.append(el('span', 'tab__dot'), el('span', '', site.name));
      const close = el('button', 'tab__close', '×');
      close.type = 'button';
      close.setAttribute('aria-label', `Close ${site.name}`);
      close.addEventListener('click', () => closeCard());
      tab.append(close);
      homeTab.classList.remove('is-active');
      tabs.append(tab);

      address.textContent = data.path;
      status.textContent = 'Press Esc to close';
      open = { item, card, tab };
      scroll.focus({ preventScroll: true });
    }

    function closeCard({ quiet = false } = {}) {
      if (!open) return;
      const { item, card, tab } = open;
      open = null;

      stage.classList.remove('is-open');
      layer.inert = false;
      back.disabled = true;
      tab.remove();
      homeTab.classList.add('is-active');
      address.textContent = HOME_ADDRESS;
      status.textContent = HOME_STATUS;

      if (reduced) {
        card.remove();
      } else {
        card.animate(
          [
            { transform: 'none', opacity: 1 },
            { transform: flightPath(card, item.node), opacity: 0 },
          ],
          { duration: 300, easing: 'cubic-bezier(.4,0,.8,.4)', fill: 'forwards' }
        ).finished.finally(() => card.remove());
      }
      if (!quiet) item.node.focus({ preventScroll: true });
    }

    back.addEventListener('click', () => closeCard());
    homeTab.addEventListener('click', () => closeCard());
    browser.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeCard();
    });

    $('#tidy').addEventListener('click', () => {
      closeCard({ quiet: true });
      items.forEach((item) => { item.moved = false; });
      settle(() => layout({ all: true }));
    });

    layout();
    new ResizeObserver(() => layout()).observe(layer);

    // First time in view, the thumbnails deal out from one pile. It shows they can move.
    if (!reduced) {
      const dealt = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        dealt.disconnect();
        items.forEach((item) => {
          if (item.moved) return;
          item.x = (bounds.w - item.node.offsetWidth) / 2;
          item.y = (bounds.h - item.node.offsetHeight) / 2;
          item.rot = item.data.tilt * 2;
          place(item);
        });
        // Two frames so the pile is painted before it spreads.
        requestAnimationFrame(() => requestAnimationFrame(() => settle(() => layout())));
      }, { threshold: 0.4 });
      dealt.observe(stage);
    }
  }

  /* 9. Scene players: video clips, scrubbed by scroll */

  function videoPlayer(src, poster, parent, before) {
    const video = el('video', 'film-layer');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'none';
    video.poster = poster;
    video.setAttribute('aria-hidden', 'true');
    parent.insertBefore(video, before);

    const start = () => video.play().then(() => video.pause()).catch(() => {});
    let settle;
    let woken = false;

    return {
      ready: new Promise((resolve) => { settle = resolve; }),
      wake() {
        if (woken) return;
        woken = true;
        video.addEventListener('loadeddata', settle, { once: true });
        video.addEventListener('error', settle, { once: true });
        video.preload = 'auto';
        video.src = src;
        // iOS will not seek until the video has been started by a touch.
        if (navigator.userActivation?.hasBeenActive) start();
        else window.addEventListener('touchstart', start, { once: true, passive: true });
      },
      show(on) {
        video.style.opacity = on ? 1 : 0;
      },
      seek(p) {
        if (!video.duration || video.seeking) return;
        const time = p * (video.duration - 0.05);
        if (Math.abs(video.currentTime - time) > 0.02) video.currentTime = time;
      },
    };
  }

  function sequencePlayer({ path, frames, ext = 'webp', digits = 4 }, parent, before) {
    const canvas = el('canvas', 'film-layer');
    canvas.setAttribute('aria-hidden', 'true');
    parent.insertBefore(canvas, before);
    const g = canvas.getContext('2d');
    const images = new Array(frames);
    let shown = -1;

    // Coarse frames first, so scrubbing works early. The gaps fill in behind.
    const order = [...new Set([16, 4, 1].flatMap((gap) => (
      Array.from({ length: Math.ceil(frames / gap) }, (_, i) => i * gap)
    )))];
    let settle;
    let woken = false;
    let next = 0;
    function load() {
      if (next >= order.length) return;
      const index = order[next];
      next += 1;
      const image = new Image();
      image.onload = () => {
        images[index] = image;
        settle();
        load();
      };
      image.onerror = () => {
        settle();
        load();
      };
      image.src = `${path}${String(index + 1).padStart(digits, '0')}.${ext}`;
    }

    function nearest(index) {
      for (let d = 0; d < frames; d += 1) {
        if (images[index - d]) return index - d;
        if (images[index + d]) return index + d;
      }
      return -1;
    }

    function paint(index) {
      const image = images[index];
      const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      g.drawImage(image, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    }

    function fit() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      shown = -1;
    }
    fit();
    new ResizeObserver(fit).observe(canvas);

    return {
      ready: new Promise((resolve) => { settle = resolve; }),
      wake() {
        if (woken) return;
        woken = true;
        for (let i = 0; i < 6; i += 1) load();
      },
      show(on) {
        canvas.style.opacity = on ? 1 : 0;
      },
      seek(p) {
        const index = nearest(Math.round(p * (frames - 1)));
        if (index < 0 || index === shown) return;
        shown = index;
        paint(index);
      },
    };
  }

  /* 10. Scroll, type and motion */

  function startScroll() {
    gsap.registerPlugin(ScrollTrigger);
    // Masked characters would each hold a GPU layer while waiting to rise.
    // Only the pillars, which move constantly, opt back in below.
    gsap.config({ force3D: false });
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  function setupReelText(reel) {
    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: reel.el, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
    });

    $$('[data-in]', reel.el).forEach((node) => {
      const from = Number(node.dataset.in);
      const to = Number(node.dataset.out);

      // Subtitles move phrase by phrase. Per character costs a GPU layer each,
      // which cut the hero from 42 to 14 fps on integrated graphics.
      if (node.matches('.caption, .reel-title')) {
        const phrases = $$('.ph', node);
        gsap.set(node, { visibility: 'visible' });
        timeline.fromTo(phrases, { autoAlpha: 0, yPercent: 46 }, {
          autoAlpha: 1, yPercent: 0, duration: 0.05, stagger: 0.022,
        }, from);
        timeline.to(phrases, {
          autoAlpha: 0, yPercent: -40, duration: 0.04, stagger: 0.012,
        }, to - 0.06);
        return;
      }

      if (from >= 0) {
        timeline.fromTo(node, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.05 }, from);
      }
      if (to <= 1) {
        timeline.to(node, { autoAlpha: 0, y: -24, duration: 0.05 }, to - 0.05);
      }
    });

    timeline.set({}, {}, 1); // keeps the timeline exactly one scroll long
    return timeline;
  }

  function setupTitle(orbitTimeline) {
    const first = splitChars($('#title-first'), { mask: true });
    const second = splitChars($('#title-second'), { mask: true });

    // The column fades from white to light cobalt, one character at a time.
    [first, second].forEach((chars) => {
      chars.forEach((ch, i) => {
        const t = i / Math.max(chars.length - 1, 1);
        ch.style.color = `rgb(${Math.round(mix(255, 141, t))} ${Math.round(mix(255, 178, t))} 255)`;
      });
    });
    gsap.set([...first, ...second], { yPercent: 118 });

    // The two columns drift apart and dissolve.
    orbitTimeline.to('#title-first', { y: -150, autoAlpha: 0, duration: 0.08 }, 0.1);
    orbitTimeline.to('#title-second', { y: 150, autoAlpha: 0, duration: 0.08 }, 0.1);

    return { first, second };
  }

  function setupHeadings() {
    $$('[data-rise]').forEach((node) => {
      const chars = lowPower ? splitPhrases(node) : splitChars(node, { mask: true });
      gsap.set(chars, { yPercent: 118 });
      ScrollTrigger.create({
        trigger: node,
        start: 'top 86%',
        once: true,
        onEnter: () => gsap.to(chars, {
          yPercent: 0,
          duration: 1.15,
          ease: 'power4.out',
          stagger: 0.022,
          onComplete: () => node.classList.add('is-done'),
        }),
      });
    });
  }

  function setupStats() {
    $$('[data-count]').forEach((node, i) => {
      const end = Number(node.dataset.count);
      const state = { value: 0 };
      node.textContent = '0';
      ScrollTrigger.create({
        trigger: node,
        start: 'top 92%',
        once: true,
        onEnter: () => gsap.to(state, {
          value: end,
          duration: 1.8,
          delay: i * 0.12,
          ease: 'expo.out',
          onUpdate: () => {
            const shown = String(Math.round(state.value));
            if (node.textContent !== shown) node.textContent = shown;
          },
        }),
      });
    });
  }

  function setupMission() {
    const chars = splitChars($('#mission-title'));
    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '#mission', start: 'top top', end: 'bottom bottom', scrub: 0.4 },
    });
    timeline.fromTo(chars, { opacity: 0.12 }, {
      opacity: 1, duration: 0.08, stagger: { amount: 0.66 },
    }, 0.02);
    timeline.fromTo('#mission-note', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.78);
    timeline.set({}, {}, 1);
  }

  function setupPillars() {
    const track = $('#pillars-track');
    const last = track.lastElementChild;
    const slide = gsap.to(track, {
      // Measured from the last panel, because the kanji's glow overflows the track.
      x: () => -(last.offsetLeft + last.offsetWidth - window.innerWidth),
      ease: 'none',
      force3D: true,
      scrollTrigger: {
        trigger: '#pillars',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        invalidateOnRefresh: true,
      },
    });

    $$('.pillar').forEach((pillar) => {
      gsap.fromTo($('.pillar__kanji', pillar), { xPercent: 20 }, {
        xPercent: -20,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: pillar, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true,
        },
      });
      // The fill rises as a window over a counter-moving glyph: transforms only, no repaint.
      const rise = {
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: pillar, containerAnimation: slide, start: 'left 75%', end: 'left 8%', scrub: true,
        },
      };
      gsap.fromTo($('.pillar__window', pillar), { yPercent: 100 }, { yPercent: 0, ...rise });
      gsap.fromTo($('.pillar__fill', pillar), { yPercent: -100 }, { yPercent: 0, ...rise });
    });
  }

  function setupMarquee() {
    const row = $('#marquee-row');
    let width = row.scrollWidth / 2;
    ScrollTrigger.addEventListener('refresh', () => { width = row.scrollWidth / 2; });
    let x = 0;
    let lean = 0;
    let visible = false;

    ScrollTrigger.create({
      trigger: '#marquee',
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => { visible = self.isActive; },
    });

    gsap.ticker.add((time, delta) => {
      if (!visible) return;
      const velocity = lenis.velocity;
      x -= (46 + Math.abs(velocity) * 16) * (delta / 1000);
      if (x < -width) x += width;
      lean += (clamp(velocity * 0.22, -9, 9) - lean) * 0.12;
      row.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) skewX(${(-lean).toFixed(2)}deg)`;
    });
  }

  function setupWordmark() {
    const chars = splitChars($('#wordmark'), { mask: true });
    gsap.fromTo(chars, { yPercent: 112 }, {
      yPercent: 0,
      ease: 'none',
      stagger: 0.08,
      scrollTrigger: { trigger: '#footer', start: 'top bottom', end: 'bottom bottom', scrub: 0.5 },
    });
  }

  function setupCursor() {
    if (!finePointer) return;
    root.classList.add('has-cursor');
    const node = $('#cursor');
    const label = $('#cursor-label');
    const toX = gsap.quickTo(node, 'x', { duration: 0.16, ease: 'power3' });
    const toY = gsap.quickTo(node, 'y', { duration: 0.16, ease: 'power3' });

    window.addEventListener('pointermove', (event) => {
      toX(event.clientX);
      toY(event.clientY);
    }, { passive: true });

    document.addEventListener('pointerover', (event) => {
      const target = event.target.closest?.('[data-cursor], a, button, label');
      const text = target?.dataset.cursor ?? '';
      label.textContent = text;
      node.classList.toggle('is-label', Boolean(text));
      node.classList.toggle('is-link', Boolean(target) && !text);
    });
  }

  function setupMagnets() {
    if (!finePointer) return;
    $$('.btn').forEach((button) => {
      const toX = gsap.quickTo(button, 'x', { duration: 0.5, ease: 'power3' });
      const toY = gsap.quickTo(button, 'y', { duration: 0.5, ease: 'power3' });
      button.addEventListener('pointermove', (event) => {
        const box = button.getBoundingClientRect();
        toX((event.clientX - box.left - box.width / 2) * 0.26);
        toY((event.clientY - box.top - box.height / 2) * 0.36);
      });
      button.addEventListener('pointerleave', () => {
        toX(0);
        toY(0);
      });
    });
  }

  function setupNav() {
    const nav = $('#nav');
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        nav.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > window.innerHeight * 0.6);
      },
    });
    return nav;
  }

  /* The film behind the page: picks the scene, drives it, and shrinks it back
     behind any sheet that rises over it, the way an iPhone sheet does. */

  function runFilm(state) {
    const cinema = $('#cinema');
    const dim = $('#cinema-dim');
    const titlecard = $('#titlecard');

    const reels = state.reels;
    const sheets = $$('.sheet').map((node) => ({ node, top: 0, bottom: 0 }));

    function measure() {
      const y = window.scrollY;
      [...reels, ...sheets].forEach((item) => {
        const box = (item.el ?? item.node).getBoundingClientRect();
        item.top = box.top + y;
        item.bottom = item.top + box.height;
      });
    }
    measure();
    ScrollTrigger.addEventListener('refresh', measure);

    let shownCover = -1;

    gsap.ticker.add((time, delta) => {
      const dt = Math.min(delta / 1000, 0.1);
      const y = window.scrollY;
      const view = window.innerHeight;

      let cover = 0;
      sheets.forEach((sheet) => {
        const entering = clamp((y + view - sheet.top) / view);
        const leaving = clamp((sheet.bottom - y) / view);
        cover = Math.max(cover, Math.min(entering, leaving));
      });

      if (Math.abs(cover - shownCover) > 0.001) {
        shownCover = cover;
        const eased = cover * cover * (3 - 2 * cover);
        cinema.style.transform = cover > 0 ? `scale(${(1 - eased * 0.1).toFixed(4)})` : 'none';
        // Animating the radius repaints the whole film, too costly on a phone.
        const radius = lowPower ? (cover > 0 ? 28 : 0) : eased * 48;
        cinema.style.borderRadius = `${radius.toFixed(1)}px`;
        cinema.style.visibility = cover >= 0.999 ? 'hidden' : 'visible';
        dim.style.opacity = (eased * 0.72).toFixed(3);
      }

      let active = null;
      let best = 0;
      reels.forEach((reel) => {
        if (y + view * 3 > reel.top && y < reel.bottom) reel.media?.wake();
        reel.target = clamp((y - reel.top) / Math.max(reel.bottom - reel.top - view, 1));
        const overlap = Math.min(y + view, reel.bottom) - Math.max(y, reel.top);
        if (overlap > best) {
          best = overlap;
          active = reel;
        }
      });
      if (cover >= 0.999) active = null;

      reels.forEach((reel) => {
        if (reel === active) {
          reel.progress += (reel.target - reel.progress) * (1 - Math.exp(-dt * 7));
        } else {
          reel.progress = reel.target;
        }
        reel.media?.show(reel === active);
      });

      titlecard.style.visibility = active === reels[0] ? 'visible' : 'hidden';
      active?.media?.seek(active.progress);
    });
  }

  function mountMedia(reels) {
    const cinema = $('#cinema');
    const dim = $('#cinema-dim');
    reels.forEach((reel) => {
      const { video, sequence } = SITE.scenes[reel.key];
      if (sequence && (narrow.matches || !video)) {
        reel.media = sequencePlayer(sequence, cinema, dim);
      } else if (video) {
        reel.media = videoPlayer(video, `assets/poster-${reel.key}.webp`, cinema, dim);
      }
      if (reel.media && reel.key === 'orbit') root.classList.add('has-orbit-media');
    });
  }

  /* Opening: a line of light fills, the curtains part, and the title rises. */

  function openCurtain(state, title, nav, ready, opened) {
    const loader = $('#loader');
    const mark = splitChars($('#loader-mark'), { mask: true }); // it rises in CSS, before any script runs
    const bar = $('#loader-bar');
    const part = lowPower ? 0.8 : 1.15;

    gsap.set(['.intro__lead', '.actions'], { autoAlpha: 0, y: 18 });
    nav.classList.add('is-hidden');

    const finish = () => {
      gsap.killTweensOf(bar);
      gsap.timeline()
        .to(bar, { scaleX: 1, duration: 0.3, ease: 'power2.out' })
        .to(mark, { yPercent: -118, duration: lowPower ? 0.4 : 0.6, ease: 'power3.in', stagger: 0.03 }, '+=0.1')
        .to('#loader-line', { autoAlpha: 0, duration: 0.3 }, '<')
        .to('.loader__curtain--top', { yPercent: -101, duration: part, ease: 'expo.inOut' }, '-=0.15')
        .to('.loader__curtain--bottom', { yPercent: 101, duration: part, ease: 'expo.inOut' }, '<')
        .add(() => {
          // The visitor can scroll the moment the page is open, not after the title settles.
          loader.remove();
          lenis.start();
        }, `<${part}`)
        .to(title.first, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.07 }, '<0.55')
        .to(title.second, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.06 }, '<0.28')
        .to(['.intro__lead', '.actions'], { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }, '<0.5')
        .add(() => {
          nav.classList.remove('is-hidden');
          $$('.titlecard__col').forEach((col) => col.classList.add('is-done'));
          opened();
        }, '<');
    };

    const slowest = new Promise((resolve) => { window.setTimeout(resolve, lowPower ? 3000 : 7000); });
    const shortest = new Promise((resolve) => { window.setTimeout(resolve, lowPower ? 500 : 1100); });
    Promise.all([Promise.race([ready, slowest]), shortest]).then(finish);

    return (share) => gsap.to(bar, { scaleX: share * 0.9, duration: 0.4, ease: 'power1.out', overwrite: true });
  }

  /* 11. Start */

  function goStill() {
    root.classList.add('still');
    $('#loader').remove();
  }

  function start() {
    initDraft();
    initCv();
    initWorks();

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      const hash = link?.getAttribute('href');
      if (!hash || hash === '#') return;
      event.preventDefault();
      goTo(hash);
    });

    const ready = window.gsap && window.ScrollTrigger && window.Lenis;
    if (reduced || lightData || !ready) {
      goStill();
      return;
    }

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    startScroll();
    lenis.stop();

    const state = {
      reels: $$('[data-reel]').map((node) => ({
        el: node, key: node.dataset.reel, progress: 0, target: 0, top: 0, bottom: 0, media: null,
      })),
    };

    mountMedia(state.reels);
    // The curtain opens when the first clip can show its first frame (or after a few seconds).
    const firstClip = state.reels[0].media?.ready ?? Promise.resolve();

    const timelines = state.reels.map(setupReelText);
    const title = setupTitle(timelines[0]);
    setupHeadings();
    setupStats();
    setupMission();
    setupPillars();
    setupMarquee();
    setupWordmark();
    setupCursor();
    setupMagnets();
    const nav = setupNav();

    runFilm(state);
    openCurtain(state, title, nav, firstClip, () => {});

    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  start();
})();
