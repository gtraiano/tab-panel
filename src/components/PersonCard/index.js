import "./style.css";

class PersonCard extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {}

  render(person) {
    const div = document.createElement("div");
    div.classList.add("person-item");
    this.setAttribute("person-id", String(person.id));

    const img = document.createElement("img");
    img.src = `https://media.themoviedb.org/t/p/w600_and_h900_bestv2${person.profile_path}`;
    img.loading = "lazy";
    div.append(img);
    div.append(document.createTextNode(person.name));

    this.append(div);
    //this.querySelector('.person-item').append(figure)
  }

  renderAlt(person) {
    const div = document.createElement("div");
    div.classList.add("person-item");
    this.setAttribute("person-id", String(person.id));

    const figure = document.createElement("figure");
    figure.classList.add("person-item");

    const figureCaption = document.createElement("figcaption");
    figureCaption.innerHTML = `<p>${person.name}${person.name !== person.original_name ? ` (${person.original_name})` : ""}</p><p>${person.known_for_department}</p>`;

    const img = document.createElement("img");
    img.src = `https://media.themoviedb.org/t/p/w600_and_h900_bestv2${person.profile_path}`;
    img.loading = "lazy";
    img.alt = `Image of ${person.name}`;

    figure.append(img);
    figure.append(figureCaption);

    this.append(figure);
  }
}

customElements.define("person-card", PersonCard);
