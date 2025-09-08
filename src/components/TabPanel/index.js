import "./style.css";

const template = `
  <nav part="tab-label-container" class="tab-label-container">
    <ol part="tab-labels"></ol>
  </nav>
  <slot name="tab-card-container" part="tab-card-container"></div>`;

class TabPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open", slotAssignment: "manual" });
    this.shadowRoot.innerHTML = template;
  }

  _setActiveTab(index) {
    // guard for out of range index
    const tabs = this.querySelectorAll("tab-card");
    if (index < 0 || index > tabs.length - 1) {
      throw RangeError(`Index ${index} is out of range`);
    }
    // clear current active tab label
    this.shadowRoot
      .querySelector("::part(tab-label-active)")
      ?.part.remove("tab-label-active");
    // set new active tab label
    this.shadowRoot
      .querySelectorAll("::part(tab-label)")
      .item(index)
      .part.add("tab-label-active");
    // assign tab content to slot
    this.querySelector("tab-card.active")?.classList.remove("active");
    tabs[index].classList.add("active");
    this.shadowRoot.querySelector("slot").assign(tabs[index]);
  }

  connectedCallback() {
    const switchTab = (e) => {
      e.stopPropagation();
      // prevent actions when clicking outside a tab label
      if (!e.target?.parentElement?.part.contains("tab-label")) return;
      // tab index
      const index = Array.from(
        e.currentTarget.querySelectorAll("::part(tab-label)"),
      ).findIndex((tl) => tl.contains(e.target));
      this._setActiveTab(index);
    };
    // listens to all tab-links click events
    this.shadowRoot
      .querySelector("::part(tab-label-container)")
      .addEventListener("click", switchTab);
  }

  disconnnectedCallback() {}

  get activeTab() {
    return Array.from(this.querySelectorAll("tab-card")).findIndex((tc) =>
      tc.classList.contains("active"),
    );
  }

  set activeTab(index) {
    try {
      this._setActiveTab(index);
    } catch (e) {
      console.warn(`TabPanel.activeTab: ${e.message}`);
    }
  }

  static get observedAttributes() {
    return ["active-tab"];
  }

  appendTab(tab) {
    // check if tab name is unique
    const tabNames = Array.from(this.querySelectorAll("tab-card")).map((tl) =>
      tl.getAttribute("tab-name"),
    );
    if (tabNames.includes(tab.getAttribute("tab-name"))) {
      console.warn(`TabPanel.appendTab: Tab name ${tab.name} is not unique!`);
      return;
    }
    // append tab label
    const label = document.createElement("li");
    label.part = "tab-label";
    label.innerHTML = `<a href="" part="tab-link">${tab.getAttribute("tab-name") || "Tab"}</a>`;
    label.querySelector("a").addEventListener("click", (e) => {
      e.preventDefault();
    });
    this.shadowRoot.querySelector(".tab-label-container ol").append(label);
    // append tab-card
    this.append(tab);
    // set 1st tab-card as active by default
    this.querySelectorAll("tab-card")[0].classList.add("active");
    this.shadowRoot
      .querySelectorAll("::part(tab-label)")[0]
      .part.add("tab-label-active");
    // assign 1st tab-card to slot by default
    const tabs = this.querySelectorAll("tab-card");
    this.shadowRoot.querySelector("slot").assign(tabs[0]);
  }

  _removeTab(query) {
    // tab index
    const index =
      query.index ??
      Array.from(this.querySelectorAll("tab-card")).findIndex(
        (tc) => tc.getAttribute("tab-name") === query.name,
      );
    // # of tab-cards in tab-panel
    const tabsCount = this.querySelectorAll("tab-card").length;
    // guard against invalid index or non-existing name
    if (
      typeof index !== "number" ||
      index === -1 ||
      index < 0 ||
      index > tabsCount - 1
    ) {
      if (query.name) throw Error(`tab name ${query.name} does not exist`);
      else if (query.index)
        throw Error(`tab index ${query.index} is out of range`);
    }
    // if tab to be removed is active
    if (this.activeTab === index) {
      // try previous tab-card
      if (index - 1 > 0) this._setActiveTab(index - 1);
      // or next tab-card
      else if (index + 1 < tabsCount - 1) this._setActiveTab(index + 1);
      // no tab-cards left!
    }
    // remove tab-card and tab-label
    this.querySelectorAll("tab-card")?.item(index)?.remove();
    this.shadowRoot
      .querySelectorAll(`::part(tab-label)`)
      ?.item(index)
      ?.remove();
  }

  removeTabByIndex(index) {
    try {
      this._removeTab({ index });
    } catch (e) {
      console.error(`TabPanel.removeTabByIndex: ${e.message}`);
    }
  }

  removeTabByName(name) {
    try {
      this._removeTab({ name });
    } catch (e) {
      console.error(`TabPanel.removeTabByName: ${e.message}`);
    }
  }
}

customElements.define("tab-panel", TabPanel);
