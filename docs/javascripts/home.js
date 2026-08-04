(() => {
  const startGreeting = () => {
    const greeting = document.querySelector(".home-greeting[data-text]");

    if (!greeting) return;

    const message = greeting.dataset.text || "";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    greeting.textContent = "";
    greeting.classList.remove("is-typing", "is-complete");

    if (reduceMotion) {
      greeting.textContent = message;
      greeting.classList.add("is-complete");
      return;
    }

    window.setTimeout(() => {
      if (!greeting.isConnected) return;

      let index = 0;
      greeting.classList.add("is-typing");

      const typeNextCharacter = () => {
        if (!greeting.isConnected) return;

        index += 1;
        greeting.textContent = message.slice(0, index);

        if (index < message.length) {
          window.setTimeout(typeNextCharacter, 90);
        } else {
          greeting.classList.remove("is-typing");
          greeting.classList.add("is-complete");
        }
      };

      typeNextCharacter();
    }, 2300);
  };

  if (typeof document$ !== "undefined") {
    document$.subscribe(startGreeting);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startGreeting, { once: true });
  } else {
    startGreeting();
  }
})();
