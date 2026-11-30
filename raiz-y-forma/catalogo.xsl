<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/catalogo">
    <div class="catalog-results">
      <p class="catalog-count">Una colección pequeña, elegida con intención <span>— <xsl:value-of select="count(producto)"/> piezas</span></p>
      <div class="product-grid">
        <xsl:for-each select="producto">
          <article class="product-card">
            <xsl:attribute name="data-search"><xsl:value-of select="concat(nombre, ' ', categoria, ' ', material, ' ', origen, ' ', color)"/></xsl:attribute>
            <div class="product-art">
              <xsl:attribute name="class">product-art art-<xsl:value-of select="@id"/></xsl:attribute>
              <span class="product-art-number"><xsl:value-of select="substring(@id, 2)"/></span>
              <span class="product-art-category"><xsl:value-of select="categoria"/></span>
              <div class="product-shape" aria-hidden="true"></div>
            </div>
            <div class="product-card-info">
              <div class="product-title-line"><h3><xsl:value-of select="nombre"/></h3><span class="product-price"><xsl:value-of select="format-number(number(precio), '0.00')"/> <small><xsl:value-of select="/catalogo/@moneda"/></small></span></div>
              <p class="product-material"><xsl:value-of select="material"/></p>
              <p class="product-description"><xsl:value-of select="descripcion"/></p>
              <div class="product-meta"><span><xsl:value-of select="origen"/></span><span class="availability"><xsl:value-of select="disponibilidad"/></span></div>
            </div>
          </article>
        </xsl:for-each>
      </div>
      <div class="catalog-table-wrap">
        <h2>Detalles de la colección</h2>
        <div class="table-scroll">
          <table class="catalog-table">
            <caption>Nombre, categoría, material, procedencia y precio de cada producto</caption>
            <thead>
              <tr>
                <th scope="col">Pieza</th>
                <th scope="col">Categoría</th>
                <th scope="col">Material</th>
                <th scope="col">Taller</th>
                <th scope="col">Precio (USD)</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="producto">
                <tr>
                  <xsl:attribute name="data-search"><xsl:value-of select="concat(nombre, ' ', categoria, ' ', material, ' ', origen, ' ', color)"/></xsl:attribute>
                  <th scope="row"><xsl:value-of select="nombre"/></th>
                  <td><xsl:value-of select="categoria"/></td>
                  <td><xsl:value-of select="material"/></td>
                  <td><xsl:value-of select="origen"/></td>
                  <td><xsl:value-of select="format-number(number(precio), '0.00')"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </xsl:template>
</xsl:stylesheet>
