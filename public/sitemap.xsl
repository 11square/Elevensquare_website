<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <title>Sitemap — Elevensquare</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <style>
          :root { color-scheme: light dark; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            margin: 0;
            padding: 2rem;
            background: #0b0f17;
            color: #e6edf3;
          }
          .wrap { max-width: 960px; margin: 0 auto; }
          h1 { font-size: 1.75rem; margin: 0 0 .25rem; }
          .meta { color: #9aa4b2; margin-bottom: 1.5rem; font-size: .9rem; }
          table { width: 100%; border-collapse: collapse; background: #111824; border-radius: 8px; overflow: hidden; }
          th, td { text-align: left; padding: .75rem 1rem; border-bottom: 1px solid #1f2a3a; font-size: .95rem; }
          th { background: #16202e; font-weight: 600; color: #cbd5e1; }
          tr:last-child td { border-bottom: none; }
          a { color: #60a5fa; text-decoration: none; }
          a:hover { text-decoration: underline; }
          .count { color: #9aa4b2; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>Elevensquare — XML Sitemap</h1>
          <p class="meta">
            <span class="count">
              <xsl:value-of select="count(s:urlset/s:url)"/> URLs indexed
            </span>
          </p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>URL</th>
                <th>Last Modified</th>
                <th>Change Freq</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="s:urlset/s:url">
                <tr>
                  <td><xsl:value-of select="position()"/></td>
                  <td>
                    <a href="{s:loc}">
                      <xsl:value-of select="s:loc"/>
                    </a>
                  </td>
                  <td><xsl:value-of select="s:lastmod"/></td>
                  <td><xsl:value-of select="s:changefreq"/></td>
                  <td><xsl:value-of select="s:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
