(() => {
  const header = document.querySelector("[data-header='main']");
  const footer = document.querySelector("[data-footer='main']");
  const page = document.querySelector("[data-page='main']");

  for (const shell of [header, footer]) {
    const preventNavigation = (event) => {
      if (event.target.closest('a[href="#"]')) event.preventDefault();
    };
    shell.addEventListener("click", preventNavigation);
    shell.addEventListener("auxclick", preventNavigation);
    shell.addEventListener("submit", (event) => event.preventDefault());
  }

  const mobileHeader = window.matchMedia("(max-width: 1200px)");
  const mobileFooter = window.matchMedia("(max-width: 992px)");
  const search = header.querySelector("[data-search='main']");
  const mobileSearch = header.querySelector("[data-header='mobile-search']");
  const desktopLinks = header.querySelector(".header__wrapper-main-links");
  const compactRows = header.querySelectorAll(".header__wrapper-nav, .header__wrapper-links");
  const footerLists = footer.querySelectorAll("[data-footer='list-nav']");
  let desktopHeaderReady = !mobileHeader.matches;
  let mobileFooterReady = mobileFooter.matches;

  function resetCompactHeader() {
    header.classList.remove("active");
    compactRows.forEach(row => row.style.removeProperty("height"));
  }

  function syncHeaderPadding() {
    if (!header.classList.contains("active")) page.style.paddingTop = `${header.offsetHeight}px`;
  }

  mobileHeader.addEventListener("change", ({ matches }) => {
    resetCompactHeader();
    if (matches) {
      mobileSearch.append(search);
    } else {
      desktopLinks.before(search);
      header.classList.remove("active-menu");
      mobileSearch.classList.remove("active-menu");
      header.querySelector("[data-header='btn-menu']").classList.remove("active");
      document.body.classList.remove("scroll-lock");
      if (!desktopHeaderReady) {
        window.header();
        desktopHeaderReady = true;
      }
    }
    syncHeaderPadding();
  });

  mobileFooter.addEventListener("change", ({ matches }) => {
    if (matches && !mobileFooterReady) {
      window.footer();
      mobileFooterReady = true;
      return;
    }

    footerLists.forEach(list => {
      list.closest("[data-footer='block-nav']").classList.remove("active");
      list.classList.toggle("not-active", matches);
      list.style.height = matches ? "0px" : "";
    });
  });

  window.addEventListener("resize", syncHeaderPadding);
  new ResizeObserver(() => {
    if (mobileHeader.matches || window.scrollY < 1) syncHeaderPadding();
  }).observe(header);
  window.addEventListener("scroll", () => {
    if (!mobileHeader.matches || !desktopHeaderReady) return;
    requestAnimationFrame(() => {
      if (header.classList.contains("active")) resetCompactHeader();
    });
  }, { passive: true });
})();
