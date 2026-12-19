(function () {
  // ==================== MOBILE MENU ====================
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');

  if (mobileMenuBtn && mobileMenu) {
    const mobileDish = document.getElementById('mobile-menu-dish');
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      if (mobileDish) {
        if (!isHidden) {
          requestAnimationFrame(() => {
            mobileDish.classList.remove('translate-x-16', 'rotate-90', 'opacity-0');
            mobileDish.classList.add('translate-x-0', 'rotate-0', 'opacity-100');
          });
        } else {
          mobileDish.classList.add('translate-x-16', 'rotate-90', 'opacity-0');
          mobileDish.classList.remove('translate-x-0', 'rotate-0', 'opacity-100');
        }
      }
    });
  }

  // ==================== MENU DATA & FILTERING ====================
  const menuItems = [
    {
      name: 'Charred Leek & Hazelnut Velouté',
      cat: 'breakfast',
      price: '$18',
      origin: 'Piedmont',
      badge: 'Seasonal',
      pairing: 'Smoked Pear Verjus',
      tags: ['VG', 'GF'],
      img: 'assets/images/photo-1547592166-23ac45744acd.jpg',
      desc: 'Smoked leek emulsion, toasted Piedmont hazelnuts, cold-pressed herb oil.',
    },
    {
      name: 'Hokkaido Scallop Crudo',
      cat: 'breakfast',
      price: '$24',
      origin: 'Hokkaido',
      badge: "Chef's Pick",
      pairing: 'Chablis Premier Cru',
      tags: ['GF'],
      img: 'assets/images/photo-1534422298391-e4f8c172dddb.jpg',
      desc: 'White soy yuzu dressing, pickled green strawberry, sea fennel.',
    },
    {
      name: 'Heirloom Burrata & Fig',
      cat: 'breakfast',
      price: '$21',
      origin: 'Puglia',
      badge: 'Artisanal',
      pairing: 'Sancerre Blanc',
      tags: ['V'],
      img: 'assets/images/photo-1504674900247-0877df9cc836.jpg',
      desc: 'Creamy Pugliese burrata, roasted black mission figs, aged balsamic, sourdough.',
    },
    {
      name: 'Brioche Wagyu Tartare',
      cat: 'breakfast',
      price: '$26',
      origin: 'Miyazaki',
      badge: 'Signature',
      pairing: 'Pinot Noir Reserve',
      tags: [],
      img: 'assets/images/photo-1568901346375-23c9450c58cd.jpg',
      desc: 'Hand-cut A5 wagyu, smoked bone marrow aioli, crispy shallot, toasted brioche.',
    },
    {
      name: 'Slow-Roasted Duck Breast',
      cat: 'lunch',
      price: '$38',
      origin: 'Hudson Valley',
      badge: "Chef's Pick",
      pairing: 'Côte-Rôtie Syrah',
      tags: ['GF'],
      img: 'assets/images/photo-1544025162-d76694265947.jpg',
      desc: 'Hudson Valley duck, black mission fig, thyme jus, charred radicchio.',
    },
    {
      name: 'Wild Mushroom Tagliatelle',
      cat: 'lunch',
      price: '$30',
      origin: 'Emilia-Romagna',
      badge: 'Handmade',
      pairing: 'Barolo DOCG',
      tags: ['V'],
      img: 'assets/images/photo-1473093295043-cdd812d0e601.jpg',
      desc: 'Hand-rolled egg pasta, roasted chanterelles, cultured butter, 24-month Parmigiano.',
    },
    {
      name: 'Wood-Fired Sea Bass',
      cat: 'lunch',
      price: '$42',
      origin: 'Mediterranean',
      badge: 'Wood-Fired',
      pairing: 'Meursault Blanc',
      tags: ['GF'],
      img: 'assets/images/photo-1414235077428-338989a2e8c0.jpg',
      desc: 'Crispy-skin wild sea bass, saffron fennel purée, charred Meyer lemon.',
    },
    {
      name: 'Herb-Crusted Rack of Lamb',
      cat: 'lunch',
      price: '$46',
      origin: 'Colorado',
      badge: 'Signature',
      pairing: 'Bordeaux Supérieur',
      tags: ['GF'],
      img: 'assets/images/photo-1551218808-94e220e084d2.jpg',
      desc: 'Pasture-raised lamb, rosemary crust, smoked parsnip silk, natural jus.',
    },
    {
      name: 'Yuzu & Burnt Honey Tart',
      cat: 'desserts',
      price: '$16',
      origin: 'Kyoto & NY',
      badge: 'Pastry',
      pairing: 'Wild Chamomile Infusion',
      tags: ['V'],
      img: 'assets/images/photo-1551024601-bec78aea704b.jpg',
      desc: 'Crisp buckwheat pastry, silky yuzu curd, torched meringue.',
    },
    {
      name: 'Single-Origin Dark Chocolate',
      cat: 'desserts',
      price: '$17',
      origin: 'Madagascar',
      badge: 'Signature',
      pairing: 'Aged Tawny Port',
      tags: ['V', 'GF'],
      img: 'assets/images/photo-1606313564200-e75d5e30476c.jpg',
      desc: 'Warm 72% Valrhona ganache, smoked sea salt, Madagascar vanilla bean crème.',
    },
    {
      name: 'Caramelized Apple Mille-Feuille',
      cat: 'desserts',
      price: '$18',
      origin: 'Normandy',
      badge: 'Handmade',
      pairing: 'Calvados Reserve',
      tags: ['V'],
      img: 'assets/images/photo-1509440159596-0249088772ff.jpg',
      desc: 'Laminated puff pastry, roasted honeycrisp apple, salted caramel diplomatic cream.',
    },
    {
      name: 'Roasted Fig & Mascarpone',
      cat: 'desserts',
      price: '$15',
      origin: 'Sicily',
      badge: 'Seasonal',
      pairing: 'Moscato d’Asti',
      tags: ['V', 'GF'],
      img: 'assets/images/photo-1559339352-11d035aa65de.jpg',
      desc: 'Whipped mascarpone mousse, thyme-roasted figs, pistachio praline.',
    },
  ];

  const menuGrid = document.getElementById('menu-grid');
  const filterBtns = document.querySelectorAll('.menu-filter-btn');
  const searchInput = document.getElementById('menu-search');
  let activeCategory = 'all';

  function cardHTML(item) {
    return `
      <article class="bg-cream/50 border border-sand rounded-3xl overflow-hidden hover:border-gold/60 transition-all group flex flex-col justify-between">
        <div>
          <div class="relative h-52 overflow-hidden">
            <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
            <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-ivory/95 backdrop-blur-md text-[10px] uppercase tracking-[0.18em] font-medium text-obsidian shadow-sm">${item.badge}</span>
            <span class="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-obsidian/85 text-[10px] uppercase tracking-[0.15em] text-ivory">${item.origin}</span>
          </div>
          <div class="p-6">
            <div class="flex items-baseline justify-between gap-2">
              <h3 class="font-serif text-xl font-medium text-obsidian">${item.name}</h3>
              <span class="font-serif text-lg font-semibold text-gold">${item.price}</span>
            </div>
            <p class="text-sm text-muted mt-2.5 font-light leading-relaxed">${item.desc}</p>
          </div>
        </div>
        <div class="px-6 pb-6 pt-3 border-t border-sand/60 flex items-center justify-between gap-2">
          <div class="flex gap-1.5">
            ${item.tags.map((t) => `<span class="px-2.5 py-0.5 rounded-full bg-ivory border border-sand text-[10px] tracking-wider text-muted">${t}</span>`).join('')}
          </div>
          <span class="text-[11px] text-muted italic">Pairs: ${item.pairing}</span>
        </div>
      </article>`;
  }

  function renderMenu(category = activeCategory, query = '') {
    if (!menuGrid) return;
    const q = query.trim().toLowerCase();

    const sectionsConfig = [
      { key: 'breakfast', label: '01 • Morning Atelier', title: 'Breakfast' },
      { key: 'lunch', label: '02 • Midday Table', title: 'Lunch' },
      { key: 'dinner', label: '03 • Evening Tasting', title: 'Dinner' },
      { key: 'desserts', label: '04 • Sweet Finale', title: 'Desserts & Pairings' },
    ];

    const activeSections = category === 'all' ? sectionsConfig : sectionsConfig.filter((s) => s.key === category);

    let html = '';
    activeSections.forEach((sec) => {
      const items = menuItems.filter((i) => {
        const matchesSec = i.cat === sec.key || (sec.key === 'dinner' && i.cat === 'lunch');
        const matchesSearch =
          !q ||
          i.name.toLowerCase().includes(q) ||
          i.desc.toLowerCase().includes(q) ||
          i.origin.toLowerCase().includes(q);
        return matchesSec && matchesSearch;
      });

      if (items.length > 0) {
        html += `
          <div class="col-span-full mt-8 first:mt-0 mb-2 border-b border-sand pb-3 flex items-baseline justify-between">
            <div>
              <p class="text-[10px] uppercase tracking-[0.25em] text-gold font-medium">${sec.label}</p>
              <h2 class="font-serif text-3xl font-medium text-obsidian mt-1">${sec.title}</h2>
            </div>
            <span class="text-xs text-muted">${items.length} Dishes</span>
          </div>
          ${items.map(cardHTML).join('')}
        `;
      }
    });

    menuGrid.innerHTML = html || '<p class="col-span-full text-center text-muted py-12">No dishes matched your search.</p>';
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;
      renderMenu(activeCategory, searchInput ? searchInput.value : '');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderMenu(activeCategory, e.target.value);
    });
  }

  renderMenu();

  // ==================== CUSTOM CURSOR & MAGNETIC BUTTONS ====================
  const cursor = document.getElementById('custom-cursor');
  const cursorRing = document.getElementById('custom-cursor-ring');

  if (cursor && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      cursorRing.style.left = `${e.clientX}px`;
      cursorRing.style.top = `${e.clientY}px`;
    });
  }

  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  // ==================== SCROLL REVEALS ====================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-4');
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('article, .reveal-up').forEach((el) => {
    el.classList.add('transition-all', 'duration-700', 'ease-out', 'opacity-0', 'translate-y-4');
    observer.observe(el);
  });

  // ==================== RESERVATION FORM ====================
  const resForm = document.getElementById('reservation-form');
  const resMsg = document.getElementById('reservation-msg');
  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      resMsg.classList.remove('hidden');
      resForm.reset();
    });
  }
})();

// ==================== INTERACTIVE BENTO ACCORDION ====================
(function () {
  const cards = document.querySelectorAll('#bento-accordion .bento-card');
  if (!cards.length) return;

  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (window.innerWidth < 768) return;
      cards.forEach((c) => {
        c.classList.remove('md:flex-[2]');
        c.classList.add('md:flex-1');
        const desc = c.querySelector('.bento-desc');
        if (desc) desc.classList.add('md:opacity-0');
      });
      card.classList.remove('md:flex-1');
      card.classList.add('md:flex-[2]');
      const activeDesc = card.querySelector('.bento-desc');
      if (activeDesc) activeDesc.classList.remove('md:opacity-0');
    });
  });
})();

// ==================== SCROLL-ROLLING DISHES IN QUOTE SECTION ====================
(function () {
  const quoteSec = document.getElementById('quote-section');
  const dishLeft = document.getElementById('quote-dish-left');
  const dishRight = document.getElementById('quote-dish-right');
  if (!quoteSec || !dishLeft || !dishRight) return;

  const quoteObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          dishLeft.classList.remove('-translate-x-40', '-rotate-180', 'opacity-0');
          dishLeft.classList.add('translate-x-0', 'rotate-0', 'opacity-100');

          dishRight.classList.remove('translate-x-40', 'rotate-180', 'opacity-0');
          dishRight.classList.add('translate-x-0', 'rotate-0', 'opacity-100');
        }
      });
    },
    { threshold: 0.3 }
  );

  quoteObserver.observe(quoteSec);
})();

// ==================== TESTIMONIALS SLIDER ====================
(function () {
  const track = document.getElementById('testi-track');
  const prev = document.getElementById('testi-prev');
  const next = document.getElementById('testi-next');
  if (!track || !prev || !next) return;

  let index = 0;
  const total = track.children.length;

  function updateSlider() {
    const isDesktop = window.innerWidth >= 768;
    const maxIndex = isDesktop ? total - 3 : total - 1;
    if (index > maxIndex) index = 0;
    if (index < 0) index = maxIndex;
    const target = track.children[index];
    if (target) {
      track.style.transform = `translateX(-${target.offsetLeft}px)`;
    }
  }

  next.addEventListener('click', () => {
    index += 1;
    updateSlider();
  });

  prev.addEventListener('click', () => {
    index -= 1;
    updateSlider();
  });
})();

// ==================== EDITORIAL DISH PRELOADER ====================
(function () {
  const preloader = document.getElementById('preloader');
  const dishImg = document.getElementById('preloader-dish');
  if (!preloader || !dishImg) return;

  const dishes = [
    'assets/images/photo-1568901346375-23c9450c58cd.jpg',
    'assets/images/photo-1473093295043-cdd812d0e601.jpg',
    'assets/images/photo-1544025162-d76694265947.jpg',
    'assets/images/photo-1551024601-bec78aea704b.jpg',
  ];

  let idx = 0;
  const interval = setInterval(() => {
    idx += 1;
    if (idx < dishes.length) {
      dishImg.src = dishes[idx];
    } else {
      clearInterval(interval);
      preloader.classList.add('opacity-0', '-translate-y-4', 'pointer-events-none');
      setTimeout(() => preloader.remove(), 700);
    }
  }, 300);
})();

// ==================== RESERVATION PILL SELECTORS ====================
document.querySelectorAll('.pill-group').forEach((group) => {
  const btns = group.querySelectorAll('.pill-opt');
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => {
        b.classList.remove('active', 'bg-obsidian', 'text-ivory');
        b.classList.add('bg-ivory', 'text-obsidian');
      });
      btn.classList.add('active', 'bg-obsidian', 'text-ivory');
      btn.classList.remove('bg-ivory', 'text-obsidian');
    });
  });
});

// ==================== MODERN CURSOR HOVER SCALE ====================
(function () {
  const ring = document.getElementById('custom-cursor-ring');
  if (!ring || !window.matchMedia('(pointer: fine)').matches) return;

  document.querySelectorAll('a, button, article, .bento-card').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('scale-150', 'bg-gold/20');
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('scale-150', 'bg-gold/20');
    });
  });
})();

// ==================== VISUAL JOURNAL AUTO-COLOR LOOP ====================
(function () {
  const journalImgs = document.querySelectorAll('.grid.grid-cols-2.md\\:grid-cols-4 img');
  if (!journalImgs.length) return;

  let lastIdx = -1;
  setInterval(() => {
    journalImgs.forEach((img) => {
      img.classList.remove('grayscale-0', 'scale-105');
      img.classList.add('grayscale');
    });

    let nextIdx = Math.floor(Math.random() * journalImgs.length);
    if (nextIdx === lastIdx) nextIdx = (nextIdx + 1) % journalImgs.length;
    lastIdx = nextIdx;

    journalImgs[nextIdx].classList.remove('grayscale');
    journalImgs[nextIdx].classList.add('grayscale-0', 'scale-105');
  }, 1800);
})();

// ==================== SCROLL-TRIGGERED FADE & ROLL FOR FLOATING DISHES ====================
(function () {
  const dishes = document.querySelectorAll('.float-dish');
  if (!dishes.length) return;

  const dishObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.25 }
  );

  dishes.forEach((d) => dishObserver.observe(d));
})();

// ==================== AUTUMN SIGNATURES SLIDER ====================
(function () {
  const track = document.getElementById('sig-track');
  const prev = document.getElementById('sig-prev');
  const next = document.getElementById('sig-next');
  if (!track || !prev || !next) return;

  let index = 0;
  const total = track.children.length;

  function updateSigSlider() {
    const isDesktop = window.innerWidth >= 768;
    const maxIndex = isDesktop ? total - 3 : total - 1;
    if (index > maxIndex) index = 0;
    if (index < 0) index = maxIndex;
    const target = track.children[index];
    if (target) {
      track.style.transform = `translateX(-${target.offsetLeft}px)`;
    }
  }

  next.addEventListener('click', () => {
    index += 1;
    updateSigSlider();
  });

  prev.addEventListener('click', () => {
    index -= 1;
    updateSigSlider();
  });
})();

// ==================== MIDDAY DISH SCROLL ROLL-IN ====================
(function () {
  const dish = document.getElementById('midday-dish');
  if (!dish) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          dish.classList.remove('translate-x-24', 'rotate-180', 'opacity-0');
          dish.classList.add('translate-x-0', 'rotate-0', 'opacity-100');
        }
      });
    },
    { threshold: 0.3 }
  );
  obs.observe(dish);
})();
