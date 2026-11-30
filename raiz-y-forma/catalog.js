"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const output = document.getElementById("catalog-output");
  const status = document.getElementById("catalog-status");
  const search = document.getElementById("catalog-search");

  if (!output || !status || !search) {
    return;
  }

  function filterCatalog() {
    const query = search.value.trim().toLocaleLowerCase("es");
    const cards = Array.from(output.querySelectorAll(".product-card"));
    let visibleCount = 0;

    cards.forEach(function (card) {
      const matches = card.dataset.search.toLocaleLowerCase("es").includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    output.querySelectorAll(".catalog-table tbody tr").forEach(function (row) {
      row.hidden = !row.dataset.search.toLocaleLowerCase("es").includes(query);
    });

    status.textContent = query
      ? visibleCount + (visibleCount === 1 ? " pieza encontrada" : " piezas encontradas")
      : visibleCount + (visibleCount === 1 ? " pieza en la colección" : " piezas en la colección");
  }

  function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function renderCatalogWithoutXslt(xml) {
    const catalog = xml.documentElement;
    const products = Array.from(catalog.getElementsByTagName("producto"));
    const currency = catalog.getAttribute("moneda") || "USD";
    const results = createElement("div", "catalog-results");
    const count = createElement("p", "catalog-count");
    count.append("Una colección pequeña, elegida con intención — ");
    count.append(createElement("span", "", products.length + " piezas"));
    results.appendChild(count);

    const grid = createElement("div", "product-grid");
    const tableRows = [];

    products.forEach(function (product) {
      function value(name) {
        const node = product.getElementsByTagName(name)[0];
        return node ? node.textContent.trim() : "";
      }

      const id = product.getAttribute("id");
      const name = value("nombre");
      const category = value("categoria");
      const material = value("material");
      const origin = value("origen");
      const description = value("descripcion");
      const price = value("precio");
      const availability = value("disponibilidad");
      const color = value("color");
      const searchText = [name, category, material, origin, color].join(" ");

      const card = createElement("article", "product-card");
      card.dataset.search = searchText;
      const art = createElement("div", "product-art art-" + id);
      art.appendChild(createElement("span", "product-art-number", id.slice(1)));
      art.appendChild(createElement("span", "product-art-category", category));
      art.appendChild(createElement("div", "product-shape"));
      art.lastElementChild.setAttribute("aria-hidden", "true");
      card.appendChild(art);

      const info = createElement("div", "product-card-info");
      const titleLine = createElement("div", "product-title-line");
      titleLine.appendChild(createElement("h3", "", name));
      const priceLabel = createElement("span", "product-price");
      priceLabel.append(document.createTextNode(Number(price).toFixed(2) + " "));
      priceLabel.appendChild(createElement("small", "", currency));
      titleLine.appendChild(priceLabel);
      info.appendChild(titleLine);
      info.appendChild(createElement("p", "product-material", material));
      info.appendChild(createElement("p", "product-description", description));
      const meta = createElement("div", "product-meta");
      meta.appendChild(createElement("span", "", origin));
      meta.appendChild(createElement("span", "availability", availability));
      info.appendChild(meta);
      card.appendChild(info);
      grid.appendChild(card);

      const row = { product: product, searchText: searchText };
      tableRows.push(row);
    });

    results.appendChild(grid);
    const tableWrap = createElement("div", "catalog-table-wrap");
    tableWrap.appendChild(createElement("h2", "", "Detalles de la colección"));
    const scroll = createElement("div", "table-scroll");
    const table = createElement("table", "catalog-table");
    table.appendChild(createElement("caption", "", "Nombre, categoría, material, procedencia y precio de cada producto"));
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    ["Pieza", "Categoría", "Material", "Taller", "Precio (" + currency + ")"].forEach(function (label) {
      const th = createElement("th", "", label);
      th.scope = "col";
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    tableRows.forEach(function (item) {
      function value(name) {
        const node = item.product.getElementsByTagName(name)[0];
        return node ? node.textContent.trim() : "";
      }

      const row = document.createElement("tr");
      row.dataset.search = item.searchText;
      const heading = createElement("th", "", value("nombre"));
      heading.scope = "row";
      row.appendChild(heading);
      ["categoria", "material", "origen"].forEach(function (field) {
        row.appendChild(createElement("td", "", value(field)));
      });
      row.appendChild(createElement("td", "", Number(value("precio")).toFixed(2)));
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    scroll.appendChild(table);
    tableWrap.appendChild(scroll);
    results.appendChild(tableWrap);
    return results;
  }

  async function loadCatalog() {
    if (typeof window.fetch !== "function" || typeof window.DOMParser !== "function") {
      throw new Error("Este navegador no admite la carga o lectura del catálogo XML.");
    }

    const xmlResponse = await fetch("datos.xml");
    if (!xmlResponse.ok) {
      throw new Error("No se pudieron cargar los datos XML del catálogo.");
    }

    const xmlText = await xmlResponse.text();
    const parser = new DOMParser();
    const xml = parser.parseFromString(xmlText, "application/xml");

    if (xml.querySelector("parsererror")) {
      throw new Error("Los datos XML del catálogo tienen un formato inválido.");
    }

    let fragment = null;
    if (typeof window.XSLTProcessor === "function") {
      try {
        const xslResponse = await fetch("catalogo.xsl");
        if (xslResponse.ok) {
          const xslText = await xslResponse.text();
          const xsl = parser.parseFromString(xslText, "application/xml");
          if (!xsl.querySelector("parsererror")) {
            const processor = new window.XSLTProcessor();
            processor.importStylesheet(xsl);
            fragment = processor.transformToFragment(xml, document);
          }
        }
      } catch (error) {
        console.warn("No se pudo aplicar XSLT; se usará la representación alternativa del XML.", error);
      }
    }

    if (!fragment || !fragment.querySelector(".product-card")) {
      fragment = renderCatalogWithoutXslt(xml);
    }

    if (!fragment.querySelector(".product-card")) {
      throw new Error("No se encontraron productos válidos para mostrar.");
    }

    output.replaceChildren(fragment);
    search.disabled = false;
    search.addEventListener("input", filterCatalog);
    filterCatalog();
  }

  loadCatalog().catch(function (error) {
    output.replaceChildren();
    status.textContent = "No se pudo cargar el catálogo.";
    const message = document.createElement("p");
    message.className = "catalog-error";
    message.textContent = error.message + " Publica el sitio o ejecútalo desde un servidor local (por ejemplo, python -m http.server).";
    output.appendChild(message);
    console.error("Error al cargar catálogo XML/XSLT:", error);
  });
});
