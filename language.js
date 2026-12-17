const siteLanguage = (() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".language-toggle");
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const storageKey = "portfolio-language";

  try {
    root.lang = localStorage.getItem(storageKey) === "ko" ? "ko" : "en";
  } catch {
    root.lang = "en";
  }

  function translate(source, values = {}) {
    const key = source.trim().replace(/\s+/g, " ");
    const text = root.lang === "ko" && Object.hasOwn(koreanTranslations, key)
      ? koreanTranslations[key]
      : source;
    return text.replace(/\{([a-z]+)\}/g, (placeholder, name) => values[name] ?? placeholder);
  }

  function localize(container) {
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const source = originalText.get(node) ?? node.data;
      if (!Object.hasOwn(koreanTranslations, source.trim().replace(/\s+/g, " "))) continue;
      if (!originalText.has(node)) originalText.set(node, source);
      node.data = source.replace(/\S[\s\S]*\S|\S/, (text) => translate(text));
    }

    const selector = '[aria-label], [alt], [title], meta[name="description"]';
    container.querySelectorAll(selector).forEach((element) => {
      const originals = originalAttributes.get(element) || new Map();
      for (const attribute of ["aria-label", "alt", "title", "content"]) {
        const source = originals.get(attribute) ?? element.getAttribute(attribute);
        if (source === null || !Object.hasOwn(koreanTranslations, source.trim().replace(/\s+/g, " "))) continue;
        originals.set(attribute, source);
        element.setAttribute(attribute, translate(source));
        originalAttributes.set(element, originals);
      }
    });
  }

  function apply() {
    localize(document.head);
    localize(document.body);
    if (!toggle) return;
    const korean = root.lang === "ko";
    toggle.textContent = korean ? "EN" : "한";
    toggle.setAttribute("aria-label", translate(korean ? "Switch to English" : "Switch to Korean"));
    toggle.setAttribute("aria-pressed", String(korean));
    toggle.hidden = false;
  }

  toggle?.addEventListener("click", () => {
    root.lang = root.lang === "ko" ? "en" : "ko";
    try {
      localStorage.setItem(storageKey, root.lang);
    } catch {
      // The current page can still change language if storage is unavailable.
    }
    apply();
    document.dispatchEvent(new Event("site-language-change"));
  });

  document.addEventListener("DOMContentLoaded", apply, { once: true });
  return { translate };
})();
