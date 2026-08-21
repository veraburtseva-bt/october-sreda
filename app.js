(function () {
  const app = document.getElementById("app");
  const nav = document.getElementById("nav");
  const footer = document.getElementById("footer");
  const site = window.octoberSredaSite;
  const numbers = window.octoberSredaNumbers;
  const approach = window.octoberSredaApproach;
  const asset = window.octoberSredaAsset;
  const together = window.octoberSredaTogether;
  const objects = window.octoberSredaObjects;
  if (!site || !numbers || !approach || !asset || !together || !objects) {
    return;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function renderNav() {
    nav.replaceChildren(
      ...site.nav.map(function (link) {
        const a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.label;
        return a;
      })
    );
  }

  function renderFooter() {
    const brand = document.createElement("a");
    brand.className = "brand";
    brand.href = site.footer.site;
    brand.target = "_blank";
    brand.rel = "noopener noreferrer";
    const img = document.createElement("img");
    img.src = site.footer.logo;
    img.alt = "Бюро техники";
    img.width = 180;
    img.height = 32;
    brand.appendChild(img);

    const person = el("div", "foot__person");
    const name = el("span", "", site.footer.name);
    const tg = document.createElement("a");
    tg.href = site.footer.telegram;
    tg.target = "_blank";
    tg.rel = "noopener noreferrer";
    tg.textContent = site.footer.telegramLabel;
    person.append(name, tg);
    footer.replaceChildren(brand, person);
  }

  function renderHero() {
    const hero = el("section", "hero");
    hero.append(
      el("p", "eyebrow", site.eyebrow),
      el("h1", "", site.title),
      el("p", "hero__sub", site.subtitle),
      el("p", "thesis", site.thesis),
      el("p", "years", site.years)
    );

    const stats = el("div", "stats");
    numbers.items.forEach(function (item) {
      const box = el("article", "stat");
      box.append(
        el("strong", "", item.value),
        el("span", "", item.label),
        el("small", "", item.hint)
      );
      stats.appendChild(box);
    });
    hero.appendChild(stats);
    return hero;
  }

  function renderApproach() {
    const section = el("section", "section");
    section.id = "approach";
    section.append(
      el("p", "kicker", approach.kicker),
      el("h2", "", approach.title),
      el("p", "", approach.lead),
      el("div", "bar")
    );
    const grid = el("div", "levels");
    approach.levels.forEach(function (level) {
      const card = el("article", "card");
      card.append(
        el("h3", "", level.name),
        el("p", "products", level.products),
        el("p", "", level.text)
      );
      grid.appendChild(card);
    });
    section.appendChild(grid);
    return section;
  }

  function renderAsset() {
    const section = el("section", "section section--title");
    section.id = "asset";
    section.append(el("h2", "", asset.title));
    return section;
  }

  function renderTogether() {
    const section = el("section", "section");
    section.id = "together";
    section.append(el("h2", "", together.title), el("p", "", together.lead));
    const grid = el("div", "trio");
    together.columns.forEach(function (col) {
      const card = el("article", "card");
      const list = document.createElement("ul");
      col.items.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
      card.append(el("h3", "", col.who), list);
      grid.appendChild(card);
    });
    section.appendChild(grid);
    return section;
  }

  function renderObjects() {
    const section = el("section", "section");
    section.id = "objects";
    section.append(el("h2", "", objects.title), el("p", "", objects.intro));
    const grid = el("div", "homes");
    objects.items.forEach(function (item) {
      const card = el("article", "card");
      card.append(
        el("p", "stage", item.stage),
        el("h3", "", item.name),
        el("p", "", item.text),
        el("p", "where", item.where)
      );
      grid.appendChild(card);
    });
    section.append(grid, el("p", "note", objects.pipeline));
    return section;
  }

  function renderCta() {
    const section = el("section", "cta");
    section.append(el("h2", "", site.cta.title));
    return section;
  }

  renderNav();
  renderFooter();
  app.replaceChildren(
    renderHero(),
    renderApproach(),
    renderAsset(),
    renderTogether(),
    renderObjects(),
    renderCta()
  );
})();
