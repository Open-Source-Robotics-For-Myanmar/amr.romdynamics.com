'use strict';

// Content is deliberately separate from presentation. No build tools required.

// -----------------------------------------------------------------------------
// Utilities
// -----------------------------------------------------------------------------

const escapeHTML = (value = '') =>
  String(value).replace(
    /[&<>"']/g,
    char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]
  );

const text = escapeHTML;

function url(value, image = false) {
  if (typeof value !== 'string' || !value.trim()) {
    return image ? 'assets/amr-concept.svg' : '#';
  }

  try {
    const parsed = new URL(value, location.href);

    // Relative files and section anchors also work when index.html is opened directly.
    if (
      location.protocol === 'file:' &&
      parsed.protocol === 'file:' &&
      !/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value.trim())
    ) {
      return escapeHTML(value);
    }

    const protocols = image
      ? ['http:', 'https:']
      : ['http:', 'https:', 'mailto:', 'tel:'];

    return protocols.includes(parsed.protocol)
      ? escapeHTML(value)
      : image
        ? 'assets/amr-concept.svg'
        : '#';

  } catch {
    return image ? 'assets/amr-concept.svg' : '#';
  }
}

const arrow = '<span aria-hidden="true">↗</span>';

const link = (label, href, className = 'text-link') => `
  <a class="${className}" href="${url(href)}">
    ${text(label)} ${arrow}
  </a>
`;

const paragraphs = items =>
  items
    .map(item => `<p>${text(item)}</p>`)
    .join('');

const heading = section => `
  <h2>
    ${text(section.heading)}<br>
    <span class="muted">
      ${text(section.headingMuted)}
    </span>
  </h2>
`;

const sectionLabel = (number, label, end = '') => `
  <div class="section-label mono">
    <span>
      <b>${number} /</b>
      ${text(label)}
    </span>

    ${
      end
        ? `<span>${text(end)}</span>`
        : '<span class="corner" aria-hidden="true"></span>'
    }
  </div>
`;

const icons = [
  '<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="5"/><path d="M24 3v8m0 26v8M3 24h8m26 0h8"/>',

  '<path d="M8 38V24a8 8 0 0 1 16 0v1a8 8 0 0 0 16 0V9M33 16l7-7 7 7"/><circle cx="8" cy="38" r="3"/>',

  '<path d="M37 15A16 16 0 1 0 39 30M37 5v11H26M18 24l5 5 10-11"/>'
];

const indexLabel = index =>
  String(index + 1).padStart(2, '0');


// -----------------------------------------------------------------------------
// Team Components
// -----------------------------------------------------------------------------

function personCard(person, index) {
  const name = person.profileUrl
    ? `
      <a
        href="${url(person.profileUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${text(person.name)} profile (opens in a new tab)"
      >
        ${text(person.name)} ${arrow}
      </a>
    `
    : text(person.name);

  return `
    <article class="person-card reveal">

      <div class="person-portrait">
        <img
          src="${url(person.image, true)}"
          alt="${text(person.imageAlt || person.name)}"
          width="560"
          height="720"
          loading="lazy"
          decoding="async"
        >

        <span class="portrait-index mono" aria-hidden="true">
          ${indexLabel(index)} /
        </span>
      </div>

      <div class="person-info">

        ${
          person.title
            ? `
              <span class="person-title mono">
                ${text(person.title)}
              </span>
            `
            : ''
        }

        <h3>${name}</h3>

        <p class="person-role">
          ${text(person.role)}
        </p>

        ${
          person.affiliation
            ? `
              <p class="person-affiliation">
                ${text(person.affiliation)}
              </p>
            `
            : ''
        }

        ${
          person.focus
            ? `
              <p class="person-focus mono">
                ${text(person.focus)}
              </p>
            `
            : ''
        }

      </div>
    </article>
  `;
}

function teamSection(team) {
  // Check empty state.
  if (!team) return '';

  const advisors = team.advisors;

  return `
    <section
      class="section light team"
      id="team"
      aria-label="${text(team.label)}"
    >

      ${sectionLabel('04', team.label)}

      <div class="two-column team-introduction reveal">

        ${heading(team)}

        <div class="section-story">

          <h3>
            ${text(team.introHeading)}
          </h3>

          <p>
            ${text(team.description)}
          </p>

          ${
            team.sampleNote
              ? `
                <p class="sample-note mono">
                  ${text(team.sampleNote)}
                </p>
              `
              : ''
          }

        </div>
      </div>

      <div class="people-grid">
        ${(team.members || [])
          .map(personCard)
          .join('')}
      </div>

      ${
        advisors && advisors.members?.length
          ? `
            <section
              class="advisor-section"
              id="advisors"
              aria-label="${text(advisors.label)}"
            >

              <div class="section-label mono">

                <span>
                  ${text(advisors.label)}
                </span>

                <span class="corner" aria-hidden="true"></span>

              </div>

              <div class="two-column reveal">

                ${heading(advisors)}

                <p class="section-story">
                  ${text(advisors.description)}
                </p>

              </div>

              <div class="people-grid advisor-grid">
                ${advisors.members
                  .map(personCard)
                  .join('')}
              </div>

            </section>
          `
          : ''
      }

    </section>
  `;
}



// -----------------------------------------------------------------------------
// Partners Component
// -----------------------------------------------------------------------------

function partnerSection(partners) {
  if (!partners || !partners.items?.length) return '';

  return `
    <section
      class="section light partners"
      id="partners"
      aria-label="${text(partners.label)}"
    >

      ${sectionLabel('06', partners.label)}

      <div class="partners-introduction reveal">
        ${heading(partners)}
      </div>

      <div class="partners-grid reveal">

        ${(partners.items || [])
          .map((partner, index) => `
            <article
              class="partner-card"
              style="--partner-index: ${index}"
            >

              <div class="partner-logo">

              <img
                src="${partner.logo}"
                alt="${text(partner.name)} logo"
                class="partner-logo-image"
                loading="lazy"
                onerror="console.error('Failed to load partner logo:', this.src)"
              >
              </div>

              <h3>
                ${text(partner.name)}
              </h3>

              <span class="partner-arrow" aria-hidden="true">
                ↗
              </span>

            </article>
          `)
          .join('')}

      </div>

    </section>
  `;
}

// -----------------------------------------------------------------------------
// Main Site Rendering
// -----------------------------------------------------------------------------

function render(site) {
  const {
    brand,
    hero,
    vision,
    products,
    technology,
    about,
    contact,
    footer
  } = site;

  // ---------------------------------------------------------------------------
  // Document Metadata
  // ---------------------------------------------------------------------------

  document.title = site.meta.title;

  document.querySelector('meta[name="description"]').content =
    site.meta.description;

  document.querySelector('meta[property="og:title"]').content =
    site.meta.title;

  document.querySelector('meta[property="og:description"]').content =
    site.meta.description;

  document
    .querySelector('link[rel="icon"]')
    .setAttribute(
      'href',
      url(brand.logo, true).replace(/&amp;/g, '&')
    );

  if (/^#[0-9a-f]{6}$/i.test(site.meta.accent)) {
    document.documentElement.style.setProperty(
      '--accent',
      site.meta.accent
    );
  }

  // ---------------------------------------------------------------------------
  // Shared Components
  // ---------------------------------------------------------------------------

  const brandMarkup = `
    <a
      class="brand"
      href="#home"
      aria-label="${text(brand.name + ' ' + brand.suffix)} home"
    >
      <img
        src="${url(brand.logo, true)}"
        width="32"
        height="32"
        alt=""
      >

      <span>
        ${text(brand.name)}
        <span class="brand-light">
          ${text(brand.suffix)}
        </span>
      </span>
    </a>
  `;

  const techVisual =
    technology.visual === 'image' && technology.image
      ? `
        <div class="map-visual">

          <img
            src="${url(technology.image, true)}"
            alt="${text(technology.imageAlt)}"
            loading="lazy"
          >

          <span class="mono">
            ${text(technology.caption)}
          </span>

        </div>
      `
      : document.querySelector('#map-template').innerHTML;

  const root = document.querySelector('#site');

  const socialLinks = (footer.socials || [])
    .map(item => `
      <a
        href="${url(item.href)}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${text(item.label)} (opens in a new tab)"
      >
        ${text(item.label)} ${arrow}
      </a>
    `)
    .join('');


  // ---------------------------------------------------------------------------
  // Site Layout
  // ---------------------------------------------------------------------------

  root.innerHTML = `

    <!-- Header -->

    <header class="header">

      ${brandMarkup}

      <nav
        class="navigation"
        id="navigation"
        aria-label="Main navigation"
      >
        ${site.navigation
          .map(item => `
            <a href="${url(item.href)}">
              ${text(item.label)}
            </a>
          `)
          .join('')}
      </nav>

      ${link('Let’s talk', '#contact', 'header-contact')}

      <button
        class="menu-toggle"
        aria-controls="navigation"
        aria-expanded="false"
        aria-label="Open navigation"
      >
        <span></span>
        <span></span>
      </button>

      <div class="reading-progress" aria-hidden="true"></div>

    </header>


    <!-- Main Content -->

    <main id="main">

      <!-- Hero Section -->

      <section
        class="hero"
        id="home"
        aria-labelledby="hero-title"
      >

        <div class="hero-background" aria-hidden="true">

          <img src="${url(hero.image, true)}" alt="">

          <div class="hero-grid"></div>

        </div>

        <div class="hero-top mono">

          <span>
            <i class="status-dot"></i>
            ${text(hero.category)}
          </span>

          <span>
            ${text(hero.credit)}
          </span>

        </div>

        <div class="hero-center">

          <p class="hero-eyebrow mono">
            ${text(hero.eyebrow)}
          </p>

          <h1 id="hero-title">

            <span class="hero-rom">
              ${text(hero.wordmark)}
            </span>

            <span class="hero-dynamics">
              ${text(hero.submark)}
            </span>

          </h1>

          <p class="hero-tagline">
            ${text(hero.tagline)}<br>

            <span>
              ${text(hero.subtitle)}
            </span>
          </p>

          ${link(hero.cta, hero.ctaHref)}

        </div>

        <div class="hero-bottom">

          <span class="mono">
            ${text(hero.footerLine1)}<br>
            ${text(hero.footerLine2)}
          </span>

          <a class="scroll-cue mono" href="#vision">
            SCROLL TO DISCOVER
            <span aria-hidden="true">↓</span>
          </a>

          <button class="motion-toggle mono" aria-pressed="false">
            Pause motion
            <span aria-hidden="true">Ⅱ</span>
          </button>

        </div>

      </section>


      <!-- Vision Section -->

      <section
        class="section light"
        id="vision"
        aria-label="${text(vision.label)}"
      >

        ${sectionLabel('01', vision.label)}

        <div class="two-column reveal">

          ${heading(vision)}

          <div class="section-story">
            ${paragraphs(vision.paragraphs)}
          </div>

        </div>

        <div class="principles reveal">

          ${vision.features
            .map((item, index) => `
              <article>

                <div class="card-top mono">

                  ${indexLabel(index)} /

                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    ${icons[index % icons.length]}
                  </svg>

                </div>

                <h3>
                  ${text(item.title)}
                </h3>

                <p>
                  ${text(item.description)}
                </p>

              </article>
            `)
            .join('')}

        </div>

      </section>


      <!-- Products Section -->

      <section
        class="section robots"
        id="products"
        aria-label="${text(products.label)}"
      >

        ${sectionLabel('02', products.label, products.eyebrow)}

        <div class="two-column reveal">

          ${heading(products)}

          <p class="section-story">
            ${text(products.description)}
          </p>

        </div>

        ${products.items
          .map(item => `
            <article class="robot-showcase reveal">

              <div class="robot-visual">

                <span class="mono visual-label">
                  ${text(item.label)}
                </span>

                <img
                  src="${url(item.image, true)}"
                  width="1000"
                  height="700"
                  alt="${text(item.imageAlt)}"
                  loading="lazy"
                >

                <span class="mono concept-label">
                  ${text(item.imageCaption)}
                </span>

                <span class="visual-cross" aria-hidden="true">
                  +
                </span>

              </div>

              <div class="robot-info">

                <p class="mono red">
                  ${text(item.category)}
                </p>

                <h3>
                  ${text(item.name)}
                </h3>

                <p>
                  ${text(item.description)}
                </p>

                <dl>

                  ${item.details
                    .map(detail => `
                      <div>

                        <dt>
                          ${text(detail.label)}
                        </dt>

                        <dd>
                          ${text(detail.value)}
                        </dd>

                      </div>
                    `)
                    .join('')}

                </dl>

                ${link(item.cta, item.ctaHref)}

              </div>

            </article>
          `)
          .join('')}

        <div class="application-grid reveal">

          ${products.applications
            .map(item => `
              <article>

                <span class="mono">
                  ${text(item.label)}
                </span>

                <h3>
                  ${text(item.title)}
                </h3>

                <p>
                  ${text(item.description)}
                </p>

              </article>
            `)
            .join('')}

        </div>

      </section>


      <!-- Technology Section -->

      <section
        class="section light technology"
        id="technology"
        aria-label="${text(technology.label)}"
      >

        ${sectionLabel('03', technology.label)}

        <div class="two-column reveal">

          ${heading(technology)}

          <p class="section-story">
            ${text(technology.description)}
          </p>

        </div>

        <div class="technology-layout reveal">

          ${techVisual}

          <div class="technology-list">

            ${technology.items
              .map((item, index) => `
                <article>

                  <span class="mono">
                    ${indexLabel(index)}
                  </span>

                  <div>

                    <h3>
                      ${text(item.title)}
                    </h3>

                    <p>
                      ${text(item.description)}
                    </p>

                  </div>

                  <span aria-hidden="true">
                    ↗
                  </span>

                </article>
              `)
              .join('')}

          </div>

        </div>

      </section>


      <!-- Team Section -->

      ${teamSection(site.team)}


      <!-- About Section -->

      <section
        class="section light about"
        id="about"
        aria-label="${text(about.label)}"
      >

        ${sectionLabel(site.team ? '05' : '04', about.label)}

        <div class="two-column reveal">

          ${heading(about)}

          <div class="section-story">

            ${paragraphs(about.paragraphs)}

            ${link(about.cta, about.ctaHref)}

          </div>

        </div>

        <div class="about-strip mono reveal">

          ${about.values
            .map(value => `
              <span>${text(value)}</span>
            `)
            .join('<span aria-hidden="true">+</span>')}

        </div>

      </section>

      <!-- Partners Section -->

      ${partnerSection(site.partners)}


      <!-- Contact Section -->

      <section
        class="section contact"
        id="contact"
        aria-label="${text(contact.label)}"
      >

        ${sectionLabel('07', contact.label)}

        <div class="two-column reveal">

          <h2>

            ${text(contact.heading)}<br>

            ${text(contact.headingLine2)}

            <span class="red">
              ${text(contact.headingAccent)}
            </span>

          </h2>

          <div class="contact-copy">

            <p>
              ${text(contact.description)}
            </p>

            ${
              contact.email
                ? link(
                    contact.email,
                    'mailto:' + contact.email,
                    'contact-email'
                  )
                : ''
            }

            ${
              contact.phone
                ? `
                  <a
                    class="phone"
                    href="${url(
                      'tel:' + contact.phone.replace(/[^+\d]/g, '')
                    )}"
                  >
                    ${text(contact.phone)}
                  </a>
                `
                : ''
            }

            <span class="mono">
              ${text(contact.location)}
            </span>

          </div>

        </div>

      </section>

    </main>


    <!-- Footer -->

    <footer>

      <div class="footer-top">

        ${brandMarkup}

        <a class="back-top mono" href="#home">
          BACK TO TOP
          <span aria-hidden="true">↑</span>
        </a>

      </div>

      ${
        socialLinks
          ? `
            <nav class="footer-socials" aria-label="Social links">
              ${socialLinks}
            </nav>
          `
          : ''
      }

      <div class="footer-bottom mono">

        <span>
          © ${new Date().getFullYear()} ${text(footer.copyright)}
        </span>

        <span>
          ${text(footer.tagline)}
        </span>

        <a href="${url(brand.website)}">
          ${text(brand.websiteLabel)}
        </a>

      </div>

    </footer>

  `;


  // ---------------------------------------------------------------------------
  // Post-Rendering Setup
  // ---------------------------------------------------------------------------

  if (technology.visual !== 'image' || !technology.image) {
    root.querySelector('.map-visual>.mono').textContent =
      technology.caption;
  }

  root.removeAttribute('aria-busy');

  setupInteractions();
}


// -----------------------------------------------------------------------------
// Interactions
// -----------------------------------------------------------------------------

function setupInteractions() {
  // ---------------------------------------------------------------------------
  // Mobile Navigation
  // ---------------------------------------------------------------------------

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navigation');

  const closeMenu = () => {
    nav.classList.remove('open');

    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  };

  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';

    nav.classList.toggle('open', open);

    menu.setAttribute('aria-expanded', String(open));

    menu.setAttribute(
      'aria-label',
      open ? 'Close navigation' : 'Open navigation'
    );
  });

  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      menu.focus();
    }
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.header')) {
      closeMenu();
    }
  });

  window.matchMedia('(min-width:761px)')
    .addEventListener('change', event => {
      if (event.matches) {
        closeMenu();
      }
    });


  // ---------------------------------------------------------------------------
  // Scroll Reveal Animations
  // ---------------------------------------------------------------------------

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!reduced.matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');

    const reveal = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          reveal.unobserve(entry.target);
        }
      }),
      { threshold: .08 }
    );

    document.querySelectorAll('.reveal').forEach(element => {
      reveal.observe(element);
    });
  }


  // ---------------------------------------------------------------------------
  // Active Navigation Tracking
  // ---------------------------------------------------------------------------

  if ('IntersectionObserver' in window) {
    const sections = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        nav.querySelectorAll('a').forEach(a => {
          if (a.getAttribute('href') === '#' + entry.target.id) {
            a.setAttribute('aria-current', 'location');
          } else {
            a.removeAttribute('aria-current');
          }
        });
      }),
      { rootMargin: '-15% 0px -55% 0px' }
    );

    document.querySelectorAll('main>section').forEach(section => {
      sections.observe(section);
    });
  }


  // ---------------------------------------------------------------------------
  // Header Scroll Progress
  // ---------------------------------------------------------------------------

  const header = document.querySelector('.header');

  let scheduled = false;

  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;

    header.style.setProperty(
      '--progress',
      max > 0
        ? Math.min(1, Math.max(0, scrollY / max))
        : 0
    );

    header.classList.toggle('scrolled', scrollY > 25);

    scheduled = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updateScroll);
      }
    },
    { passive: true }
  );

  updateScroll();


  // ---------------------------------------------------------------------------
  // Motion Toggle
  // ---------------------------------------------------------------------------

  const motion = document.querySelector('.motion-toggle');

  motion.addEventListener('click', () => {
    const paused = document.documentElement.classList.toggle('motion-paused');

    motion.setAttribute('aria-pressed', String(paused));

    motion.innerHTML = `
      ${paused ? 'Resume motion' : 'Pause motion'}
      <span aria-hidden="true">
        ${paused ? '▷' : 'Ⅱ'}
      </span>
    `;
  });


  // ---------------------------------------------------------------------------
  // Dynamic Wordmark Sizing
  // ---------------------------------------------------------------------------

  // Fit arbitrary brand names, including longer product/company names.

  const fitWordmark = () => {
    document.querySelectorAll('.hero-rom, .hero-dynamics').forEach(element => {
      element.style.fontSize = '';

      const available =
        document.querySelector('.hero-center').clientWidth * .94;

      const width = element.getBoundingClientRect().width;

      if (width > available) {
        element.style.fontSize = `${
          parseFloat(getComputedStyle(element).fontSize) * available / width
        }px`;
      }
    });
  };

  document.fonts.ready.then(fitWordmark);

  window.addEventListener('resize', fitWordmark);


  // ---------------------------------------------------------------------------
  // Direct Section Navigation
  // ---------------------------------------------------------------------------

  // Honor a direct section URL after rendering the content.

  if (location.hash) {
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: 'instant' });
  }
}


// -----------------------------------------------------------------------------
// Application Initialization
// -----------------------------------------------------------------------------

try {
  if (!window.SITE_DATA) {
    throw new Error('Missing data/site.js content');
  }

  render(window.SITE_DATA);

} catch (error) {
  console.error('Unable to load site content:', error);

  const root = document.querySelector('#site');

  root.removeAttribute('aria-busy');

  root.innerHTML = `
    <main class="load-error">

      <h1>
        Unable to load this page.
      </h1>

      <p>
        Please refresh and try again. If you maintain this site,
        check that data/site.js is included and contains a valid
        window.SITE_DATA object.
      </p>

      <a class="text-link" href="">
        Try again ↗
      </a>

    </main>
  `;
}
