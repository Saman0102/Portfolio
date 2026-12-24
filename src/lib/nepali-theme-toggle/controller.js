// The theme itself, without any UI: what the visitor picked (light, dark or system), what that
// resolves to, where it is stored and how it shows on the page. Every toggle on a page shares one
// controller per storage key, so they always agree, and the controller follows the system setting,
// other tabs, and any other script that changes the page's theme attribute.

const PREFERENCES = ["light", "system", "dark"];

/** True for "light", "dark" and "system". */
export function isPreference(value) {
  return typeof value === "string" && (PREFERENCES).includes(value);
}

export class ThemeController {
           storageKey;
           attribute;
           defaultPreference;
           colorScheme;
  #state;
  #listeners = new Set ();
  #media = null;
  #observer = null;
  #onMedia = () => {
    if (this.#state.preference === "system") this.#commit("system", false);
  };
  #onStorage = (event) => {
    if (event.key !== this.storageKey) return;
    this.#commit(isPreference(event.newValue) ? event.newValue : this.defaultPreference, false);
  };

  constructor(options = {}) {
    this.storageKey = options.storageKey ?? "theme";
    this.attribute = options.attribute ?? "data-theme";
    this.defaultPreference = options.defaultPreference ?? "system";
    this.colorScheme = options.colorScheme ?? true;
    const preference = this.#stored() ?? this.#fromPage() ?? this.defaultPreference;
    this.#state = { preference, resolved: this.#resolve(preference) };
    if (typeof window === "undefined") return;

    this.#media = window.matchMedia("(prefers-color-scheme: dark)");
    this.#media.addEventListener("change", this.#onMedia);
    window.addEventListener("storage", this.#onStorage);
    // Another script (a framework's own theme code, a docs theme) changed the page: follow it. If
    // the attribute was removed (React resets <html> attributes it rendered, for one), put it back.
    // The callback runs after this controller's own writes have finished, so it only acts on a
    // difference.
    this.#observer = new MutationObserver(() => {
      const shown = this.#shown();
      if (!shown) this.#apply();
      else if (shown !== this.#state.resolved) this.#commit(shown, false);
    });
    this.#observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [this.attribute === "class" ? "class" : this.attribute] });
    this.#apply();
  }

  get state() {
    return this.#state;
  }
  get preference() {
    return this.#state.preference;
  }
  get resolved() {
    return this.#state.resolved;
  }

  /** Sets and stores a preference, updates the page and tells every subscriber. */
  set(preference) {
    this.#commit(preference, true);
  }

  /** Switches to the opposite of what shows now, as an explicit light or dark. */
  toggle() {
    this.set(this.#state.resolved === "dark" ? "light" : "dark");
  }

  /** Stops following the system, other tabs and the page, and drops every subscriber. */
  destroy() {
    this.#media?.removeEventListener("change", this.#onMedia);
    if (typeof window !== "undefined") window.removeEventListener("storage", this.#onStorage);
    this.#observer?.disconnect();
    this.#listeners.clear();
    for (const [key, controller] of controllers) if (controller === this) controllers.delete(key);
  }

  /** Calls `listener` on every change. Returns the unsubscribe function. */
  subscribe(listener) {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  #commit(preference, store) {
    this.#state = { preference, resolved: this.#resolve(preference) };
    if (store) {
      try {
        localStorage.setItem(this.storageKey, preference);
      } catch {
        // Storage blocked (a private window, a sandboxed frame): the choice lasts for this page.
      }
    }
    this.#apply();
    for (const listener of this.#listeners) listener(this.#state);
  }

  #resolve(preference) {
    if (preference !== "system") return preference;
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  #stored() {
    try {
      const value = localStorage.getItem(this.storageKey);
      return isPreference(value) ? value : null;
    } catch {
      return null;
    }
  }

  // What the page already shows, set by the head script or by the server.
  #fromPage() {
    return typeof document === "undefined" ? null : this.#shown();
  }

  #shown() {
    const root = document.documentElement;
    if (this.attribute === "class") {
      if (root.classList.contains("dark")) return "dark";
      if (root.classList.contains("light")) return "light";
      return null;
    }
    const value = root.getAttribute(this.attribute);
    return value === "dark" || value === "light" ? value : null;
  }

  #apply() {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const { preference, resolved } = this.#state;
    if (this.attribute === "class") {
      root.classList.toggle("dark", resolved === "dark");
      root.classList.toggle("light", resolved === "light");
    } else {
      root.setAttribute(this.attribute, resolved);
    }
    if (this.colorScheme) root.style.colorScheme = resolved;
    // The toggles' own CSS reads these, so a knob is in place before its script runs.
    root.style.setProperty("--ntt-on", resolved === "dark" ? "1" : "0");
    root.style.setProperty("--ntt-pick", String(PREFERENCES.indexOf(preference)));
  }
}

const controllers = new Map ();

/** The shared controller for a storage key and attribute, created on first use. */
export function getThemeController(options = {}) {
  const key = `${options.storageKey ?? "theme"}\u0000${options.attribute ?? "data-theme"}`;
  let controller = controllers.get(key);
  if (!controller) {
    controller = new ThemeController(options);
    controllers.set(key, controller);
  }
  return controller;
}
