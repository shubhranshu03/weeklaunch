import type { ToolEntry } from "./types";

const local = {
  q: "Is my data sent anywhere?",
  a: "No. Everything runs in your browser, so nothing you paste leaves your device.",
};

// Developer utilities, plus the launch time-zone tool
export const developer: ToolEntry[] = [
  {
    slug: "json-formatter",
    name: "JSON Formatter & Validator",
    category: "developer",
    icon: "code",
    summary: "Format, minify and validate JSON, with clear error messages.",
    seoTitle: "Free JSON Formatter & Validator Online",
    seoDescription:
      "Format, beautify, minify and validate JSON in your browser, with readable error messages. Free online JSON formatter with download.",
    intro:
      "Paste JSON to check it's valid, then format it with spaces or tabs, or minify it.",
    steps: [
      "Paste your JSON.",
      "Choose an indent, or Minify.",
      "Fix any error shown, then copy or download the result.",
    ],
    sections: [
      {
        h: "Common JSON errors",
        list: [
          "A comma after the last item in a list or object.",
          "Single quotes instead of double quotes.",
          "Keys without quotes.",
          "Comments, which JSON doesn't allow.",
        ],
      },
      {
        h: "Working with APIs",
        p: [
          "IndieShip has a free public API and an MCP server for AI assistants, both returning JSON. See the [developer docs](/developers).",
        ],
      },
    ],
    faqs: [
      {
        q: "What does minify do?",
        a: "It removes spaces and line breaks to make the JSON as small as possible, for sending over the network.",
      },
      {
        q: "Can it handle large files?",
        a: "Yes, up to what your browser can hold, usually many megabytes.",
      },
      {
        q: "Does it sort keys?",
        a: "No. It keeps your keys in their original order.",
      },
      local,
    ],
    related: [
      "base64-encoder",
      "url-encoder",
      "uuid-generator",
      "timestamp-converter",
    ],
  },
  {
    slug: "base64-encoder",
    name: "Base64 Encoder & Decoder",
    category: "developer",
    icon: "code",
    summary:
      "Encode text to Base64 or decode it back, with URL-safe output and emoji support.",
    seoTitle: "Free Base64 Encode & Decode Online",
    seoDescription:
      "Encode text to Base64 or decode Base64 to text in your browser, with UTF-8 and emoji support and URL-safe output. Free Base64 tool.",
    intro: "Encode any text to Base64, or decode Base64 back to readable text.",
    steps: [
      "Choose Encode or Decode.",
      "Paste your text or Base64.",
      "Tick URL-safe if it goes in a URL.",
      "Copy the result.",
    ],
    sections: [
      {
        h: "What Base64 is for",
        p: [
          "Base64 turns any data into plain letters and numbers so it can travel through systems built for text: email attachments, data URLs, API tokens and config files. It isn't encryption; anyone can decode it.",
        ],
      },
      {
        h: "URL-safe Base64",
        p: [
          "Standard Base64 uses + and /, which mean something in URLs. URL-safe Base64 uses - and _ instead and drops the = padding. For other special characters in URLs, use the [URL encoder](/tools/url-encoder).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Base64 secure?",
        a: "No. It's encoding, not encryption. Never use it to hide passwords or secrets.",
      },
      {
        q: "Does it support emoji and accents?",
        a: "Yes. Text is converted to UTF-8 first, so any character works.",
      },
      {
        q: "Why is the Base64 longer than my text?",
        a: "Base64 output is about a third larger than the original.",
      },
      local,
    ],
    related: [
      "url-encoder",
      "json-formatter",
      "password-generator",
      "uuid-generator",
    ],
  },
  {
    slug: "url-encoder",
    name: "URL Encoder & Decoder",
    category: "developer",
    icon: "code",
    summary: "Percent-encode text for URLs or decode it back.",
    seoTitle: "Free URL Encode & Decode Online",
    seoDescription:
      "Percent-encode text for URLs and query strings, or decode encoded URLs back to readable text. Free online URL encoder and decoder.",
    intro:
      "Encode spaces and special characters for use in a URL, or decode an encoded URL.",
    steps: [
      "Choose Encode or Decode.",
      "Choose whether it's a full URL or one part of it.",
      "Paste your text and copy the result.",
    ],
    sections: [
      {
        h: "When to encode",
        p: [
          'URLs can only contain certain characters. Spaces, &, ?, # and non-English letters inside a query value must be percent-encoded, or they break the link. Encode one value at a time with "part of a URL"; use "full URL" only to clean up a whole address.',
        ],
      },
      {
        h: "Building tracking links?",
        p: [
          "The [UTM builder](/tools/utm-builder) encodes campaign values for you.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between the two encode options?",
        a: '"Part of a URL" encodes everything, including / ? & =. "Full URL" keeps those so the address still works.',
      },
      {
        q: "Why do spaces become %20?",
        a: "%20 is the encoded form of a space. In query strings you may also see + used for spaces.",
      },
      {
        q: "Why does decoding fail?",
        a: "A % followed by characters that aren't a valid code, like %ZZ, can't be decoded.",
      },
      local,
    ],
    related: [
      "utm-builder",
      "base64-encoder",
      "slug-generator",
      "json-formatter",
    ],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    category: "developer",
    icon: "code",
    summary:
      "Generate random v4 UUIDs in bulk, with uppercase and no-dash options.",
    seoTitle: "Free UUID Generator (v4, bulk)",
    seoDescription:
      "Generate random version 4 UUIDs (GUIDs) in bulk, up to 500 at once, with uppercase and no-dash options. Free, made in your browser.",
    intro:
      "Generate one or hundreds of random UUIDs, then copy or download them.",
    steps: [
      "Choose how many you need.",
      "Pick uppercase or no dashes if needed.",
      'Click "More ideas" for a new batch, then copy or download.',
    ],
    sections: [
      {
        h: "What is a UUID?",
        p: [
          "A UUID (or GUID) is a 128-bit identifier that's practically guaranteed to be unique. Version 4 UUIDs are random, so different systems can create IDs without talking to each other.",
        ],
      },
      {
        h: "Made securely",
        p: [
          "These UUIDs come from your browser's secure random generator. Need a password instead? Use the [password generator](/tools/password-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "Can two UUIDs ever be the same?",
        a: "In theory, but the chance is so tiny it's ignored in practice.",
      },
      {
        q: "What's the difference between UUID and GUID?",
        a: "They're the same thing. GUID is the name Microsoft uses.",
      },
      {
        q: "Should I use UUIDs as database IDs?",
        a: "They're great when IDs are created in many places. Some databases prefer time-ordered IDs for speed.",
      },
      local,
    ],
    related: [
      "password-generator",
      "json-formatter",
      "timestamp-converter",
      "base64-encoder",
    ],
  },
  {
    slug: "password-generator",
    name: "Strong Password Generator",
    category: "developer",
    icon: "code",
    summary:
      "Strong random passwords made in your browser, with a strength score.",
    seoTitle: "Free Strong Password Generator",
    seoDescription:
      "Generate strong random passwords in your browser with a secure random generator. Choose length, numbers and symbols, and see the strength. Free.",
    intro:
      "Choose a length and characters to generate strong passwords. Nothing leaves your device.",
    steps: [
      "Set the length: 16 or more is strong.",
      "Choose letters, numbers and symbols.",
      'Copy one, and click "More ideas" for new ones.',
      "Save it in a password manager.",
    ],
    sections: [
      {
        h: "What makes a password strong",
        list: [
          "Length matters most: 16+ characters.",
          "Random, not words or patterns.",
          "Different for every account.",
          "Stored in a password manager, not reused.",
        ],
      },
      {
        h: "How strength is measured",
        p: [
          "Strength is shown in bits of entropy: length × log₂(number of possible characters). 80 bits or more is very strong for most uses.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are these passwords safe to use?",
        a: "Yes. They're created with your browser's secure random generator, and they're never sent anywhere.",
      },
      {
        q: "How long should a password be?",
        a: "At least 16 characters for important accounts.",
      },
      {
        q: "Why avoid look-alike characters?",
        a: "Characters like 0 and O, or l and 1, are easy to mix up when typing a password by hand.",
      },
      local,
    ],
    related: ["uuid-generator", "base64-encoder", "json-formatter"],
  },
  {
    slug: "timestamp-converter",
    name: "Unix Timestamp Converter",
    category: "developer",
    icon: "code",
    summary: "Convert Unix timestamps to dates and dates to timestamps.",
    seoTitle: "Free Unix Timestamp Converter (Epoch to Date)",
    seoDescription:
      "Convert Unix timestamps (seconds or milliseconds) to readable dates in UTC and your time zone, or dates to timestamps. Free epoch converter.",
    intro: "Paste a Unix timestamp or a date to see it in every common format.",
    steps: [
      "Paste a timestamp in seconds or milliseconds, or type a date.",
      "Copy the format you need.",
    ],
    sections: [
      {
        h: "What is a Unix timestamp?",
        p: [
          "A Unix timestamp counts seconds since 1 January 1970 at midnight UTC. It's how most systems store time, because it's the same everywhere. Some tools use milliseconds instead: those numbers are 1,000 times larger.",
        ],
      },
      {
        h: "Planning across time zones?",
        p: [
          "The [launch time converter](/tools/launch-time-converter) shows one moment in cities around the world.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if a timestamp is in seconds or milliseconds?",
        a: "Current timestamps in seconds have 10 digits; in milliseconds, 13. The converter detects which one you pasted.",
      },
      {
        q: "What time zone is a Unix timestamp in?",
        a: "None: it's always counted from UTC. Converting to a time zone only changes how it's displayed.",
      },
      {
        q: "What is ISO 8601?",
        a: "A standard date format like 2026-11-27T14:30:00.000Z, easy for both people and computers to read.",
      },
      local,
    ],
    related: ["launch-time-converter", "json-formatter", "uuid-generator"],
  },
  {
    slug: "launch-time-converter",
    name: "Launch Time Zone Converter",
    category: "launch",
    icon: "clock",
    summary:
      "See your launch time in San Francisco, New York, London, India, Tokyo and more.",
    seoTitle: "Free Launch Time Zone Converter",
    seoDescription:
      "Convert your product launch time across time zones: San Francisco, New York, London, Berlin, India, Singapore, Tokyo and Sydney. Free.",
    intro:
      "Pick a date and time in any zone to see when it happens around the world, including your own time.",
    steps: [
      "Pick the date and time.",
      "Choose which time zone it's in.",
      "Read the local time in each city.",
      "Plan your posts for when your audience is awake.",
    ],
    sections: [
      {
        h: "When IndieShip launch days start",
        p: [
          "Every IndieShip launch day runs from midnight to midnight UTC, and the tool starts at the next one. Your launch is live for the whole day, so the best time to share is when your audience is online.",
        ],
      },
      {
        h: "Plan your launch",
        list: [
          "Pick your date with the [launch date planner](/tools/launch-date-planner).",
          "Write your posts with the [launch tweet generator](/tools/launch-tweet-generator).",
          "Follow the [launch checklist](/tools/launch-checklist).",
          "[Submit your launch](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "Does it handle daylight saving time?",
        a: "Yes. It uses your browser's time zone data, which includes daylight saving rules.",
      },
      {
        q: "What's the best time to share a launch?",
        a: "Early in the day for your main audience, often US morning. Then share again later for other regions.",
      },
      {
        q: "Can I add my own city?",
        a: "Your own time zone is always shown at the top, detected from your device.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "launch-date-planner",
      "launch-checklist",
      "timestamp-converter",
      "launch-tweet-generator",
    ],
  },
];
