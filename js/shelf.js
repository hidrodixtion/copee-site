// The sample shelf. Clip data lives only in the markup: each slab carries its
// kind, its filter and a <template> of its Paste As forms.

const shelf = document.querySelector("[data-shelf]");
const specimen = document.querySelector("[data-specimen]");

if (shelf && specimen) {
  const strip = shelf.querySelector("[data-strip]");
  const slabs = [...strip.querySelectorAll("[role=option]")];
  const groups = [...strip.querySelectorAll("[role=group]")];
  const track = shelf.querySelector("[data-filters]");
  const tabs = [...track.querySelectorAll("[data-filter]")];
  const pill = track.querySelector("[data-pill]");
  const search = shelf.querySelector("[data-search]");
  const empty = shelf.querySelector("[data-empty]");
  const count = shelf.querySelector("[data-count]");
  const rows = specimen.querySelector("[data-rows]");
  const lgKind = specimen.querySelector("[data-lg-kind]");
  const lgForms = specimen.querySelector("[data-lg-forms]");
  const lgKey = specimen.querySelector("[data-lg-key]");
  const keysNote = specimen.querySelector("[data-keys]");
  const live = document.querySelector("[data-live]");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");

  const state = {
    picked: strip.getAttribute("aria-activedescendant"),
    filter: "all",
    query: "",
  };
  let shownId = state.picked;

  const formsOf = (slab) =>
    [...slab.querySelector("template").content.querySelectorAll("[data-form]")].map((el) => ({
      name: el.dataset.form,
      text: el.textContent,
    }));

  const kindOf = (slab) => slab.querySelector(".kind").textContent;

  // What search matches: the kind, what the slab shows, and the clip's text.
  const haystacks = new Map(
    slabs.map((slab) => [
      slab,
      [kindOf(slab), slab.querySelector(".preview").textContent, formsOf(slab)[0].text].join(" ").toLowerCase(),
    ]),
  );

  const visibleSlabs = () => {
    const query = state.query.trim().toLowerCase();
    return slabs.filter(
      (slab) =>
        (state.filter === "all" || slab.dataset.filter === state.filter) &&
        (!query || haystacks.get(slab).includes(query)),
    );
  };

  // The picked clip if it is still shown. Otherwise, as in the app: the
  // newest unpinned clip, or the first match while searching.
  const selectedIn = (list) =>
    list.find((slab) => slab.id === state.picked) ??
    (state.query.trim() ? list[0] : list.find((slab) => !slab.hasAttribute("data-pinned"))) ??
    list[0] ??
    null;

  function render({ reveal = false } = {}) {
    const list = visibleSlabs();
    const selected = selectedIn(list);

    for (const slab of slabs) {
      const index = list.indexOf(slab);
      slab.hidden = index < 0;
      slab.setAttribute("aria-selected", String(slab === selected));
      if (index >= 0) slab.querySelector(".slot").textContent = `⌘${index + 1}`;
    }
    for (const group of groups) {
      group.hidden = !group.querySelector("[role=option]:not([hidden])");
    }

    const query = state.query.trim();
    const kind = state.filter === "all" ? "" : `${state.filter} `;
    empty.hidden = list.length > 0;
    empty.textContent = list.length ? "" : query ? `No ${kind}clips match “${query}”` : `No ${kind}clips yet`;
    count.textContent = selected ? `${list.indexOf(selected) + 1} of ${list.length}` : `${list.length} clips`;

    if (selected) {
      strip.setAttribute("aria-activedescendant", selected.id);
      if (selected.id !== shownId) setSpecimen(selected);
      lgKey.textContent = `⌘${list.indexOf(selected) + 1}`;
      if (reveal) revealSlab(selected, reveal);
    } else {
      strip.removeAttribute("aria-activedescendant");
    }

    for (const tab of tabs) tab.setAttribute("aria-pressed", String(tab.dataset.filter === state.filter));
    if (search.value !== state.query) search.value = state.query;
    placePill();
  }

  function placePill() {
    const active = tabs.find((tab) => tab.dataset.filter === state.filter);
    pill.style.setProperty("--pill-w", `${active.offsetWidth}px`);
    pill.style.setProperty("--pill-x", `${active.offsetLeft}px`);
  }

  function setSpecimen(slab) {
    shownId = slab.id;
    const forms = formsOf(slab);
    lgKind.textContent = kindOf(slab);
    lgForms.textContent = forms.length === 1 ? "1 form" : `${forms.length} forms`;
    keysNote.textContent = forms.length === 1 ? "⌥1" : `⌥1 to ⌥${forms.length}`;
    rows.classList.add("is-live");
    rows.replaceChildren(...forms.map(formRow));
  }

  function formRow({ name, text }, index) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "form";
    button.dataset.index = String(index);
    button.style.setProperty("--i", String(index));

    const key = document.createElement("kbd");
    key.textContent = `⌥${index + 1}`;
    const label = document.createElement("span");
    label.className = "form-name";
    label.textContent = name;
    const value = document.createElement("span");
    value.className = "form-text";
    value.title = text;
    text.split("\n").forEach((line, i) => {
      if (i > 0) {
        const mark = document.createElement("span");
        mark.className = "nl";
        mark.setAttribute("aria-hidden", "true");
        mark.textContent = "¶";
        value.append(" ", mark, " ");
      }
      value.append(line);
    });
    const status = document.createElement("span");
    status.className = "form-status";
    status.setAttribute("aria-hidden", "true");

    button.append(key, label, value, status);
    item.append(button);
    return item;
  }

  function revealSlab(slab, how) {
    const pad = parseFloat(getComputedStyle(strip).paddingLeft);
    const left = slab.offsetLeft - pad;
    const right = slab.offsetLeft + slab.offsetWidth + pad;
    const view = strip.scrollLeft;
    const width = strip.clientWidth;
    let to = null;
    if (left < view) to = left;
    else if (right > view + width) to = right - width;
    if (to !== null) strip.scrollTo({ left: to, behavior: how === "jump" || !motion.matches ? "instant" : "smooth" });
  }

  const checkIcon =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg>';

  async function copy(index) {
    const form = formsOf(document.getElementById(shownId))[index];
    if (!form) return;
    const button = rows.querySelector(`[data-index="${index}"]`);
    try {
      await navigator.clipboard.writeText(form.text);
      flash(button, `${checkIcon}Copied`);
      announce(`Copied ${form.name}`);
    } catch {
      flash(button, "Copy blocked");
      announce("Your browser blocked the copy. Select the text and press Command C.");
    }
  }

  const timers = new WeakMap();
  function flash(button, html) {
    if (!button) return;
    button.querySelector(".form-status").innerHTML = html;
    button.dataset.status = "";
    clearTimeout(timers.get(button));
    timers.set(
      button,
      setTimeout(() => delete button.dataset.status, 1600),
    );
  }

  function announce(message) {
    live.textContent = "";
    setTimeout(() => (live.textContent = message), 60);
  }

  function pick(slab) {
    state.picked = slab.id;
    render({ reveal: true });
  }

  function setFilter(filter) {
    state.filter = filter;
    render({ reveal: true });
  }

  function setQuery(query) {
    // A new search starts from its first match, as in the app.
    if (query.trim() && query !== state.query) state.picked = null;
    state.query = query;
    render({ reveal: true });
  }

  strip.addEventListener("click", (event) => {
    const slab = event.target.closest("[role=option]");
    if (!slab) return;
    pick(slab);
    strip.focus({ preventScroll: true });
  });

  strip.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const list = visibleSlabs();
    const index = list.indexOf(selectedIn(list));
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

    if (step && list.length) {
      event.preventDefault();
      pick(list[Math.min(list.length - 1, Math.max(0, index + step))]);
    } else if ((event.key === "Home" || event.key === "End") && list.length) {
      event.preventDefault();
      pick(event.key === "Home" ? list[0] : list[list.length - 1]);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (index >= 0) copy(0);
    } else if (event.key === "Tab") {
      // ⇥ cycles the filters, then lets focus leave the shelf at either end.
      const next = tabs.findIndex((tab) => tab.dataset.filter === state.filter) + (event.shiftKey ? -1 : 1);
      if (next < 0 || next >= tabs.length) return;
      event.preventDefault();
      setFilter(tabs[next].dataset.filter);
      announce(`${tabs[next].textContent} filter, ${visibleSlabs().length} clips`);
    } else if (event.key === " ") {
      event.preventDefault();
    }
  });

  // Typing anywhere on the shelf goes to the search field.
  shelf.addEventListener("keydown", (event) => {
    if (event.target === search || event.defaultPrevented) return;
    if (event.key.length !== 1 || event.key === " " || event.metaKey || event.ctrlKey || event.altKey) return;
    event.preventDefault();
    search.focus();
    setQuery(search.value + event.key);
  });

  search.addEventListener("input", () => setQuery(search.value));
  search.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "Enter") {
      event.preventDefault();
      strip.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      if (search.value) setQuery("");
      else strip.focus();
    }
  });

  for (const tab of tabs) tab.addEventListener("click", () => setFilter(tab.dataset.filter));

  rows.addEventListener("click", (event) => {
    const button = event.target.closest("[data-index]");
    if (button) copy(Number(button.dataset.index));
  });

  // ⌥1 to ⌥6 copy a form while focus is on the page itself, the shelf or the
  // specimen. Read from event.code: on a Mac, ⌥ and a digit type a symbol.
  document.addEventListener("keydown", (event) => {
    if (!event.altKey || event.metaKey || event.ctrlKey) return;
    const digit = /^Digit([1-6])$/.exec(event.code);
    if (!digit) return;
    const focus = document.activeElement;
    if (focus && focus !== document.body && !shelf.contains(focus) && !specimen.contains(focus)) return;
    const index = Number(digit[1]) - 1;
    if (index >= formsOf(document.getElementById(shownId)).length) return;
    event.preventDefault();
    copy(index);
  });

  new ResizeObserver(placePill).observe(track);

  // The shelf scales with the window, so a resize moves every slab. Keep the
  // selected one in view.
  new ResizeObserver(() => {
    const selected = document.getElementById(strip.getAttribute("aria-activedescendant"));
    if (selected) revealSlab(selected, "jump");
  }).observe(strip);

  render({ reveal: "jump" });
  track.classList.add("is-live");
}
