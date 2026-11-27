import type { ToolEntry } from "./types";

// Branding and design tools
export const branding: ToolEntry[] = [
  {
    slug: "domain-name-generator",
    name: "Domain Name Generator",
    category: "branding",
    icon: "palette",
    summary:
      "Short, brandable domain ideas from your keywords, for .com, .io, .app and more.",
    seoTitle: "Free Domain Name Generator for Startups",
    seoDescription:
      "Generate short, brandable domain name ideas from your keywords for .com, .io, .app, .co, .dev and .ai. Free domain name generator.",
    intro:
      "Type a couple of keywords and get short domain ideas for the ending you want.",
    steps: [
      "Enter one to three keywords.",
      "Pick a domain ending.",
      'Click "More ideas" for new combinations.',
      "Check your favourites at a domain registrar.",
    ],
    sections: [
      {
        h: "Choosing a domain",
        list: [
          "Short and easy to spell after hearing it once.",
          "No hyphens or numbers.",
          ".com is still the most trusted; .io, .app and .ai are common for tech products.",
          "Avoid names close to existing brands.",
        ],
      },
      {
        h: "Name first, domain second",
        p: [
          'Find a name you love with the [startup name generator](/tools/startup-name-generator) or the [app name generator](/tools/app-name-generator), then test it with the [brand name checker](/tools/brand-name-checker). Prefixes like "get" or "try" help when the plain .com is taken.',
        ],
      },
    ],
    faqs: [
      {
        q: "Does the generator check availability?",
        a: "No. It suggests names; check availability at any domain registrar.",
      },
      {
        q: "Is .com still important?",
        a: "It's the most familiar ending, but many successful products use .io, .app, .co or .ai.",
      },
      {
        q: "Should my domain match my product name?",
        a: "Ideally, yes. If it's taken, add a short word like get, try or app.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "startup-name-generator",
      "app-name-generator",
      "brand-name-checker",
      "favicon-generator",
    ],
  },
  {
    slug: "app-name-generator",
    name: "App Name Generator",
    category: "branding",
    icon: "palette",
    summary:
      "Catchy app names from a few words, in compound, short or friendly styles.",
    seoTitle: "Free App Name Generator: catchy app name ideas",
    seoDescription:
      "Generate catchy, brandable app names from a few words about your app. Compound, short and friendly styles. Free app name generator.",
    intro:
      "Describe your app in a few words and get name ideas in different styles.",
    steps: [
      "Type a few words about your app.",
      "Pick a style.",
      'Click "More ideas" until one stands out.',
      "Test it with the brand name checker.",
    ],
    sections: [
      {
        h: "What makes a great app name",
        list: [
          "Easy to say and spell.",
          "Short enough to fit under an app icon (about 12 characters).",
          "Hints at what the app does, or is memorable on its own.",
          "Not too close to a big brand.",
        ],
      },
      {
        h: "Next steps",
        p: [
          "Check your favourite with the [brand name checker](/tools/brand-name-checker), find a domain with the [domain name generator](/tools/domain-name-generator), and write the listing with the [app store description generator](/tools/app-store-description-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should an app name be?",
        a: "Short: under 12 characters shows in full under the icon on most phones.",
      },
      {
        q: "Can I use a name another app uses?",
        a: "Avoid it. Search the app stores and trademark databases first.",
      },
      {
        q: "Should the name describe what the app does?",
        a: "It helps people understand it, but memorable invented names work too.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "startup-name-generator",
      "domain-name-generator",
      "brand-name-checker",
      "app-store-description-generator",
    ],
  },
  {
    slug: "brand-name-checker",
    name: "Brand Name Checker",
    category: "branding",
    icon: "palette",
    summary:
      "Score a name idea for length, spelling and pronunciation, with domains to check.",
    seoTitle: "Free Brand Name Checker for Startups",
    seoDescription:
      "Check your startup or brand name idea: length, numbers, hyphens, how easy it is to say, plus the domains to look up. Free brand name checker.",
    intro: "Type a name idea to score it and see which domains to look up.",
    steps: [
      "Type your name idea.",
      "Read the checks and the score.",
      "Look up the listed domains and search trademark databases.",
    ],
    sections: [
      {
        h: "The radio test",
        p: [
          "Say the name to a friend without spelling it. Can they type it into a browser? Names that pass this test spread by word of mouth.",
        ],
      },
      {
        h: "Before you commit",
        list: [
          "Search app stores and social handles.",
          "Search your country's trademark database.",
          "Make sure it doesn't mean something odd in another language.",
          "Grab a matching domain: try the [domain name generator](/tools/domain-name-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "Does this check trademarks?",
        a: "No. Search your country's trademark office database, or ask a lawyer for important names.",
      },
      {
        q: "What's a good length for a brand name?",
        a: "4–10 letters is easiest to remember and type.",
      },
      {
        q: "Are numbers in names bad?",
        a: "They cause confusion when said out loud (4 or four?). Avoid them unless they're core to the brand.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "startup-name-generator",
      "domain-name-generator",
      "app-name-generator",
    ],
  },
  {
    slug: "color-palette-generator",
    name: "Color Palette Generator",
    category: "branding",
    icon: "palette",
    summary:
      "A brand palette and a full 50–900 shade scale from one color, with CSS variables.",
    seoTitle: "Free Brand Color Palette Generator",
    seoDescription:
      "Generate a brand color palette from one color: analogous, complementary, triadic or shades, with a 50–900 scale and CSS variables. Free.",
    intro:
      "Pick your brand color and a scheme to get a palette, a full shade scale and CSS variables.",
    steps: [
      "Pick your main brand color.",
      "Choose a scheme.",
      'Click "More ideas" for variations.',
      "Copy the CSS variables into your project.",
    ],
    sections: [
      {
        h: "Color schemes explained",
        list: [
          "Analogous: neighbouring colors; calm and cohesive.",
          "Complementary: opposite colors; bold contrast.",
          "Triadic: three evenly spaced colors; playful.",
          "Shades: one color, lighter to darker; clean and simple.",
        ],
      },
      {
        h: "Make it accessible",
        p: [
          "Check text on every background with the [color contrast checker](/tools/color-contrast-checker). Build gradients from your palette with the [CSS gradient generator](/tools/css-gradient-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How many colors does a brand need?",
        a: "One main color, one or two accents, and neutrals for text and backgrounds.",
      },
      {
        q: "What are the 50–900 shades for?",
        a: "A shade scale gives you light backgrounds, borders, hover states and dark text, all in your brand color.",
      },
      {
        q: "Can I enter a hex code?",
        a: "Yes. Type it in the box next to the color picker.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "color-contrast-checker",
      "css-gradient-generator",
      "hex-rgb-converter",
      "favicon-generator",
    ],
  },
  {
    slug: "color-contrast-checker",
    name: "Color Contrast Checker",
    category: "branding",
    icon: "palette",
    summary:
      "WCAG contrast ratio for text and background, with AA and AAA results.",
    seoTitle: "Free Color Contrast Checker (WCAG AA & AAA)",
    seoDescription:
      "Check the contrast ratio between text and background colors against WCAG AA and AAA for normal and large text, with a live preview. Free.",
    intro:
      "Pick a text and background color to see the contrast ratio and whether it passes WCAG.",
    steps: [
      "Pick or type your text color.",
      "Pick or type your background color.",
      "Read the ratio and the pass or fail results.",
    ],
    sections: [
      {
        h: "WCAG contrast rules",
        list: [
          "AA, normal text: at least 4.5:1.",
          "AA, large text (about 24px, or 19px bold): at least 3:1.",
          "AAA, normal text: at least 7:1.",
        ],
      },
      {
        h: "Why it matters",
        p: [
          "Low contrast is hard to read for many people, and for everyone on a phone in sunlight. Good contrast on buttons helps conversions too: try new button text from the [CTA generator](/tools/cta-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "What contrast ratio do I need?",
        a: "4.5:1 for normal text and 3:1 for large text to meet WCAG AA, the most common standard.",
      },
      {
        q: "Is white text on my brand color OK?",
        a: "Check it here. Many mid-tone brand colors fail with white text; a darker shade often fixes it.",
      },
      {
        q: "Does contrast apply to icons and buttons?",
        a: "Yes. Important icons and button borders should have at least 3:1 contrast.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "color-palette-generator",
      "hex-rgb-converter",
      "css-gradient-generator",
      "cta-generator",
    ],
  },
  {
    slug: "favicon-generator",
    name: "Favicon Generator",
    category: "branding",
    icon: "palette",
    summary:
      "Make a letter favicon in your colors and download every size as PNG.",
    seoTitle: "Free Favicon Generator from Text",
    seoDescription:
      "Create a favicon from one or two letters in your brand colors and download PNGs in 16, 32, 48, 180, 192 and 512 sizes, plus the HTML. Free.",
    intro:
      "Type one or two letters, pick colors, and download your favicon in every size you need.",
    steps: [
      "Type one or two letters.",
      "Pick a background and letter color.",
      "Choose square or round.",
      "Download the sizes and paste the HTML into your page.",
    ],
    sections: [
      {
        h: "Which sizes you need",
        list: [
          "16×16 and 32×32: browser tabs.",
          "180×180: Apple touch icon for home screens.",
          "192×192 and 512×512: Android and web app icons.",
        ],
      },
      {
        h: "Complete your brand",
        p: [
          "Pick colors with the [color palette generator](/tools/color-palette-generator), then use the 512 version as your logo when you [launch on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the favicon made on a server?",
        a: "No. It's drawn in your browser and downloaded straight to your device.",
      },
      {
        q: "Do I still need a favicon.ico file?",
        a: "Modern browsers use PNG favicons. An .ico file only helps very old browsers.",
      },
      {
        q: "Can I use an emoji?",
        a: "Yes, type an emoji as the letter. It's drawn with your device's emoji font.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "color-palette-generator",
      "app-name-generator",
      "domain-name-generator",
      "meta-tag-generator",
    ],
  },
  {
    slug: "css-gradient-generator",
    name: "CSS Gradient Generator",
    category: "branding",
    icon: "palette",
    summary:
      "Linear and radial CSS gradients with a live preview and copy-ready code.",
    seoTitle: "Free CSS Gradient Generator",
    seoDescription:
      "Create linear and radial CSS gradients from two colors with any angle, see a live preview and copy the CSS. Free gradient generator.",
    intro:
      "Pick two colors and an angle to build a CSS gradient and copy the code.",
    steps: [
      "Pick a start and end color.",
      "Choose linear or radial.",
      "Set the angle for linear gradients.",
      "Copy the CSS.",
    ],
    sections: [
      {
        h: "Gradient tips",
        list: [
          "Neighbouring colors make smooth, modern gradients.",
          "Keep text readable: check it with the [color contrast checker](/tools/color-contrast-checker).",
          "The plain background line is a fallback for very old browsers.",
        ],
      },
      {
        h: "Build a full palette",
        p: [
          "Start from your brand color in the [color palette generator](/tools/color-palette-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "What angle should I use?",
        a: "135deg (top-left to bottom-right) is a popular, natural-looking default.",
      },
      {
        q: "Do gradients work in all browsers?",
        a: "Yes. CSS gradients work in every modern browser.",
      },
      {
        q: "Can I add more colors?",
        a: "Yes: add more color stops to the CSS, like linear-gradient(135deg, #a 0%, #b 50%, #c 100%).",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "color-palette-generator",
      "color-contrast-checker",
      "hex-rgb-converter",
    ],
  },
  {
    slug: "hex-rgb-converter",
    name: "HEX to RGB Converter",
    category: "branding",
    icon: "palette",
    summary:
      "Convert colors between HEX, RGB and HSL, and get the best text color.",
    seoTitle: "Free HEX to RGB & HSL Color Converter",
    seoDescription:
      "Convert colors between HEX, RGB and HSL instantly, with a swatch and the best text color (black or white) for that background. Free.",
    intro:
      "Paste a color in HEX, RGB or HSL and get every format, plus the most readable text color.",
    steps: [
      "Paste a color like #7c5cff or rgb(124, 92, 255).",
      "Copy the format you need.",
    ],
    sections: [
      {
        h: "Color formats",
        list: [
          "HEX: #7c5cff, common in design tools and CSS.",
          "RGB: rgb(124, 92, 255), red, green and blue from 0 to 255.",
          "HSL: hsl(252, 100%, 68%), hue, saturation and lightness, easiest to tweak by hand.",
        ],
      },
      {
        h: "More color tools",
        p: [
          "Build a palette with the [color palette generator](/tools/color-palette-generator) and test readability with the [color contrast checker](/tools/color-contrast-checker).",
        ],
      },
    ],
    faqs: [
      {
        q: "Does it accept 3-digit hex codes?",
        a: "Yes. #fff becomes #ffffff.",
      },
      {
        q: "Which format should I use in CSS?",
        a: "Any of them works. HSL is handy when you want lighter or darker versions of one color.",
      },
      {
        q: "How is the best text color chosen?",
        a: "It picks black or white, whichever has higher contrast with your color.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "color-palette-generator",
      "color-contrast-checker",
      "css-gradient-generator",
    ],
  },
];
