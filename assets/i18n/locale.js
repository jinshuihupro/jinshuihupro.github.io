(() => {
  const languages = {
    en: ["English", "Language"], ja: ["日本語", "言語"], ko: ["한국어", "언어"],
    de: ["Deutsch", "Sprache"], fr: ["Français", "Langue"], es: ["Español", "Idioma"],
    "pt-br": ["Português (Brasil)", "Idioma"], it: ["Italiano", "Lingua"],
    "zh-hans": ["简体中文", "语言"], "zh-hant": ["繁體中文", "語言"]
  };

  function normalize(value) {
    const tag = String(value || "").toLowerCase().replaceAll("_", "-");
    const [base, region] = tag.split("-");
    if (base === "zh") return ["hant", "tw", "hk", "mo"].includes(region) ? "zh-hant" : "zh-hans";
    return base === "pt" ? "pt-br" : base;
  }

  function resolve(url, preferences, supported) {
    const fragment = url.hash.slice(1).toLowerCase();
    const legacy = fragment === "english" ? "en" : supported.includes(fragment) ? fragment : "";
    return [url.searchParams.get("lang"), legacy, ...preferences]
      .map(normalize).find(code => supported.includes(code)) || "en";
  }

  function mount(select, supported, render) {
    const codes = Object.keys(languages).filter(code => supported.includes(code));
    select.replaceChildren(...codes.map(code => {
      const option = new Option(languages[code][0], code);
      option.lang = code;
      return option;
    }));
    function apply(code) {
      document.documentElement.lang = code;
      select.value = code;
      select.setAttribute("aria-label", languages[code][1]);
      const { title, description } = render(code);
      document.title = title;
      for (const [selector, text] of [
        ['meta[name="description"]', description],
        ['meta[property="og:description"]', description],
        ['meta[property="og:title"]', title]
      ]) document.querySelector(selector)?.setAttribute("content", text);
      document.querySelectorAll("a[data-localize]").forEach(link => {
        const url = new URL(link.href);
        if (url.origin !== location.origin) return;
        url.searchParams.set("lang", code);
        link.href = url;
      });
    }
    select.addEventListener("change", () => {
      const url = new URL(location.href);
      url.searchParams.set("lang", select.value);
      history.replaceState(history.state, "", url);
      apply(select.value);
    });
    apply(resolve(new URL(location.href), navigator.languages || [navigator.language], codes));
  }
  globalThis.GoldmereLocale = { mount, resolve };
})();
