(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;

  // Scroll reveal
  const els = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }

  // CAD-style cursor readout
  const rx = document.getElementById("rx"), ry = document.getElementById("ry");
  const f4 = (n) => String(Math.max(0, Math.round(n))).padStart(4, "0");
  // Cursor-follow project preview
  const preview = document.querySelector(".preview");
  const pimg = preview && preview.querySelector("img");
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => {
    cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
    preview.style.left = cx + 180 + "px"; preview.style.top = cy + "px";
    raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  if (fine) {
    addEventListener("pointermove", (e) => {
      if (rx) { rx.textContent = "X " + f4(e.clientX); ry.textContent = "Y " + f4(e.pageY); }
      tx = e.clientX; ty = e.clientY;
      if (preview && preview.classList.contains("is-on") && !raf && !reduce) raf = requestAnimationFrame(loop);
    }, { passive: true });

    document.querySelectorAll("[data-preview]").forEach((a) => {
      a.addEventListener("pointerenter", () => {
        pimg.src = a.dataset.preview;
        cx = tx; cy = ty; preview.style.left = cx + 180 + "px"; preview.style.top = cy + "px";
        preview.classList.add("is-on");
        preview.style.transform = "translate(-50%,-50%) scale(1)";
      });
      a.addEventListener("pointerleave", () => {
        preview.classList.remove("is-on");
        preview.style.transform = "";
      });
    });
  }

  // Active nav section
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  if (links.length && "IntersectionObserver" in window) {
    const map = new Map(links.map((l) => [l.getAttribute("href").slice(1), l]));
    const so = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const l = map.get(e.target.id);
        if (l && e.isIntersecting) { links.forEach((x) => x.classList.remove("is-active")); l.classList.add("is-active"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); s && so.observe(s); });
    // The last section never reaches mid-screen, so mark it once the page bottoms out.
    addEventListener("scroll", () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
        links.forEach((x) => x.classList.remove("is-active"));
        links[links.length - 1].classList.add("is-active");
      }
    }, { passive: true });
  }

  // Mobile menu
  const mBtn = document.querySelector(".menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (mBtn && menu) {
    const label = mBtn.querySelector(".menu-label");
    const setOpen = (open) => {
      mBtn.setAttribute("aria-expanded", String(open));
      label.textContent = open ? "Close" : "Menu";
      document.body.classList.toggle("menu-open", open);
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add("is-open")));
      } else {
        menu.classList.remove("is-open");
        setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, reduce ? 0 : 500);
      }
    };
    mBtn.addEventListener("click", () => setOpen(mBtn.getAttribute("aria-expanded") !== "true"));
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mBtn.getAttribute("aria-expanded") === "true") { setOpen(false); mBtn.focus(); }
    });
    matchMedia("(min-width: 861px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
  }

  // Lightbox
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const img = lb.querySelector("img"), cap = lb.querySelector("figcaption"), close = lb.querySelector(".lightbox-close");
    let last = null;
    const shut = () => { lb.hidden = true; document.body.style.overflow = ""; last && last.focus(); };
    document.querySelectorAll(".fig-btn").forEach((b) =>
      b.addEventListener("click", () => {
        last = b; img.src = b.dataset.full; img.alt = b.dataset.cap; cap.textContent = b.dataset.cap;
        lb.hidden = false; document.body.style.overflow = "hidden"; close.focus();
      })
    );
    close.addEventListener("click", shut);
    lb.addEventListener("click", (e) => { if (e.target === lb) shut(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) shut(); });
  }
})();
