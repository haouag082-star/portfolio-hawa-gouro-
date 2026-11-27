(function () {
  "use strict";

  var contentData = window.PORTFOLIO_CONTENT;
  var galleryData = window.PORTFOLIO_GALLERY;
  var projectsData = window.PORTFOLIO_PROJECTS;

  if (!contentData) return;

  var state = {
    lang: resolveInitialLang(),
    activeCategory: "all",
    displayableGallery: [],
    lightboxItems: [],
    lightboxIndex: 0,
    lastFocused: null
  };

  function resolveInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var urlLang = params.get("lang");
      if (urlLang === "fr" || urlLang === "en") return urlLang;
    } catch (_) {}

    try {
      var saved = window.localStorage.getItem("portfolio_lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) {}

    return "fr";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem("portfolio_lang", lang);
    } catch (_) {}
  }

  function isNonEmpty(val) {
    return typeof val === "string" && val.trim().length > 0;
  }

  function isGalleryItemDisplayable(item) {
    if (!item || item.visible !== true) return false;
    if (!isNonEmpty(item.src)) return false;
    if (item.people_identifiable && item.consent !== true) return false;
    if (item.type === "document" && item.public !== true) return false;
    return true;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function setText(id, text) {
    var node = document.getElementById(id);
    if (node) node.textContent = text || "";
  }

  function getFocusable(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function trapKeydown(event, container, onClose) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;

    var focusables = getFocusable(container);
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function renderAll() {
    var lang = state.lang;
    var t = contentData.i18n[lang];

    document.documentElement.lang = lang;
    document.title = t.seo.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.seo.description);

    state.displayableGallery = (galleryData && Array.isArray(galleryData.items))
      ? galleryData.items.filter(isGalleryItemDisplayable)
      : [];
    var hasGallery = state.displayableGallery.length > 0;

    renderNavigation(t, hasGallery);
    renderHero(t, hasGallery);
    renderAbout(t);
    renderSkills(t);
    renderExperiences(t);
    renderGallery(t, hasGallery);
    renderProjects(t);
    renderCertifications(t);
    renderContact(t);
    renderFooter(t, hasGallery);
    updateLangButtons();
    setupScrollObservers();
  }

  function updateLangButtons() {
    var buttons = document.querySelectorAll(".lang-btn");
    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === state.lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderNavigation(t, hasGallery) {
    setText("skip-link", t.skipLink);
    setText("nav-brand", t.nav.brand);
    setText("mobile-brand", t.nav.brand);
    setText("nav-contact-btn", t.nav.contactBtn);
    setText("mobile-contact-btn", t.nav.contactBtn);

    var langGroup = document.getElementById("lang-switch-group");
    if (langGroup) langGroup.setAttribute("aria-label", t.nav.langLabel);
    var mobileLangGroup = document.getElementById("mobile-lang-switch");
    if (mobileLangGroup) mobileLangGroup.setAttribute("aria-label", t.nav.langLabel);

    var burgerBtn = document.getElementById("burger-btn");
    if (burgerBtn) burgerBtn.setAttribute("aria-label", t.nav.menuOpen);
    var closeBtn = document.getElementById("mobile-close-btn");
    if (closeBtn) closeBtn.setAttribute("aria-label", t.nav.menuClose);

    var navList = document.getElementById("nav-list");
    var mobileNavList = document.getElementById("mobile-nav-list");
    if (!navList || !mobileNavList) return;

    navList.innerHTML = "";
    mobileNavList.innerHTML = "";

    t.nav.links.forEach(function (item) {
      if (item.requiresGallery && !hasGallery) return;

      var li = el("li");
      var a = el("a", "nav-link", item.label);
      a.href = "#" + item.id;
      a.setAttribute("data-section-link", item.id);
      li.appendChild(a);
      navList.appendChild(li);

      var mLi = el("li");
      var mA = el("a", "mobile-nav-link", item.label);
      mA.href = "#" + item.id;
      mA.addEventListener("click", closeMobileMenu);
      mLi.appendChild(mA);
      mobileNavList.appendChild(mLi);
    });
  }

  function renderHero(t, hasGallery) {
    setText("hero-title", t.hero.title);
    setText("hero-subtitle", t.hero.subtitle);
    setText("hero-tagline", t.hero.tagline);
    setText("hero-secondary-cta", t.hero.secondaryCta);

    var primaryBtn = document.getElementById("hero-primary-cta");
    if (primaryBtn) {
      if (hasGallery) {
        primaryBtn.hidden = false;
        primaryBtn.textContent = t.hero.primaryCta;
      } else {
        primaryBtn.hidden = true;
      }
    }

    var img = document.getElementById("hero-portrait-img");
    var fallback = document.getElementById("hero-portrait-fallback");
    var profile = contentData.profile;

    if (img && fallback) {
      if (profile && isNonEmpty(profile.image)) {
        img.src = profile.image;
        img.alt = profile.alt[state.lang] || t.hero.title;
        img.width = profile.width || 960;
        img.height = profile.height || 1280;
        img.hidden = false;
        fallback.hidden = true;
        img.onerror = function () {
          img.hidden = true;
          fallback.hidden = false;
        };
      } else {
        img.hidden = true;
        fallback.hidden = false;
      }
    }
  }

  function renderAbout(t) {
    setText("about-label", t.about.label);
    setText("about-title", t.about.title);
    setText("about-paragraph", t.about.paragraph);
    setText("about-education-heading", t.about.educationHeading);
    setText("about-education", t.about.education);
    setText("about-languages-heading", t.about.languagesHeading);
    setText("about-giant-word", t.about.giantWord);

    var langsList = document.getElementById("about-languages");
    if (!langsList) return;
    langsList.innerHTML = "";
    t.about.languages.forEach(function (langName) {
      langsList.appendChild(el("li", "about-language-tag", langName));
    });
  }

  function renderSkills(t) {
    setText("skills-label", t.skills.label);
    setText("skills-title", t.skills.title);
    setText("skills-tools-label", t.skills.toolsLabel);
    setText("skills-tools-value", t.skills.tools);

    var list = document.getElementById("skills-list");
    if (!list) return;
    list.innerHTML = "";

    t.skills.items.forEach(function (skill, idx) {
      var item = el("article", "accordion-item");
      var header = el("div", "accordion-header");
      var num = el("span", "accordion-num", skill.num);
      var title = el("h3", "accordion-title", skill.title);

      var btn = el("button", "accordion-toggle", t.skills.detailsOpen);
      btn.type = "button";
      var panelId = "skill-panel-" + idx;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", panelId);

      var panel = el("div", "accordion-panel");
      panel.id = panelId;
      panel.hidden = true;

      var ul = el("ul", "accordion-bullets");
      skill.bullets.forEach(function (b) {
        ul.appendChild(el("li", "", b));
      });
      panel.appendChild(ul);

      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", expanded ? "false" : "true");
        btn.textContent = expanded ? t.skills.detailsOpen : t.skills.detailsClose;
        panel.hidden = expanded;
      });

      header.appendChild(num);
      header.appendChild(title);
      header.appendChild(btn);
      item.appendChild(header);
      item.appendChild(panel);
      list.appendChild(item);
    });
  }

  function renderExperiences(t) {
    setText("experiences-label", t.experiences.label);
    setText("experiences-title", t.experiences.title);

    var container = document.getElementById("experiences-list");
    if (!container) return;
    container.innerHTML = "";

    t.experiences.items.forEach(function (exp) {
      var card = el("article", "exp-card");
      card.appendChild(el("h3", "exp-org", exp.organization));

      var rolesWrap = el("div", "exp-roles");
      exp.roles.forEach(function (role) {
        var roleEl = el("div", "exp-role");
        var header = el("div", "exp-role-header");
        header.appendChild(el("h4", "exp-role-title", role.title));

        var meta = el("div", "exp-role-meta");
        if (isNonEmpty(role.period)) {
          meta.appendChild(el("span", "exp-role-period", role.period));
        }
        if (isNonEmpty(role.type)) {
          meta.appendChild(el("span", "exp-role-type", role.type));
        }
        header.appendChild(meta);
        roleEl.appendChild(header);

        if (Array.isArray(role.bullets) && role.bullets.length) {
          var ul = el("ul", "exp-bullets");
          role.bullets.forEach(function (b) {
            if (isNonEmpty(b)) ul.appendChild(el("li", "", b));
          });
          roleEl.appendChild(ul);
        }
        rolesWrap.appendChild(roleEl);
      });

      card.appendChild(rolesWrap);
      container.appendChild(card);
    });
  }

  function getCategoryLabel(catKey) {
    if (!galleryData || !Array.isArray(galleryData.categories)) return catKey;
    var found = galleryData.categories.find(function (c) { return c.key === catKey; });
    if (!found) return catKey;
    return state.lang === "en" ? found.label_en : found.label_fr;
  }

  function renderGallery(t, hasGallery) {
    var section = document.getElementById("realisations");
    if (!section) return;

    if (!hasGallery) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    setText("realizations-label", t.realizations.label);
    setText("realizations-title", t.realizations.title);

    var usedKeys = {};
    state.displayableGallery.forEach(function (item) {
      if (isNonEmpty(item.category)) usedKeys[item.category] = true;
    });

    if (state.activeCategory !== "all" && !usedKeys[state.activeCategory]) {
      state.activeCategory = "all";
    }

    var filtersEl = document.getElementById("gallery-filters");
    var gridEl = document.getElementById("gallery-grid");
    if (!filtersEl || !gridEl) return;

    filtersEl.innerHTML = "";
    var allBtn = el("button", "filter-pill" + (state.activeCategory === "all" ? " is-active" : ""), t.realizations.allFilter);
    allBtn.type = "button";
    allBtn.addEventListener("click", function () {
      state.activeCategory = "all";
      renderGallery(t, true);
    });
    filtersEl.appendChild(allBtn);

    galleryData.categories.forEach(function (cat) {
      if (!usedKeys[cat.key]) return;
      var label = state.lang === "en" ? cat.label_en : cat.label_fr;
      var btn = el("button", "filter-pill" + (state.activeCategory === cat.key ? " is-active" : ""), label);
      btn.type = "button";
      btn.addEventListener("click", function () {
        state.activeCategory = cat.key;
        renderGallery(t, true);
      });
      filtersEl.appendChild(btn);
    });

    var filtered = state.activeCategory === "all"
      ? state.displayableGallery
      : state.displayableGallery.filter(function (i) { return i.category === state.activeCategory; });

    state.lightboxItems = filtered;
    gridEl.innerHTML = "";

    filtered.forEach(function (item, index) {
      var wrap = el("div", "gallery-item");
      var card = el("button", "gallery-card" + (item.type === "document" ? " redacted" : ""));
      card.type = "button";

      var caption = state.lang === "en" ? item.caption_en : item.caption_fr;
      var altText = state.lang === "en" ? item.alt_en : item.alt_fr;
      if (!isNonEmpty(altText)) altText = isNonEmpty(caption) ? caption : getCategoryLabel(item.category);

      var img = el("img", "gallery-thumb");
      img.src = item.src;
      img.alt = altText;
      img.loading = "lazy";
      img.decoding = "async";
      if (item.width && item.height) {
        img.width = item.width;
        img.height = item.height;
      }
      card.appendChild(img);

      if (isNonEmpty(caption)) {
        card.appendChild(el("p", "gallery-caption", caption));
      }

      card.addEventListener("click", function () {
        openLightbox(index, card);
      });

      wrap.appendChild(card);
      gridEl.appendChild(wrap);
    });
  }

  function renderProjects(t) {
    setText("projects-label", t.projects.label);
    setText("projects-title", t.projects.title);
    setText("projects-subtitle", t.projects.subtitle);

    var grid = document.getElementById("projects-grid");
    var section = document.getElementById("projets");
    if (!grid || !section) return;

    var items = (projectsData && Array.isArray(projectsData.items))
      ? projectsData.items.filter(function (p) { return p && p.visible === true; })
      : [];

    if (!items.length) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    grid.innerHTML = "";

    items.forEach(function (proj) {
      var title = state.lang === "en" ? proj.title_en : proj.title_fr;
      if (!isNonEmpty(title)) return;

      var hasDetails = isNonEmpty(proj.context) || isNonEmpty(proj.role) ||
        isNonEmpty(proj.description) || (Array.isArray(proj.tools) && proj.tools.length > 0) ||
        isNonEmpty(proj.deliverable);

      var card = el("article", "project-card" + (hasDetails ? " project-card--interactive" : ""));
      var top = el("div", "project-card-top");

      if (isNonEmpty(proj.image)) {
        var img = el("img", "project-media-thumb");
        img.src = proj.image;
        img.alt = title;
        img.loading = "lazy";
        top.appendChild(img);
      }

      if (isNonEmpty(proj.period)) {
        top.appendChild(el("p", "project-period", proj.period));
      }

      top.appendChild(el("h3", "project-title", title));

      if (isNonEmpty(proj.description)) {
        top.appendChild(el("p", "project-excerpt", proj.description));
      }

      card.appendChild(top);

      if (isNonEmpty(proj.video)) {
        var videoWrap = el("div", "project-video-wrap");
        if (/\.(mp4|webm|ogg)$/i.test(proj.video)) {
          var video = document.createElement("video");
          video.controls = true;
          video.preload = "metadata";
          video.src = proj.video;
          videoWrap.appendChild(video);
        } else {
          var vLink = el("a", "btn btn-navy", t.projects.viewProject);
          vLink.href = proj.video;
          vLink.target = "_blank";
          vLink.rel = "noopener noreferrer";
          videoWrap.appendChild(vLink);
        }
        card.appendChild(videoWrap);
      }

      if (hasDetails || isNonEmpty(proj.link)) {
        var actions = el("div", "project-actions");
        if (hasDetails) {
          var detailBtn = el("button", "btn btn-navy", t.projects.openDetails);
          detailBtn.type = "button";
          detailBtn.addEventListener("click", function () {
            openProjectModal(proj, t, detailBtn);
          });
          actions.appendChild(detailBtn);
        }
        if (isNonEmpty(proj.link)) {
          var linkBtn = el("a", "btn btn-navy", t.projects.viewProject);
          linkBtn.href = proj.link;
          linkBtn.target = "_blank";
          linkBtn.rel = "noopener noreferrer";
          actions.appendChild(linkBtn);
        }
        card.appendChild(actions);
      }

      grid.appendChild(card);
    });
  }

  function renderCertifications(t) {
    setText("certifications-label", t.certifications.label);
    setText("certifications-title", t.certifications.title);
    setText("certifications-subtitle", t.certifications.subtitle);

    var container = document.getElementById("certifications-groups");
    if (!container || !contentData.certifications) return;
    container.innerHTML = "";

    var showDates = contentData.certifications.showDates === true;

    contentData.certifications.groups.forEach(function (group) {
      var visibleItems = (group.items || []).filter(function (c) { return c && c.visible === true; });
      if (!visibleItems.length) return;

      var groupEl = el("div", "cert-group");
      var header = el("div", "cert-group-header");
      header.appendChild(el("h3", "cert-group-title", state.lang === "en" ? group.title_en : group.title_fr));
      var sub = state.lang === "en" ? group.subtitle_en : group.subtitle_fr;
      if (isNonEmpty(sub)) {
        header.appendChild(el("p", "cert-group-subtitle", sub));
      }
      groupEl.appendChild(header);

      if (group.displayMode === "grid") {
        var grid = el("div", "cert-badges-grid");
        visibleItems.forEach(function (cert) {
          var card = el("button", "badge-card");
          card.type = "button";
          card.setAttribute("aria-label", t.certifications.inspectLabel + " : " + cert.title);

          if (isNonEmpty(cert.image)) {
            var img = el("img", "badge-img");
            img.src = cert.image;
            img.alt = cert.title;
            img.width = 160;
            img.height = 160;
            img.loading = "lazy";
            img.decoding = "async";
            card.appendChild(img);
          }

          card.appendChild(el("span", "badge-title", cert.title));

          if (showDates && isNonEmpty(cert.date)) {
            card.appendChild(el("span", "badge-date", cert.date));
          }

          card.addEventListener("click", function () {
            openBadgeModal(cert, t, showDates, card);
          });

          grid.appendChild(card);
        });
        groupEl.appendChild(grid);
      } else {
        var list = el("div", "cert-text-list");
        visibleItems.forEach(function (cert) {
          var row = el("article", "cert-text-card");
          row.appendChild(el("h4", "cert-text-title", cert.title));

          var metaParts = [];
          if (isNonEmpty(cert.issuer)) metaParts.push(cert.issuer);
          if (showDates && isNonEmpty(cert.date)) metaParts.push(cert.date);
          if (metaParts.length) {
            row.appendChild(el("span", "cert-text-meta", metaParts.join(" — ")));
          }

          if (isNonEmpty(cert.file) && cert.public === true) {
            var dl = el("a", "btn btn-gold-outline", t.certifications.downloadLabel);
            dl.href = cert.file;
            dl.setAttribute("download", "");
            row.appendChild(dl);
          }
          list.appendChild(row);
        });
        groupEl.appendChild(list);
      }

      container.appendChild(groupEl);
    });
  }

  function renderContact(t) {
    setText("contact-label", t.contact.label);
    setText("contact-heading", t.contact.heading);

    var details = document.getElementById("contact-details");
    if (details) {
      details.innerHTML = "";

      var emailWrap = el("div", "contact-detail-item");
      emailWrap.appendChild(el("dt", "", t.contact.emailLabel));
      var emailDd = el("dd");
      var emailLink = el("a", "", contentData.meta.email);
      emailLink.href = "mailto:" + contentData.meta.email;
      emailDd.appendChild(emailLink);
      emailWrap.appendChild(emailDd);
      details.appendChild(emailWrap);

      var liWrap = el("div", "contact-detail-item");
      liWrap.appendChild(el("dt", "", t.contact.linkedinLabel));
      var liDd = el("dd");
      var liLink = el("a", "", t.contact.linkedinText);
      liLink.href = contentData.meta.linkedin;
      liLink.target = "_blank";
      liLink.rel = "noopener noreferrer";
      liDd.appendChild(liLink);
      liWrap.appendChild(liDd);
      details.appendChild(liWrap);

      var locWrap = el("div", "contact-detail-item");
      locWrap.appendChild(el("dt", "", t.contact.locationLabel));
      locWrap.appendChild(el("dd", "", contentData.meta.location[state.lang]));
      details.appendChild(locWrap);
    }

    var cvWrap = document.getElementById("contact-cv-wrap");
    var cvBtn = document.getElementById("contact-cv-btn");
    if (cvWrap && cvBtn) {
      if (isNonEmpty(contentData.meta.cvFile)) {
        cvWrap.hidden = false;
        cvBtn.href = contentData.meta.cvFile;
        cvBtn.textContent = t.contact.cvButton;
      } else {
        cvWrap.hidden = true;
      }
    }

    setText("form-name-label", t.contact.form.nameLabel);
    setText("form-email-label", t.contact.form.emailLabel);
    setText("form-message-label", t.contact.form.messageLabel);
    setText("form-submit-btn", t.contact.form.submit);

    var nameInput = document.getElementById("contact-name");
    var emailInput = document.getElementById("contact-email");
    var msgInput = document.getElementById("contact-message");
    if (nameInput) nameInput.placeholder = t.contact.form.namePlaceholder;
    if (emailInput) emailInput.placeholder = t.contact.form.emailPlaceholder;
    if (msgInput) msgInput.placeholder = t.contact.form.messagePlaceholder;
  }

  function renderFooter(t, hasGallery) {
    setText("footer-brand", t.nav.brand);
    setText("footer-slogan", t.footer.slogan);
    setText("footer-copyright", t.footer.copyright);

    var linksEl = document.getElementById("footer-links");
    if (linksEl) {
      linksEl.innerHTML = "";
      t.nav.links.forEach(function (item) {
        if (item.requiresGallery && !hasGallery) return;
        var li = el("li");
        var a = el("a", "", item.label);
        a.href = "#" + item.id;
        li.appendChild(a);
        linksEl.appendChild(li);
      });
    }

    var socialEl = document.getElementById("footer-social");
    if (socialEl) {
      socialEl.innerHTML = "";

      var mailA = el("a", "social-icon-link");
      mailA.href = "mailto:" + contentData.meta.email;
      mailA.setAttribute("aria-label", t.contact.emailLabel);
      mailA.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
      socialEl.appendChild(mailA);

      var liA = el("a", "social-icon-link");
      liA.href = contentData.meta.linkedin;
      liA.target = "_blank";
      liA.rel = "noopener noreferrer";
      liA.setAttribute("aria-label", t.contact.linkedinLabel);
      liA.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>';
      socialEl.appendChild(liA);
    }
  }

  /* ========================================================================
     MODALES & LIGHTBOX
     ======================================================================== */

  function openLightbox(index, triggerEl) {
    var lb = document.getElementById("lightbox");
    if (!lb || !state.lightboxItems.length) return;
    state.lightboxIndex = index;
    state.lastFocused = triggerEl || document.activeElement;
    updateLightboxContent();
    lb.hidden = false;
    document.getElementById("lightbox-close").focus();
  }

  function updateLightboxContent() {
    var item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    var t = contentData.i18n[state.lang];
    var caption = state.lang === "en" ? item.caption_en : item.caption_fr;
    var altText = state.lang === "en" ? item.alt_en : item.alt_fr;
    var catLabel = getCategoryLabel(item.category);

    setText("lightbox-category", item.type === "document" ? catLabel + " · " + t.realizations.documentBadge : catLabel);
    setText("lightbox-caption", isNonEmpty(caption) ? caption : "");

    var img = document.getElementById("lightbox-img");
    if (img) {
      img.src = item.src;
      img.alt = isNonEmpty(altText) ? altText : (isNonEmpty(caption) ? caption : catLabel);
    }

    document.getElementById("lightbox-close").setAttribute("aria-label", t.realizations.closeLightbox);
    document.getElementById("lightbox-prev").setAttribute("aria-label", t.realizations.prevItem);
    document.getElementById("lightbox-next").setAttribute("aria-label", t.realizations.nextItem);
  }

  function closeLightbox() {
    var lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function openBadgeModal(cert, t, showDates, triggerEl) {
    var modal = document.getElementById("detail-modal");
    var body = document.getElementById("detail-modal-body");
    if (!modal || !body) return;

    state.lastFocused = triggerEl || document.activeElement;
    setText("detail-modal-title", cert.title);
    document.getElementById("detail-modal-close").setAttribute("aria-label", t.certifications.closeModal);
    body.innerHTML = "";

    if (isNonEmpty(cert.image)) {
      var preview = el("div", "detail-badge-preview");
      var img = el("img");
      img.src = cert.image;
      img.alt = cert.title;
      preview.appendChild(img);
      body.appendChild(preview);
    }

    var dl = el("dl", "detail-meta-list");
    var rows = [
      [t.certifications.issuerLabel, cert.issuer],
      [t.certifications.programLabel, cert.program],
      [t.certifications.sessionLabel, cert.session],
      [t.certifications.dateLabel, showDates ? cert.date : ""]
    ];
    rows.forEach(function (pair) {
      if (!isNonEmpty(pair[1])) return;
      var wrap = el("div", "detail-meta-row");
      wrap.appendChild(el("dt", "", pair[0]));
      wrap.appendChild(el("dd", "", pair[1]));
      dl.appendChild(wrap);
    });
    body.appendChild(dl);

    if (isNonEmpty(cert.file) && cert.public === true) {
      var dlBtn = el("a", "btn btn-white", t.certifications.downloadLabel);
      dlBtn.href = cert.file;
      dlBtn.setAttribute("download", "");
      body.appendChild(dlBtn);
    }

    modal.hidden = false;
    document.getElementById("detail-modal-close").focus();
  }

  function openProjectModal(proj, t, triggerEl) {
    var modal = document.getElementById("detail-modal");
    var body = document.getElementById("detail-modal-body");
    if (!modal || !body) return;

    state.lastFocused = triggerEl || document.activeElement;
    var title = state.lang === "en" ? proj.title_en : proj.title_fr;
    setText("detail-modal-title", title);
    document.getElementById("detail-modal-close").setAttribute("aria-label", t.projects.closeDetails);
    body.innerHTML = "";

    var dl = el("dl", "detail-meta-list");
    var toolsText = Array.isArray(proj.tools) && proj.tools.length ? proj.tools.join(", ") : "";
    var rows = [
      [t.projects.fields.context, proj.context],
      [t.projects.fields.role, proj.role],
      [t.projects.fields.tools, toolsText],
      [t.projects.fields.deliverable, proj.deliverable]
    ];
    rows.forEach(function (pair) {
      if (!isNonEmpty(pair[1])) return;
      var wrap = el("div", "detail-meta-row");
      wrap.appendChild(el("dt", "", pair[0]));
      wrap.appendChild(el("dd", "", pair[1]));
      dl.appendChild(wrap);
    });
    if (dl.children.length) body.appendChild(dl);

    if (isNonEmpty(proj.link)) {
      var btn = el("a", "btn btn-white", t.projects.viewProject);
      btn.href = proj.link;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
      body.appendChild(btn);
    }

    modal.hidden = false;
    document.getElementById("detail-modal-close").focus();
  }

  function closeDetailModal() {
    var modal = document.getElementById("detail-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  /* ========================================================================
     MENU MOBILE
     ======================================================================== */

  function openMobileMenu() {
    var menu = document.getElementById("mobile-menu");
    var burger = document.getElementById("burger-btn");
    if (!menu || !burger) return;
    state.lastFocused = burger;
    menu.hidden = false;
    burger.setAttribute("aria-expanded", "true");
    document.getElementById("mobile-close-btn").focus();
  }

  function closeMobileMenu() {
    var menu = document.getElementById("mobile-menu");
    var burger = document.getElementById("burger-btn");
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    if (burger) {
      burger.setAttribute("aria-expanded", "false");
      burger.focus();
    }
  }

  /* ========================================================================
     FORMULAIRE DE CONTACT
     ======================================================================== */

  function setupContactForm() {
    var form = document.getElementById("contact-form");
    var statusEl = document.getElementById("form-status");
    if (!form || !statusEl) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var t = contentData.i18n[state.lang].contact.form;

      var honeypot = document.getElementById("contact-website").value;
      if (isNonEmpty(honeypot)) return;

      var name = document.getElementById("contact-name").value.trim();
      var email = document.getElementById("contact-email").value.trim();
      var message = document.getElementById("contact-message").value.trim();
      var emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !message) {
        statusEl.textContent = t.errorRequired;
        return;
      }

      var endpoint = contentData.meta.formEndpoint;
      if (!isNonEmpty(endpoint)) {
        var subject = encodeURIComponent("[Portfolio] " + name);
        var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
        window.location.href = "mailto:" + contentData.meta.email + "?subject=" + subject + "&body=" + body;
        statusEl.textContent = t.mailtoSuccess;
        form.reset();
        return;
      }

      var submitBtn = document.getElementById("form-submit-btn");
      submitBtn.disabled = true;
      submitBtn.textContent = t.sending;
      statusEl.textContent = "";

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: name, email: email, message: message })
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          statusEl.textContent = t.success;
          form.reset();
        })
        .catch(function () {
          statusEl.textContent = t.errorNetwork;
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = contentData.i18n[state.lang].contact.form.submit;
        });
    });
  }

  /* ========================================================================
     SCROLL REVEAL & NAVIGATION ACTIVE
     ======================================================================== */

  var revealObserver = null;
  var spyObserver = null;

  function setupScrollObservers() {
    if (revealObserver) revealObserver.disconnect();
    if (spyObserver) spyObserver.disconnect();

    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var revealTargets = document.querySelectorAll("main > section:not(#accueil)");

    function revealInView() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      revealTargets.forEach(function (sec) {
        if (sec.hidden) return;
        var rect = sec.getBoundingClientRect();
        if (rect.top < vh * 0.98) {
          sec.classList.add("is-visible");
          if (revealObserver) revealObserver.unobserve(sec);
        }
      });
    }

    if (!reducedMotion && "IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: "80px 0px 80px 0px" });

      revealTargets.forEach(function (sec) {
        if (!sec.hidden) {
          sec.classList.add("reveal-target");
          revealObserver.observe(sec);
        }
      });
      revealInView();
      if (!window.__portfolioRevealBound) {
        window.__portfolioRevealBound = true;
        window.addEventListener("scroll", revealInView, { passive: true });
        window.addEventListener("hashchange", function () {
          window.setTimeout(revealInView, 60);
        });
      }
    } else {
      revealTargets.forEach(function (sec) {
        sec.classList.remove("reveal-target");
        sec.classList.add("is-visible");
      });
    }

    if ("IntersectionObserver" in window) {
      var navLinks = document.querySelectorAll("[data-section-link]");
      spyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("data-section-link") === id);
          });
        });
      }, { rootMargin: "-35% 0px -55% 0px" });

      document.querySelectorAll("main > section[id]").forEach(function (sec) {
        if (!sec.hidden) spyObserver.observe(sec);
      });
    }
  }

  /* ========================================================================
     ÉVÉNEMENTS GLOBAUX
     ======================================================================== */

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextLang = btn.getAttribute("data-lang");
        if (nextLang !== "fr" && nextLang !== "en") return;
        if (nextLang === state.lang) return;
        state.lang = nextLang;
        saveLang(nextLang);
        renderAll();
      });
    });

    var burgerBtn = document.getElementById("burger-btn");
    var mobileClose = document.getElementById("mobile-close-btn");
    var mobileContact = document.getElementById("mobile-contact-btn");
    var mobileMenu = document.getElementById("mobile-menu");

    if (burgerBtn) burgerBtn.addEventListener("click", openMobileMenu);
    if (mobileClose) mobileClose.addEventListener("click", closeMobileMenu);
    if (mobileContact) mobileContact.addEventListener("click", closeMobileMenu);
    if (mobileMenu) {
      mobileMenu.addEventListener("keydown", function (e) {
        trapKeydown(e, mobileMenu, closeMobileMenu);
      });
    }

    var lb = document.getElementById("lightbox");
    var lbClose = document.getElementById("lightbox-close");
    var lbPrev = document.getElementById("lightbox-prev");
    var lbNext = document.getElementById("lightbox-next");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
        updateLightboxContent();
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
        updateLightboxContent();
      });
    }
    if (lb) {
      lb.addEventListener("click", function (e) {
        if (e.target === lb) closeLightbox();
      });
      lb.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") {
          state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
          updateLightboxContent();
          return;
        }
        if (e.key === "ArrowRight") {
          state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
          updateLightboxContent();
          return;
        }
        trapKeydown(e, lb, closeLightbox);
      });
    }

    var detailModal = document.getElementById("detail-modal");
    var detailClose = document.getElementById("detail-modal-close");
    if (detailClose) detailClose.addEventListener("click", closeDetailModal);
    if (detailModal) {
      detailModal.addEventListener("click", function (e) {
        if (e.target === detailModal) closeDetailModal();
      });
      detailModal.addEventListener("keydown", function (e) {
        trapKeydown(e, detailModal, closeDetailModal);
      });
    }

    setupContactForm();
  }

  bindEvents();
  renderAll();
})();
