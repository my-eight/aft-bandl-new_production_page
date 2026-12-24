for (const shell of document.querySelectorAll("[data-header='main'], [data-footer='main']")) {
  const preventNavigation = (event) => {
    if (event.target.closest('a[href="#"]')) event.preventDefault();
  };
  shell.addEventListener("click", preventNavigation);
  shell.addEventListener("auxclick", preventNavigation);

  shell.addEventListener("submit", (event) => {
    event.preventDefault();
  });
}
