(function () {
  var h = window.h || window.React.createElement;

  var COLOR = {
    bg: "#F5F6FB",
    card: "#FFFFFF",
    border: "#DDE1EE",
    line: "#E4E7F1",
    ink: "#1B1F2E",
    inkMuted: "#5B6178",
    inkDim: "#8A90A6",
    purple: "#7C5CFA",
    cyan: "#0EA5A0",
    orange: "#F59E0B",
  };

  var FONT_HEADING = '"Space Grotesk", system-ui, sans-serif';
  var FONT_MONO = '"JetBrains Mono", monospace';

  function getIn(entry, path, fallback) {
    var value = entry.getIn(path);
    return value === undefined || value === null ? fallback : value;
  }

  function listToArray(value) {
    return value && value.toJS ? value.toJS() : [];
  }

  function firstAssetUrl(getAsset, images) {
    var arr = listToArray(images);
    if (!arr.length) return null;
    var asset = getAsset(arr[0]);
    return asset ? String(asset) : null;
  }

  function badge(text, color, extraStyle) {
    var style = Object.assign(
      {
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        borderRadius: 999,
        padding: "2px 10px",
        fontFamily: FONT_MONO,
        fontSize: 11,
        background: color + "1A",
        color: color,
        width: "fit-content",
      },
      extraStyle || {}
    );
    return h("span", { style: style }, text);
  }

  function page(children) {
    return h(
      "div",
      {
        style: {
          background: COLOR.bg,
          minHeight: "100%",
          padding: 24,
          boxSizing: "border-box",
          fontFamily: FONT_HEADING,
        },
      },
      children
    );
  }

  function card(children, extraStyle) {
    return h(
      "div",
      {
        style: Object.assign(
          {
            background: COLOR.card,
            border: "1px solid " + COLOR.border,
            borderRadius: 14,
            overflow: "hidden",
            boxShadow: "0 2px 10px -2px rgba(30,34,54,0.06)",
            maxWidth: 480,
          },
          extraStyle || {}
        ),
      },
      children
    );
  }

  // ---- Projects ----
  function ProjectPreview(props) {
    var entry = props.entry;
    var title = getIn(entry, ["data", "title"], "");
    var description = getIn(entry, ["data", "description"], "");
    var category = getIn(entry, ["data", "category"], "");
    var featured = getIn(entry, ["data", "featured"], false);
    var tech = listToArray(entry.getIn(["data", "tech"]));
    var imageUrl = firstAssetUrl(props.getAsset, entry.getIn(["data", "images"]));

    return page(
      card([
        imageUrl
          ? h("img", {
              key: "img",
              src: imageUrl,
              style: { width: "100%", height: 160, objectFit: "cover", display: "block" },
            })
          : h(
              "div",
              {
                key: "img-placeholder",
                style: {
                  height: 160,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#EEF0F8",
                  color: COLOR.inkDim,
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                },
              },
              "</>"
            ),
        h(
          "div",
          { key: "body", style: { padding: 20 } },
          h(
            "div",
            { style: { display: "flex", justifyContent: "space-between", gap: 8 } },
            h("h3", { style: { margin: 0, fontSize: 18, fontWeight: 700, color: COLOR.ink } }, title),
            featured ? badge("⭐ Öne Çıkan", COLOR.orange) : null
          ),
          category ? h("div", { style: { marginTop: 6 } }, badge(category, COLOR.purple)) : null,
          h(
            "p",
            {
              style: {
                marginTop: 10,
                fontSize: 14,
                lineHeight: 1.6,
                color: COLOR.inkMuted,
                fontFamily: FONT_HEADING,
              },
            },
            description
          ),
          tech.length > 0
            ? h(
                "div",
                { style: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 14 } },
                tech.map(function (t, i) {
                  return h(
                    "span",
                    {
                      key: i,
                      style: {
                        border: "1px solid " + COLOR.line,
                        borderRadius: 4,
                        padding: "2px 8px",
                        fontFamily: FONT_MONO,
                        fontSize: 11,
                        color: COLOR.cyan,
                      },
                    },
                    t
                  );
                })
              )
            : null
        ),
      ])
    );
  }

  // ---- Certificates & Events ----
  function CertificateEventPreview(props) {
    var entry = props.entry;
    var type = getIn(entry, ["data", "type"], "Sertifika");
    var title = getIn(entry, ["data", "title"], "");
    var organization = getIn(entry, ["data", "organization"], "");
    var date = getIn(entry, ["data", "date"], "");
    var description = getIn(entry, ["data", "description"], "");
    var category = getIn(entry, ["data", "category"], "");
    var imageUrl = firstAssetUrl(props.getAsset, entry.getIn(["data", "images"]));
    var typeColor = type === "Sertifika" ? COLOR.cyan : COLOR.orange;

    return page(
      card(
        [
          h(
            "div",
            { key: "row", style: { display: "flex", gap: 16, padding: 20 } },
            imageUrl
              ? h("img", {
                  src: imageUrl,
                  style: { width: 64, height: 64, borderRadius: 10, objectFit: "cover", flexShrink: 0 },
                })
              : h(
                  "div",
                  {
                    style: {
                      width: 64,
                      height: 64,
                      borderRadius: 10,
                      background: "#EEF0F8",
                      flexShrink: 0,
                    },
                  }
                ),
            h(
              "div",
              { style: { minWidth: 0 } },
              h(
                "div",
                { style: { display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" } },
                badge(type, typeColor),
                category ? badge(category, COLOR.purple) : null,
                h("span", { style: { fontFamily: FONT_MONO, fontSize: 12, color: COLOR.inkDim } }, date)
              ),
              h(
                "h3",
                { style: { margin: "8px 0 0", fontSize: 16, fontWeight: 700, color: COLOR.ink } },
                title
              ),
              h("p", { style: { margin: "2px 0 0", fontSize: 13, color: COLOR.inkMuted } }, organization),
              description
                ? h(
                    "p",
                    {
                      style: {
                        marginTop: 8,
                        fontSize: 13,
                        lineHeight: 1.6,
                        color: COLOR.inkMuted,
                      },
                    },
                    description
                  )
                : null
            )
          ),
        ],
        { maxWidth: 560 }
      )
    );
  }

  // ---- Journey ----
  function JourneyPreview(props) {
    var entry = props.entry;
    var date = getIn(entry, ["data", "date"], "");
    var title = getIn(entry, ["data", "title"], "");
    var description = getIn(entry, ["data", "description"], "");

    return page(
      h(
        "div",
        { style: { borderLeft: "2px solid " + COLOR.line, paddingLeft: 20, maxWidth: 480 } },
        h(
          "p",
          {
            style: {
              fontFamily: FONT_MONO,
              fontSize: 12,
              textTransform: "uppercase",
              color: COLOR.orange,
              margin: 0,
            },
          },
          date
        ),
        h(
          "h3",
          { style: { margin: "6px 0 0", fontSize: 18, fontWeight: 700, color: COLOR.ink } },
          title
        ),
        h(
          "p",
          { style: { marginTop: 8, fontSize: 14, lineHeight: 1.6, color: COLOR.inkMuted } },
          description
        )
      )
    );
  }

  // ---- Skills ----
  function SkillPreview(props) {
    var entry = props.entry;
    var name = getIn(entry, ["data", "name"], "");
    var category = getIn(entry, ["data", "category"], "");

    return page(
      h(
        "div",
        {
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: COLOR.card,
            border: "1px solid " + COLOR.border,
            borderRadius: 10,
            padding: "10px 16px",
            fontFamily: FONT_MONO,
            fontSize: 14,
            color: COLOR.ink,
          },
        },
        h("span", { style: { width: 8, height: 8, borderRadius: 999, background: COLOR.purple } }),
        name,
        category ? h("span", { style: { color: COLOR.inkDim, fontSize: 12 } }, "(" + category + ")") : null
      )
    );
  }

  // ---- Categories ----
  function CategoryPreview(props) {
    var entry = props.entry;
    var name = getIn(entry, ["data", "name"], "");
    var color = getIn(entry, ["data", "color"], COLOR.purple);
    var icon = getIn(entry, ["data", "icon"], "");

    return page(badge((icon ? icon + " " : "") + name, color, { fontSize: 14, padding: "6px 16px" }));
  }

  // ---- Featured slider ----
  function FeaturedPreview(props) {
    var entry = props.entry;
    var type = getIn(entry, ["data", "type"], "post");
    var title = getIn(entry, ["data", "title"], "");
    var description = getIn(entry, ["data", "description"], "");
    var platform = getIn(entry, ["data", "platform"], "");
    var projectRef = getIn(entry, ["data", "projectRef"], "");
    var eventRef = getIn(entry, ["data", "eventRef"], "");
    var imageUrl = firstAssetUrl(props.getAsset, entry.getIn(["data", "images"]));

    var displayTitle = title;
    var badgeText = "Paylaşım";
    if (type === "social") badgeText = platform || "Sosyal Medya";
    if (type === "project") {
      displayTitle = projectRef || "(Proje seçilmedi)";
      badgeText = "Proje";
    }
    if (type === "event") {
      displayTitle = eventRef || "(Sertifika/Etkinlik seçilmedi)";
      badgeText = "Sertifika/Etkinlik";
    }

    return page(
      h(
        "div",
        {
          style: {
            position: "relative",
            borderRadius: 16,
            overflow: "hidden",
            minHeight: 220,
            maxWidth: 640,
            display: "flex",
            alignItems: "flex-end",
            background: imageUrl
              ? "linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.15)), url(" + imageUrl + ") center/cover"
              : "linear-gradient(135deg, " + COLOR.purple + "22, " + COLOR.cyan + "22)",
          },
        },
        h(
          "div",
          { style: { padding: 24, color: imageUrl ? "#fff" : COLOR.ink } },
          badge(badgeText, COLOR.purple, { background: "#ffffff", color: COLOR.purple }),
          h(
            "h2",
            { style: { margin: "10px 0 0", fontSize: 24, fontWeight: 800 } },
            displayTitle || "(Başlık yok)"
          ),
          type !== "project" && type !== "event" && description
            ? h(
                "p",
                {
                  style: {
                    marginTop: 8,
                    fontSize: 14,
                    lineHeight: 1.5,
                    maxWidth: 440,
                    opacity: 0.9,
                  },
                },
                description
              )
            : null
        )
      )
    );
  }

  if (window.CMS) {
    window.CMS.registerPreviewStyle("/admin/preview.css");
    window.CMS.registerPreviewTemplate("projects", ProjectPreview);
    window.CMS.registerPreviewTemplate("certificates_events", CertificateEventPreview);
    window.CMS.registerPreviewTemplate("journey", JourneyPreview);
    window.CMS.registerPreviewTemplate("skills", SkillPreview);
    window.CMS.registerPreviewTemplate("categories", CategoryPreview);
    window.CMS.registerPreviewTemplate("featured", FeaturedPreview);
  }
})();
