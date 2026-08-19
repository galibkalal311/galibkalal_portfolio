(() => {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.getElementById("site-header");
  const nav = document.getElementById("primary-nav");
  const toggle = document.getElementById("nav-toggle");
  const themeBtn = document.getElementById("theme-toggle");
  const backTop = document.getElementById("back-top");
  const toast = document.getElementById("toast");
  const typedEl = document.getElementById("typed-text");
  const form = document.getElementById("contact-form");
  const canvas = document.getElementById("particle-canvas");

  const roles = [
    "Solution Architect",
    "SQL Server Specialist",
    "Business Intelligence",
    "Power BI · SSIS · SSRS",
    "Integration & Infrastructure"
  ];

  const archCopy = {
    apps: {
      title: "Applications",
      copy: "Line-of-business and internal applications consume services, persist data, and surface insights to users."
    },
    api: {
      title: "REST APIs",
      copy: "Stable HTTP interfaces expose business capabilities and keep application clients loosely coupled from data stores."
    },
    iis: {
      title: "IIS",
      copy: "Windows web hosting for APIs and applications, with site bindings, application pools, and deployment-ready configuration."
    },
    int: {
      title: "Integration Layer",
      copy: "Orchestrates system-to-system exchange, mapping, retries, and logging so third-party and internal platforms stay aligned."
    },
    sql: {
      title: "SQL Server",
      copy: "Operational and analytical data live here: schema design, T-SQL, stored procedures, security, and performance tuning."
    },
    ssis: {
      title: "SSIS",
      copy: "ETL packages move and transform source data into curated stores with validation, logging, and recoverable loads."
    },
    dw: {
      title: "Data Warehouse",
      copy: "Modeled, historical, and conformed data prepared for reporting, analytics, and consistent business definitions."
    },
    pbi: {
      title: "Power BI",
      copy: "Interactive dashboards and semantic models that turn warehouse and SQL data into decisions for operations and leadership."
    },
    ssrs: {
      title: "SSRS",
      copy: "Paginated, operational, and scheduled reports for audiences that need precise, printable, or distribution-ready output."
    },
    win: {
      title: "Windows Server",
      copy: "The infrastructure foundation for SQL Server, IIS, application services, and production environment configuration."
    }
  };

  /* Theme */
  const savedTheme = localStorage.getItem("am-theme");
  const preferred = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  setTheme(savedTheme || preferred);

  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("am-theme", next);
  });

  function setTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    themeBtn.setAttribute("aria-label", mode === "light" ? "Switch to dark theme" : "Switch to light theme");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "light" ? "#ffffff" : "#071428");
  }

  document.querySelectorAll(".profile-photo img").forEach((img) => {
    const wrap = img.closest(".profile-photo");
    const markLoaded = () => wrap.classList.add("has-image");
    if (img.complete && img.naturalWidth > 0) markLoaded();
    img.addEventListener("load", markLoaded);
    img.addEventListener("error", () => wrap.classList.remove("has-image"));
  });

  /* Mobile nav */
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
    });
  });

  /* Sticky header + back to top + active section */
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav-link")];

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 8);
    backTop.classList.toggle("is-visible", y > 480);

    let current = "home";
    sections.forEach((section) => {
      if (y >= section.offsetTop - 120) current = section.id;
    });
    links.forEach((link) => {
      const match = link.getAttribute("href") === `#${current}`;
      link.classList.toggle("is-active", match);
      if (match) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  /* Typing */
  if (typedEl) {
    if (reduced) {
      typedEl.textContent = roles[0];
    } else {
      let role = 0;
      let char = 0;
      let deleting = false;

      const tick = () => {
        const word = roles[role];
        typedEl.textContent = word.slice(0, char);
        if (!deleting && char < word.length) {
          char += 1;
          setTimeout(tick, 70);
        } else if (!deleting && char === word.length) {
          deleting = true;
          setTimeout(tick, 1400);
        } else if (deleting && char > 0) {
          char -= 1;
          setTimeout(tick, 38);
        } else {
          deleting = false;
          role = (role + 1) % roles.length;
          setTimeout(tick, 280);
        }
      };
      tick();
    }
  }

  /* Scroll reveal */
  const revealItems = document.querySelectorAll(".reveal");
  if (reduced) {
    revealItems.forEach((el) => el.classList.add("is-in"));
  } else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-in"));
  }

  /* Counters */
  const counters = document.querySelectorAll("[data-counter]");
  const animateCount = (el) => {
    const end = Number(el.getAttribute("data-counter"));
    const suffix = el.getAttribute("data-suffix") || "";
    if (reduced) {
      el.textContent = `${end}${suffix}`;
      return;
    }
    const start = performance.now();
    const duration = 1100;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(end * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => cio.observe(el));
  } else {
    counters.forEach(animateCount);
  }

  /* Project filter */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const key = btn.getAttribute("data-filter");
      cards.forEach((card) => {
        const show = key === "all" || card.getAttribute("data-category") === key;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* Architecture diagram */
  const nodes = document.querySelectorAll(".arch-node");
  const title = document.getElementById("arch-title");
  const copy = document.getElementById("arch-copy");

  const selectNode = (id) => {
    nodes.forEach((n) => n.classList.toggle("is-active", n.dataset.node === id));
    const data = archCopy[id];
    if (!data || !title || !copy) return;
    title.textContent = data.title;
    copy.textContent = data.copy;
  };

  nodes.forEach((node) => {
    node.addEventListener("click", () => selectNode(node.dataset.node));
    node.addEventListener("focus", () => selectNode(node.dataset.node));
  });
  if (nodes[0]) selectNode(nodes[0].dataset.node);

  /* Resume download fallback */
  document.querySelectorAll('a[href$="Aftab_Maner_Resume.pdf"]').forEach((link) => {
    link.addEventListener("click", async (event) => {
      if (location.protocol === "file:") return;
      try {
        const res = await fetch(link.getAttribute("href"), { method: "HEAD" });
        if (!res.ok) throw new Error("missing");
      } catch {
        event.preventDefault();
        showToast("Add Aftab_Maner_Resume.pdf to assets/resume/ to enable downloads.");
      }
    });
  });

  /* Contact form */
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = ["name", "email", "subject", "message"];
    let valid = true;
    const emailOk = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    fields.forEach((id) => {
      const input = document.getElementById(id);
      const error = document.querySelector(`[data-error-for="${id}"]`);
      const value = (input.value || "").trim();
      let message = "";
      if (!value) message = "This field is required.";
      else if (id === "email" && !emailOk(value)) message = "Enter a valid email address.";
      else if (id === "message" && value.length < 12) message = "Please add a little more detail.";
      error.textContent = message;
      if (message) valid = false;
    });

    const status = document.getElementById("form-status");
    if (!valid) {
      status.textContent = "";
      return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    /* EDIT: replace mailto address with your real email */
    window.location.href = `mailto:your.email@example.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    status.textContent = "Opening your email client with the message.";
    form.reset();
  });

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("is-on");
    setTimeout(() => toast.classList.remove("is-on"), 3200);
  }

  /* Particles */
  if (!reduced && canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let dots = [];
    let raf = 0;
    const count = window.innerWidth < 768 ? 28 : 52;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const make = () => {
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const light = document.documentElement.getAttribute("data-theme") === "light";
      ctx.fillStyle = light ? "rgba(29, 78, 216, 0.22)" : "rgba(106, 168, 255, 0.32)";
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };

    resize();
    make();
    draw();
    window.addEventListener("resize", () => {
      resize();
      make();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else draw();
    });
  }
})();
