(() => {
  "use strict";

  // Hide the loading screen after the page and its resources are ready.
  const pageLoader = document.getElementById("page-loader");
  let loaderDismissed = false;
  function dismissPageLoader() {
    if (!pageLoader || loaderDismissed) return;
    loaderDismissed = true;
    pageLoader.classList.add("is-hidden");
    window.setTimeout(() => pageLoader.remove(), 550);
  }
  function schedulePageLoaderDismissal() {
    window.setTimeout(dismissPageLoader, 420);
  }
  if (document.readyState === "complete") {
    schedulePageLoaderDismissal();
  } else {
    window.addEventListener("load", schedulePageLoaderDismissal, { once: true });
  }
  // Safety fallback: never leave the loading overlay on screen indefinitely.
  window.setTimeout(dismissPageLoader, 4000);

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("Portfolio data is missing. Check that data.js is loaded before script.js.");
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const validRoutes = ["home", "about", "skills", "projects", "journey", "contact"];
  function renderAbout() {
    const about = data.about || {};
    const lead = $("#about-lead");
    const paragraphs = $("#about-paragraphs");
    const facts = $("#about-facts");
    const focusList = $("#about-focus-list");

    if (lead) lead.textContent = about.lead || data.profile.aboutDescription || "Add your introduction in data.js.";

    if (paragraphs) {
      paragraphs.replaceChildren();
      (Array.isArray(about.paragraphs) ? about.paragraphs : []).forEach(text => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        paragraphs.append(paragraph);
      });
      if (!paragraphs.childElementCount) {
        const paragraph = document.createElement("p");
        paragraph.textContent = "Add more information about your background in data.js.";
        paragraphs.append(paragraph);
      }
    }

    if (facts) {
      facts.replaceChildren();
      (Array.isArray(about.highlights) ? about.highlights : []).forEach(item => {
        if (!item || !item.label || !item.value) return;
        const wrapper = document.createElement("div");
        wrapper.className = "about-fact";
        const term = document.createElement("dt");
        term.textContent = item.label;
        const description = document.createElement("dd");
        description.textContent = item.value;
        wrapper.append(term, description);
        facts.append(wrapper);
      });
    }

    if (focusList) {
      focusList.replaceChildren();
      (Array.isArray(about.focusAreas) ? about.focusAreas : []).forEach((area, index) => {
        const item = document.createElement("div");
        item.className = "focus-item";
        const number = document.createElement("span");
        number.textContent = String(index + 1).padStart(2, "0");
        const label = document.createElement("span");
        label.textContent = area;
        item.append(number, label);
        focusList.append(item);
      });
    }
  }

  function renderSkills() {
    const grid = $("#skills-grid");
    const count = $("#skills-count");
    if (!grid) return;
    grid.replaceChildren();

    const groups = Array.isArray(data.skillGroups) ? data.skillGroups : [];
    const totalSkills = groups.reduce((total, group) => total + (Array.isArray(group.skills) ? group.skills.length : 0), 0);
    if (count) count.textContent = `${totalSkills} TECHNOLOG${totalSkills === 1 ? "Y" : "IES"}`;

    groups.forEach((group, index) => {
      const card = document.createElement("article");
      card.className = "skill-group";

      const head = document.createElement("div");
      head.className = "skill-group__head";
      const number = document.createElement("span");
      number.className = "skill-group__number";
      number.textContent = `0${index + 1}`;
      head.append(number);

      const title = document.createElement("h3");
      title.textContent = group.category || "Skills";
      const description = document.createElement("p");
      description.className = "skill-group__description";
      description.textContent = group.description || "Technologies and tools in this area.";

      const tags = document.createElement("div");
      tags.className = "skill-tags";
      (Array.isArray(group.skills) ? group.skills : []).forEach(skillName => {
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = skillName;
        tags.append(tag);
      });

      const link = document.createElement("a");
      link.className = "skill-group__link";
      link.href = "#projects";
      link.append(document.createTextNode("Explore project work "));
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      link.append(arrow);

      card.append(head, title, description, tags, link);
      grid.append(card);
    });

    if (!groups.length) {
      const message = document.createElement("p");
      message.className = "skills-footnote";
      message.textContent = "Add skill groups to data.js to display your toolkit.";
      grid.append(message);
    }
  }

  function createImageFrame(src, alt, className, emptyLabel, compact = false) {
    const frame = document.createElement("div");
    frame.className = className;

    const placeholder = document.createElement("div");
    placeholder.className = `${className}__placeholder`;
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", emptyLabel);

    const placeholderMark = document.createElement("span");
    placeholderMark.className = `${className}__placeholder-mark`;
    placeholderMark.setAttribute("aria-hidden", "true");
    placeholderMark.textContent = compact ? "＋" : "▧";

    const placeholderText = document.createElement("span");
    placeholderText.className = `${className}__placeholder-text`;
    placeholderText.textContent = emptyLabel;
    placeholder.append(placeholderMark, placeholderText);

    if (typeof src === "string" && src.trim()) {
      const image = document.createElement("img");
      image.src = src.trim();
      image.alt = alt || "";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => {
        image.remove();
        frame.append(placeholder);
      }, { once: true });
      frame.append(image);
    } else {
      frame.append(placeholder);
    }

    return frame;
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;
    grid.replaceChildren();

    (Array.isArray(data.projects) ? data.projects : []).forEach((project, index) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const layout = document.createElement("div");
      layout.className = "project-card__layout";

      const media = createImageFrame(
        project.image,
        project.imageAlt || `${project.name || "Project"} screenshot`,
        "project-card__media",
        `Add a cover image for ${project.name || "this project"} in data.js`
      );
      layout.append(media);

      const content = document.createElement("div");
      content.className = "project-card__content";

      const meta = document.createElement("div");
      meta.className = "project-card__meta";
      const number = document.createElement("span");
      number.className = "project-card__number";
      number.textContent = `PROJECT 0${index + 1}`;
      meta.append(number);
      if (project.period) {
        const period = document.createElement("span");
        period.className = "project-card__period";
        period.textContent = project.period;
        meta.append(period);
      }
      if (project.status) {
        const status = document.createElement("span");
        status.className = "project-card__status";
        status.textContent = project.status;
        meta.append(status);
      }

      const title = document.createElement("h3");
      title.className = "project-card__title";
      title.textContent = project.displayName || project.name || "Untitled project";

      const description = document.createElement("p");
      description.className = "project-card__description";
      description.textContent = project.description || "Add the project description in data.js.";

      content.append(meta, title, description);

      if (Array.isArray(project.features) && project.features.length) {
        const featuresHeading = document.createElement("p");
        featuresHeading.className = "project-card__subheading";
        featuresHeading.textContent = "KEY FEATURES";
        const features = document.createElement("ul");
        features.className = "project-features";
        project.features.forEach(feature => {
          const item = document.createElement("li");
          item.textContent = feature;
          features.append(item);
        });
        content.append(featuresHeading, features);
      }

      if (project.buildDescription) {
        const build = document.createElement("p");
        build.className = "project-card__build";
        build.textContent = project.buildDescription;
        content.append(build);
      }

      if (Array.isArray(project.technologies) && project.technologies.length) {
        const techList = document.createElement("div");
        techList.className = "project-tech-list";
        project.technologies.forEach(technology => {
          const tag = document.createElement("span");
          tag.className = "project-tech-tag";
          tag.textContent = technology;
          techList.append(tag);
        });
        content.append(techList);
      }

      if (project.url) {
        const action = document.createElement("a");
        action.className = "project-card__link";
        action.href = project.url;
        action.target = "_blank";
        action.rel = "noopener noreferrer";
        action.append(document.createTextNode("Visit project "));
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↗";
        action.append(arrow);
        content.append(action);
      }

      layout.append(content);
      card.append(layout);

      const extraImages = Array.isArray(project.images)
        ? project.images.filter(item => item && typeof item.src === "string" && item.src.trim())
        : [];
      if (extraImages.length) {
        const gallery = document.createElement("div");
        gallery.className = "project-gallery";
        extraImages.forEach((item, imageIndex) => {
          const galleryImage = createImageFrame(
            item.src,
            item.alt || `${project.name || "Project"} screenshot ${imageIndex + 1}`,
            "project-gallery__image",
            `Screenshot ${imageIndex + 1}`
          );
          gallery.append(galleryImage);
        });
        card.append(gallery);
      }

      grid.append(card);
    });

    if (!grid.childElementCount) {
      const message = document.createElement("p");
      message.className = "skills-footnote";
      message.textContent = "Add your projects in the projects array in data.js.";
      grid.append(message);
    }
  }

  function renderJourney() {
    const list = $("#journey-list");
    if (!list) return;
    list.replaceChildren();

    (Array.isArray(data.journey) ? data.journey : []).forEach((entry, index) => {
      const card = document.createElement("article");
      card.className = "journey-card";

      const media = createImageFrame(
        entry.image,
        entry.imageAlt || `${entry.title || "Education"} image`,
        "journey-card__media",
        `Add a logo or photo for ${entry.title || "this education entry"} in data.js`,
        true
      );

      const content = document.createElement("div");
      content.className = "journey-card__content";

      const period = document.createElement("p");
      period.className = "journey-card__period";
      period.textContent = entry.period || "Add dates in data.js";

      const title = document.createElement("h3");
      title.className = "journey-card__title";
      title.textContent = entry.title || "Education / experience";

      const subtitle = document.createElement("p");
      subtitle.className = "journey-card__subtitle";
      subtitle.textContent = entry.subtitle || "";

      const description = document.createElement("p");
      description.className = "journey-card__description";
      description.textContent = entry.description || "";

      content.append(period, title);
      if (entry.subtitle) content.append(subtitle);
      if (entry.description) content.append(description);
      card.append(media, content);
      list.append(card);
    });

    if (!list.childElementCount) {
      const message = document.createElement("p");
      message.className = "skills-footnote";
      message.textContent = "Add education and experience entries in the journey array in data.js.";
      list.append(message);
    }
  }

  function renderContact() {
    const contact = data.contact || {};
    const profile = data.profile || {};
    const heading = $("#contact-heading");
    const accentHeading = $("#contact-accent-heading");
    const description = $("#contact-description");
    const location = $("#contact-location");
    const note = $("#contact-note");
    const grid = $("#contact-grid");
    const meta = $("#contact-meta");

    if (heading) heading.textContent = contact.heading || "Have an idea?";
    if (accentHeading) accentHeading.textContent = contact.accentHeading || "Let's talk.";
    if (description) description.textContent = contact.description || "For questions, collaborations or a friendly hello, choose a contact channel below.";

    if (location) {
      location.textContent = contact.location || profile.city || "";
      location.hidden = !location.textContent;
    }
    if (note) {
      note.textContent = contact.note || "";
      note.hidden = !note.textContent;
    }
    if (meta) meta.hidden = !(location && !location.hidden) && !(note && !note.hidden);

    if (!grid) return;
    grid.replaceChildren();

    const validEmail = typeof contact.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim());
    const contactIcons = {
      email: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
      github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.72 2.62 1.23 3.26.94.1-.72.39-1.23.71-1.51-2.48-.28-5.09-1.26-5.09-5.56 0-1.23.44-2.24 1.15-3.03-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.05 1.16a10.6 10.6 0 0 1 5.55 0c2.11-1.46 3.05-1.16 3.05-1.16.61 1.55.23 2.7.11 2.98.72.79 1.15 1.8 1.15 3.03 0 4.31-2.62 5.27-5.11 5.55.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>',
      linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.2 3.4a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.4 9h3.6v11.6H3.4V9Zm5.8 0h3.4v1.6h.05c.47-.9 1.63-1.85 3.35-1.85 3.58 0 4.24 2.35 4.24 5.4v6.45h-3.6v-5.72c0-1.37-.03-3.13-1.91-3.13-1.91 0-2.2 1.49-2.2 3.03v5.82H9.2V9Z"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.6" cy="6.6" r=".9" fill="currentColor" stroke="none"/></svg>'
    };
    const items = [
      { key: "email", label: "Email", value: validEmail ? contact.email.trim() : "", href: validEmail ? `mailto:${contact.email.trim()}` : "", action: "Send an email" },
      { key: "github", label: "GitHub", value: contact.github || "", href: contact.github || "", action: "View GitHub profile" },
      { key: "linkedin", label: "LinkedIn", value: contact.linkedin || "", href: contact.linkedin || "", action: "Connect on LinkedIn" },
      { key: "instagram", label: "Instagram", value: contact.instagram || "", href: contact.instagram || "", action: "View Instagram profile" }
    ].filter(item => typeof item.value === "string" && item.value.trim() && typeof item.href === "string" && item.href.trim());

    items.forEach(item => {
      const link = document.createElement("a");
      link.className = "contact-card";
      link.href = item.href;
      link.setAttribute("aria-label", `${item.action}: ${item.value}`);
      if (!item.href.startsWith("mailto:")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }

      const mark = document.createElement("span");
      mark.className = "contact-card__mark";
      mark.setAttribute("aria-hidden", "true");
      mark.innerHTML = contactIcons[item.key] || "";

      const copy = document.createElement("span");
      copy.className = "contact-card__copy";
      const label = document.createElement("span");
      label.className = "contact-card__label";
      label.textContent = item.label;
      const action = document.createElement("span");
      action.className = "contact-card__action";
      action.textContent = item.action;
      copy.append(label, action);

      const arrow = document.createElement("span");
      arrow.className = "contact-card__arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      link.append(mark, copy, arrow);
      grid.append(link);
    });

    if (!grid.childElementCount) {
      const message = document.createElement("p");
      message.className = "contact-empty";
      message.textContent = contact.emptyMessage || "Contact links will appear here once they are added in data.js.";
      grid.append(message);
    }
  }

  function applyProfileData() {
    const { profile, contact } = data;
    document.title = `Portfolio — ${profile.name || "Your name"}`;
    $("#profile-name").textContent = profile.name || "[Your name]";
    $("#topbar-name").textContent = profile.name || "[Your name]";
    $("#profile-role").textContent = profile.role || "[Your role]";
    const locationParts = String(profile.city || "").split(",").map(part => part.trim()).filter(Boolean);
    const displayCity = locationParts[0] || "";
    const displayCountry = profile.country || locationParts.slice(1).join(", ") || "";
    const sidebarBio = profile.sidebarBio || "Computer Science student focused on software engineering and web development.";
    $("#profile-summary").textContent = sidebarBio;

    const profileFacts = [
      ["age", profile.age, "#profile-age"],
      ["city", displayCity, "#profile-city"],
      ["country", displayCountry, "#profile-country"]
    ];
    profileFacts.forEach(([key, value, selector]) => {
      const row = document.querySelector(`[data-profile-fact="${key}"]`);
      const output = $(selector);
      if (output) output.textContent = value ? String(value) : "";
      if (row) row.hidden = !value;
    });
    $("#profile-initials").textContent = profile.initials || "??";
    const profilePhoto = $("#profile-photo");
    const profileInitials = $("#profile-initials");
    const avatarOrbit = $(".avatar__orbit");
    if (profilePhoto) {
      if (typeof profile.image === "string" && profile.image.trim()) {
        profilePhoto.src = profile.image.trim();
        profilePhoto.alt = `Photo of ${profile.name || "portfolio owner"}`;
        profilePhoto.hidden = false;
        if (profileInitials) profileInitials.hidden = true;
        if (avatarOrbit) avatarOrbit.hidden = true;
        profilePhoto.addEventListener("error", () => {
          profilePhoto.hidden = true;
          if (profileInitials) profileInitials.hidden = false;
          if (avatarOrbit) avatarOrbit.hidden = false;
        }, { once: true });
      } else {
        profilePhoto.hidden = true;
        if (profileInitials) profileInitials.hidden = false;
        if (avatarOrbit) avatarOrbit.hidden = false;
      }
    }
    const loaderName = $("#loader-name");
    if (loaderName) loaderName.textContent = profile.name || "Personal Portfolio";
    $("#hero-eyebrow").textContent = profile.heroEyebrow || `HELLO, I'M ${(profile.name || "YOU").toUpperCase()}`;
    $("#hero-description").textContent = profile.heroDescription || "Add your introduction in data.js.";
    $("#about-description").textContent = profile.aboutDescription || "Add your About description in data.js.";

    const socialDefinitions = [
      ["GitHub", contact.github],
      ["LinkedIn", contact.linkedin],
      ["Instagram", contact.instagram],
      ["Email", typeof contact.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim()) ? `mailto:${contact.email.trim()}` : ""]
    ];
    const socialIcons = {
      GitHub: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.72 2.62 1.23 3.26.94.1-.72.39-1.23.71-1.51-2.48-.28-5.09-1.26-5.09-5.56 0-1.23.44-2.24 1.15-3.03-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.05 1.16a10.6 10.6 0 0 1 5.55 0c2.11-1.46 3.05-1.16 3.05-1.16.61 1.55.23 2.7.11 2.98.72.79 1.15 1.8 1.15 3.03 0 4.31-2.62 5.27-5.11 5.55.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>',
      LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.2 3.4a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.4 9h3.6v11.6H3.4V9Zm5.8 0h3.4v1.6h.05c.47-.9 1.63-1.85 3.35-1.85 3.58 0 4.24 2.35 4.24 5.4v6.45h-3.6v-5.72c0-1.37-.03-3.13-1.91-3.13-1.91 0-2.2 1.49-2.2 3.03v5.82H9.2V9Z"/></svg>',
      Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.6" cy="6.6" r=".9" fill="currentColor" stroke="none"/></svg>',
      Email: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>'
    };
    const socialContainer = $("#social-links");
    socialContainer.replaceChildren();
    const activeLinks = socialDefinitions.filter(([, url]) => typeof url === "string" && url.trim());
    if (activeLinks.length) {
      activeLinks.forEach(([label, url]) => {
        const link = document.createElement("a");
        link.className = "social-link";
        link.href = url;
        link.setAttribute("aria-label", label);
        link.title = label;
        link.innerHTML = socialIcons[label] || label;
        link.target = url.startsWith("mailto:") ? "_self" : "_blank";
        if (!url.startsWith("mailto:")) link.rel = "noopener noreferrer";
        socialContainer.append(link);
      });
    } else {
      const note = document.createElement("span");
      note.className = "muted-note";
      note.textContent = "Add your links in data.js";
      socialContainer.append(note);
    }

    $("#current-year").textContent = String(new Date().getFullYear());

  }

  function navigateTo(route, updateHash = false) {
    const nextRoute = validRoutes.includes(route) ? route : "home";
    $$(".page-section").forEach(section => {
      const active = section.id === nextRoute;
      section.hidden = !active;
      section.classList.toggle("is-active", active);
    });
    $$('[data-route]').forEach(link => {
      if (link.dataset.route === nextRoute) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (updateHash && window.location.hash !== `#${nextRoute}`) {
      window.location.hash = nextRoute;
    }
    const activeHeading = $(`#${nextRoute} h2`);
    if (activeHeading) activeHeading.setAttribute("tabindex", "-1");
  }

  function setupMobilePanels() {
    const profilePanel = $("#profile-card");
    const profileOpenButton = $("#mobile-profile-toggle");
    const profileCloseButton = $("#profile-card-close");
    const backdrop = $("#profile-drawer-backdrop");
    const mainPanel = $("#main-content");
    const menuButton = $("#mobile-menu-toggle");
    const mobileNav = $("#mobile-nav");
    const mobileQuery = window.matchMedia("(max-width: 940px)");
    let lastFocusedElement = null;
    let profileIsOpen = false;
    let menuIsOpen = false;

    const isMobile = () => mobileQuery.matches;

    function setMenuOpen(open) {
      menuIsOpen = Boolean(open && isMobile());
      if (mobileNav) {
        mobileNav.hidden = !menuIsOpen;
        mobileNav.classList.toggle("is-open", menuIsOpen);
      }
      if (menuButton) {
        menuButton.setAttribute("aria-expanded", String(menuIsOpen));
        menuButton.setAttribute("aria-label", menuIsOpen ? "Close navigation menu" : "Open navigation menu");
      }
    }

    function setProfileOpen(open, restoreFocus = true) {
      profileIsOpen = Boolean(open && isMobile());
      if (!profilePanel) return;

      profilePanel.classList.toggle("is-open", profileIsOpen);
      profilePanel.setAttribute("aria-hidden", String(isMobile() && !profileIsOpen));
      profilePanel.inert = isMobile() && !profileIsOpen;
      if (profileIsOpen) {
        profilePanel.setAttribute("role", "dialog");
        profilePanel.setAttribute("aria-modal", "true");
        if (backdrop) backdrop.hidden = false;
        if (mainPanel) mainPanel.inert = true;
        document.body.classList.add("profile-drawer-open");
        setMenuOpen(false);
        window.requestAnimationFrame(() => profileCloseButton?.focus());
      } else {
        profilePanel.removeAttribute("aria-modal");
        profilePanel.removeAttribute("role");
        if (backdrop) backdrop.hidden = true;
        if (mainPanel) mainPanel.inert = false;
        document.body.classList.remove("profile-drawer-open");
        if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === "function") {
          lastFocusedElement.focus();
        }
      }
      if (profileOpenButton) profileOpenButton.setAttribute("aria-expanded", String(profileIsOpen));
    }

    profileOpenButton?.addEventListener("click", () => {
      lastFocusedElement = profileOpenButton;
      setProfileOpen(!profileIsOpen, false);
    });
    profileCloseButton?.addEventListener("click", () => setProfileOpen(false));
    backdrop?.addEventListener("click", () => setProfileOpen(false));

    menuButton?.addEventListener("click", () => setMenuOpen(!menuIsOpen));
    mobileNav?.addEventListener("click", event => {
      if (event.target.closest("a")) setMenuOpen(false);
    });

    document.addEventListener("click", event => {
      if (menuIsOpen && !mobileNav?.contains(event.target) && !menuButton?.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        if (profileIsOpen) setProfileOpen(false);
        if (menuIsOpen) setMenuOpen(false);
      }

      if (profileIsOpen && event.key === "Tab" && profilePanel) {
        const focusable = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', profilePanel)
          .filter(element => !element.hidden && element.getClientRects().length);
        if (!focusable.length) {
          event.preventDefault();
          profileCloseButton?.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    function syncViewportMode() {
      if (isMobile()) {
        profilePanel.inert = !profileIsOpen;
        profilePanel.setAttribute("aria-hidden", String(!profileIsOpen));
      } else {
        profileIsOpen = false;
        profilePanel.classList.remove("is-open");
        profilePanel.inert = false;
        profilePanel.removeAttribute("aria-hidden");
        profilePanel.removeAttribute("aria-modal");
        profilePanel.removeAttribute("role");
        if (backdrop) backdrop.hidden = true;
        if (mainPanel) mainPanel.inert = false;
        document.body.classList.remove("profile-drawer-open");
        if (profileOpenButton) profileOpenButton.setAttribute("aria-expanded", "false");
      }
      setMenuOpen(false);
    }

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", syncViewportMode);
    } else {
      mobileQuery.addListener(syncViewportMode);
    }
    syncViewportMode();
  }

  function setupNavigation() {
    document.addEventListener("click", event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const route = link.getAttribute("href").slice(1);
      if (!validRoutes.includes(route)) return;
      event.preventDefault();
      navigateTo(route, true);
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });

    window.addEventListener("hashchange", () => {
      navigateTo(window.location.hash.slice(1));
    });

    const initialRoute = window.location.hash.slice(1);
    navigateTo(validRoutes.includes(initialRoute) ? initialRoute : "home");
    if (!window.location.hash) history.replaceState(null, "", "#home");
  }

  function setupTheme() {
    const root = document.documentElement;
    const button = $("#theme-toggle");
    const savedTheme = localStorage.getItem("portfolio-theme");
    const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

    function setTheme(theme) {
      const nextTheme = theme === "light" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      const isDark = nextTheme === "dark";
      button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      button.title = isDark ? "Switch to light theme" : "Switch to dark theme";
      $(".theme-toggle__icon").textContent = isDark ? "☼" : "☾";
      const themeColor = isDark ? "#101114" : "#f3f4ef";
      const themeMeta = $('meta[name="theme-color"]');
      if (themeMeta) themeMeta.content = themeColor;
    }

    setTheme(savedTheme || preferredTheme);
    button.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });
  }

  function setupTechMarquee() {
    const skills = data.skills.filter(skill => skill && skill.name && !skill.placeholder);
    const track = $("#tech-marquee-track");
    if (!skills.length) return;
    track.replaceChildren();

    // Two identical groups make the marquee loop without a visible jump.
    for (let copy = 0; copy < 2; copy += 1) {
      const group = document.createElement("div");
      group.className = "tech-marquee__group";
      group.setAttribute("aria-hidden", copy === 1 ? "true" : "false");
      skills.forEach(skill => {
        const item = document.createElement("span");
        item.className = "tech-item";
        item.textContent = skill.name;
        group.append(item);
      });
      track.append(group);
    }
  }

  function setupTerminal() {
    const form = $("#terminal-form");
    const input = $("#terminal-input");
    const output = $("#terminal-output");
    const commands = {
      help: () => "Commands: about, skills, projects, journey, contact, clear. You can also type home.",
      about: () => {
        navigateTo("about", true);
        return "Opening the About section...";
      },
      skills: () => {
        navigateTo("skills", true);
        return `Toolkit: ${data.skills.filter(skill => !skill.placeholder).map(skill => skill.name).join(", ") || "Add skills in data.js"}`;
      },
      projects: () => {
        navigateTo("projects", true);
        return `Projects: ${data.projects.map(project => project.displayName || project.name).join(" · ")}`;
      },
      journey: () => {
        navigateTo("journey", true);
        return "Opening the Journey section...";
      },
      contact: () => {
        navigateTo("contact", true);
        return data.contact.email ? `Email: ${data.contact.email}` : "Add your email in data.js to display your contact details.";
      },
      home: () => {
        navigateTo("home", true);
        return "Back to the homepage.";
      },
      clear: () => {
        output.replaceChildren();
        return null;
      }
    };

    form.addEventListener("submit", event => {
      event.preventDefault();
      const command = input.value.trim().toLowerCase();
      if (!command) return;
      const commandLine = document.createElement("p");
      commandLine.className = "terminal-command";
      commandLine.textContent = `visitor ➜ ${command}`;
      output.append(commandLine);

      if (!Object.prototype.hasOwnProperty.call(commands, command)) {
        const errorLine = document.createElement("p");
        errorLine.className = "terminal-error";
        errorLine.textContent = `Command not found: ${command}. Type "help" to see available commands.`;
        output.append(errorLine);
      } else {
        const result = commands[command]();
        if (result) {
          const resultLine = document.createElement("p");
          resultLine.textContent = `↳ ${result}`;
          output.append(resultLine);
        }
      }
      input.value = "";
      output.scrollTop = output.scrollHeight;
    });
  }

  applyProfileData();
  renderAbout();
  renderSkills();
  renderProjects();
  renderJourney();
  renderContact();
  setupNavigation();
  setupMobilePanels();
  setupTheme();
  setupTechMarquee();
  setupTerminal();
})();
