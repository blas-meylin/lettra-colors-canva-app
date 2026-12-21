// LETTRA COLORS - FONDO PLANO NATIVO + LOMOS Y TEXTOS (BORDE BLANCO)

// Paletas + textos de contraportada + datos en todas las páginas.

// Recursos faltantes: detección y recuperación automática, sin controles de diagnóstico.

import {
  Alert,
  Box,
  Button,
  FormField,
  Rows,
  Select,
  Text,
  TextInput,
  Title,
} from "@canva/app-ui-kit";

import { getTemporaryUrl, upload } from "@canva/asset";

import { openDesign } from "@canva/design";

import { useMemo, useRef, useState } from "react";
import {
  createIntl,
  defineMessage,
  useIntl,
  type MessageDescriptor,
} from "react-intl";

// Spanish preview for local development only. Production continues to use
// Canva's locale and translation catalog, with English source messages.
const SPANISH_PREVIEW_MESSAGES: Record<string, string> =
  process.env.NODE_ENV === "development"
    ? {
        "Applying {palette}…": "Aplicando {palette}…",
        "Pages {firstPage} and {secondPage} now use {palette}.":
          "Las páginas {firstPage} y {secondPage} ahora usan {palette}.",
        "We couldn't change: {parts}. Check they're unlocked, then try again.":
          "No pudimos cambiar: {parts}. Revisa que no estén bloqueados e inténtalo de nuevo.",
        "We couldn't change pages {firstPage} and {secondPage}. Unlock them and try again.":
          "No pudimos cambiar las páginas {firstPage} y {secondPage}. Desbloquéalas e inténtalo de nuevo.",
        "The back cover is missing. Add it on the next page and try again.":
          "Falta la contraportada. Agrégala en la página siguiente e inténtalo de nuevo.",
        "We can't use this type of page. Open a Lettra cover and try again.":
          "No podemos usar este tipo de página. Abre una portada de Lettra e inténtalo de nuevo.",
        "Canva is busy. Wait a minute and try again.":
          "Canva está ocupado. Espera un minuto e inténtalo de nuevo.",
        "We couldn't apply the palette. Try again in a few moments.":
          "No pudimos aplicar la paleta. Inténtalo de nuevo en unos momentos.",
        "{pageCount, plural, one {We couldn't change this page: {pages}. Unlock it and try again.} other {We couldn't change these pages: {pages}. Unlock them and try again.}}":
          "{pageCount, plural, one {No pudimos cambiar esta página: {pages}. Desbloquéala e inténtalo de nuevo.} other {No pudimos cambiar estas páginas: {pages}. Desbloquéalas e inténtalo de nuevo.}}",
        background: "fondo",
        "side strip": "franja lateral",
        "back cover text": "texto de la contraportada",
        illustrations: "ilustraciones",
        spine: "lomo",
        "spine text": "texto del lomo",
        "Enter a first name, last name, or grade.":
          "Escribe un nombre, apellido o grado.",
        "Checking your pages…": "Revisando tus páginas…",
        "Checking that the text fits…": "Revisando que el texto quepa…",
        "The text may not fit on {pageCount, plural, one {# page} other {# pages}}. Check page {firstPage} first and make the text smaller.":
          "Quizá el texto no quepa en {pageCount, plural, one {# página} other {# páginas}}. Revisa primero la página {firstPage} y achica el texto.",
        "Checked {checkedCount} of {totalCount, plural, one {# page} other {# pages}}…":
          "Revisadas {checkedCount} de {totalCount, plural, one {# página} other {# páginas}}…",
        "We updated the student details on {pageCount, plural, one {# page} other {# pages}}.":
          "Actualizamos los datos en {pageCount, plural, one {# página} other {# páginas}}.",
        "We couldn't find a place for: {fields}. Check that text in your template.":
          "No encontramos dónde poner: {fields}. Revisa ese texto en tu plantilla.",
        "We couldn't find NOMBRES, APELLIDOS, or GRADO. Use a template that still has those words.":
          "No encontramos NOMBRES, APELLIDOS ni GRADO. Usa una plantilla que aún tenga esas palabras.",
        "We couldn't apply the details. Try again in a few moments.":
          "No pudimos aplicar los datos. Inténtalo de nuevo en unos momentos.",
        "Apply cover palette": "Aplicar paleta",
        "First names": "Nombres",
        "Last names": "Apellidos",
        Grade: "Grado completo",
        "Apply details to all pages": "Aplicar datos a todas las páginas",
        "Only the fields you fill in will change.":
          "Solo cambiarán los campos que llenes.",
        "Sky blue": "Celeste",
        Blue: "Azul",
        "Navy blue": "Azul marino",
        Red: "Rojo",
        Purple: "Morado",
        Yellow: "Amarillo",
        Orange: "Naranja",
        Green: "Verde",
        White: "Blanco",
        Cream: "Crema",
        Pink: "Rosado",
        Gold: "Dorado",
        Black: "Negro",
        "Lime green": "Verde limón",
        "Dark green": "Verde oscuro",
        "Light green": "Verde claro",
        Turquoise: "Turquesa",
        Fuchsia: "Fucsia",
        Silver: "Plateado",
        Lilac: "Lila",
        Brown: "Marrón",
        "Grade 3, Class A": "5 años o 3° A",
        "Cover colors": "Colores de portada",
        "Open a Lettra cover or back cover.":
          "Abre una portada o contraportada de Lettra.",
        Palette: "Paleta",
        "Search by color name": "Buscar por nombre de color",
        "Student details": "Datos del alumno",
      }
    : {};

type LettraIntl = {
  locale: string;
  formatMessage: (
    descriptor: MessageDescriptor,
    values?: Record<string, string | number | boolean>,
  ) => string;
  formatList: (values: string[]) => string;
};

function useLettraIntl(): LettraIntl {
  const canvaIntl = useIntl();
  const previewIntl = useMemo(
    () =>
      createIntl({
        locale: "es-PE",
        defaultLocale: "en",
        messages: SPANISH_PREVIEW_MESSAGES,
      }),
    [],
  );
  return useMemo(
    () => ({
      locale:
        process.env.NODE_ENV === "development" ? "es-PE" : canvaIntl.locale,
      formatMessage: (
        descriptor: MessageDescriptor,
        values?: Record<string, string | number | boolean>,
      ) => {
        const source = descriptor.defaultMessage;
        if (
          process.env.NODE_ENV === "development" &&
          typeof source === "string" &&
          Object.hasOwnProperty.call(SPANISH_PREVIEW_MESSAGES, source)
        ) {
          const previewMessage = { ...descriptor, id: source };
          return previewIntl.formatMessage(previewMessage, values);
        }
        return canvaIntl.formatMessage(descriptor, values);
      },
      formatList: (values: string[]) =>
        (process.env.NODE_ENV === "development"
          ? previewIntl
          : canvaIntl
        ).formatList(values, { type: "conjunction" }),
    }),
    [canvaIntl, previewIntl],
  );
}

class LocalizedError extends Error {
  constructor(readonly descriptor: MessageDescriptor) {
    super(
      typeof descriptor.defaultMessage === "string"
        ? descriptor.defaultMessage
        : "Design operation failed.",
    );
    this.name = "LocalizedError";
  }
}

type Palette = {
  label: string;

  value: string;

  light: string;

  dark: string;

  accent: string;

  strip: string;

  white?: boolean;
};

const PALETTE_DEFINITIONS: (Omit<Palette, "label"> & {
  label: MessageDescriptor;
})[] = [
  {
    label: defineMessage({
      defaultMessage: "Sky blue",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "celeste",
    light: "#A8E0F2",
    dark: "#60BBDD",
    accent: "#168FBE",
    strip: "#119ACD",
  },

  {
    label: defineMessage({
      defaultMessage: "Blue",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "azul",
    light: "#759BE8",
    dark: "#4379D1",
    accent: "#19478D",
    strip: "#12489E",
  },

  {
    label: defineMessage({
      defaultMessage: "Navy blue",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "azul-marino",
    light: "#365B91",
    dark: "#294775",
    accent: "#6999D5",
    strip: "#173B73",
  },

  {
    label: defineMessage({
      defaultMessage: "Red",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "rojo",
    light: "#E63B43",
    dark: "#D94B42",
    accent: "#7F1421",
    strip: "#C41120",
  },

  {
    label: defineMessage({
      defaultMessage: "Purple",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "morado",
    light: "#AC72D9",
    dark: "#8C51C6",
    accent: "#652A9E",
    strip: "#7835B6",
  },

  {
    label: defineMessage({
      defaultMessage: "Yellow",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "amarillo",
    light: "#FFEC9B",
    dark: "#F5C83E",
    accent: "#B88C00",
    strip: "#FFD400",
  },

  {
    label: defineMessage({
      defaultMessage: "Orange",
      description:
        "Color name in the palette dropdown for a notebook cover. The color, not the fruit. Max. number of characters: 25",
    }),
    value: "naranja",
    light: "#FFAA63",
    dark: "#EB8B3F",
    accent: "#BD540C",
    strip: "#F47716",
  },

  {
    label: defineMessage({
      defaultMessage: "Green",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "verde",
    light: "#A6DDB0",
    dark: "#57AD68",
    accent: "#216F38",
    strip: "#218D40",
  },

  {
    label: defineMessage({
      defaultMessage: "White",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "blanco",
    light: "#FFFFFF",
    dark: "#FFFFFF",
    accent: "#D9DEE3",
    strip: "#F9F9F9",
    white: true,
  },

  {
    label: defineMessage({
      defaultMessage: "Cream",
      description:
        "Color name in the palette dropdown for a notebook cover. The off-white color, not the food. Max. number of characters: 25",
    }),
    value: "crema",
    light: "#F3E2C8",
    dark: "#E9CDA6",
    accent: "#B48248",
    strip: "#D2A679",
  },

  {
    label: defineMessage({
      defaultMessage: "Pink",
      description:
        "Color name in the palette dropdown for a notebook cover. The color, not the flower. Max. number of characters: 25",
    }),
    value: "rosado",
    light: "#F6AED2",
    dark: "#E77BAD",
    accent: "#BA347C",
    strip: "#E44F98",
  },

  {
    label: defineMessage({
      defaultMessage: "Gold",
      description:
        "Color name in the palette dropdown for a notebook cover. The metallic color, not the metal. Max. number of characters: 25",
    }),
    value: "dorado",
    light: "#F7D583",
    dark: "#C8943D",
    accent: "#95601D",
    strip: "#C68D2C",
  },

  {
    label: defineMessage({
      defaultMessage: "Black",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "negro",
    light: "#555555",
    dark: "#171717",
    accent: "#888888",
    strip: "#050505",
  },

  {
    label: defineMessage({
      defaultMessage: "Lime green",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "verde-limon",
    light: "#DCF295",
    dark: "#A6CF3F",
    accent: "#668B10",
    strip: "#96C91A",
  },

  {
    label: defineMessage({
      defaultMessage: "Dark green",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "verde-oscuro",
    light: "#78AD89",
    dark: "#3C8C57",
    accent: "#155331",
    strip: "#176B39",
  },

  {
    label: defineMessage({
      defaultMessage: "Light green",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "verde-claro",
    light: "#A8E38C",
    dark: "#8DCF96",
    accent: "#57B64E",
    strip: "#6FB34E",
  },

  {
    label: defineMessage({
      defaultMessage: "Turquoise",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "turquesa",
    light: "#A5E7E1",
    dark: "#4BC7BE",
    accent: "#087F80",
    strip: "#089F9B",
  },

  {
    label: defineMessage({
      defaultMessage: "Fuchsia",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "fucsia",
    light: "#EB65B5",
    dark: "#DA4E9B",
    accent: "#CD258E",
    strip: "#C00880",
  },

  {
    label: defineMessage({
      defaultMessage: "Silver",
      description:
        "Color name in the palette dropdown for a notebook cover. The metallic color, not the metal. Max. number of characters: 25",
    }),
    value: "plateado",
    light: "#C8D1DF",
    dark: "#9BA9BC",
    accent: "#697C96",
    strip: "#8494AC",
  },

  {
    label: defineMessage({
      defaultMessage: "Lilac",
      description:
        "Color name in the palette dropdown for a notebook cover. The color, not the flower. Max. number of characters: 25",
    }),
    value: "lila",
    light: "#DAC2F6",
    dark: "#B7A0E5",
    accent: "#8055B8",
    strip: "#9872D0",
  },

  {
    label: defineMessage({
      defaultMessage: "Brown",
      description:
        "Color name in the palette dropdown for a notebook cover. Max. number of characters: 25",
    }),
    value: "marron",
    light: "#B07B51",
    dark: "#9D6037",
    accent: "#955128",
    strip: "#763D1D",
  },
];

const PREFIX = "lettra-colors:v21:";

const OLD_PREFIXES = Array.from(
  { length: 14 },
  (_, i) => `lettra-colors:v${20 - i}:`,
);

const memory = new Map<string, string>();

const svgCache = new Map<string, SvgInfo | null>();

const urlCache = new Map<
  string,
  { promise: Promise<string>; expires: number }
>();

let nextRequest = 0;

//* Número de renovación. Conservamos referencias anteriores para reconocer*

//* los fondos ya colocados, pero generamos nuevos recursos cuando se solicite.*

const REFRESH_KEY = PREFIX + "asset-generation";

function readAssetGeneration(): number {
  try {
    const parsed = Number(localStorage.getItem(REFRESH_KEY) ?? "0");

    return Number.isInteger(parsed) && parsed >= 0 && parsed < 1000
      ? parsed
      : 0;
  } catch {
    return 0;
  }
}

let assetGeneration = readAssetGeneration();

function versionedAssetKey(base: string): string {
  return assetGeneration === 0 ? base : base + ":renovado" + assetGeneration;
}

function refreshAssets(): number {
  assetGeneration += 1;

  try {
    localStorage.setItem(REFRESH_KEY, String(assetGeneration));
  } catch {
    /** sesión actual **/
  }

  //* No eliminamos archivos de Canva, elementos de diseño, ni datos del alumno.*

  svgCache.clear();

  urlCache.clear();

  return assetGeneration;
}

type ColorContainer = {
  ref?: { type: string; color?: string };

  set?: (value: { type: "solid"; color: string } | undefined) => void;
};

type MediaContainer = {
  ref?: { type: string; imageRef?: string };

  set?: (
    value:
      | { type: "image"; imageRef: string; flipX: boolean; flipY: boolean }
      | undefined,
  ) => void;
};

type Fill = {
  colorContainer?: ColorContainer;
  mediaContainer?: MediaContainer;
};

type ElementData = {
  type: string;

  locked?: boolean;

  top: number;

  left: number;

  width: number;

  height: number;

  fill?: Fill;

  paths?: unknown;

  text?: {
    readPlaintext: () => string;

    replaceText: (
      bounds: { index: number; length: number },
      value: string,
    ) => unknown;

    formatText: (
      bounds: { index: number; length: number },
      formatting: { color: string },
    ) => void;

    readTextRegions: () => readonly {
      text: string;
      formatting?: { fontSize?: number };
    }[];

    formatParagraph: (
      bounds: { index: number; length: number },
      formatting: { fontSize: number },
    ) => void;
  };
};

type PageData = {
  type: string;

  id?: string;

  locked?: boolean;

  dimensions?: { width: number; height: number };

  background?: Fill;

  elements?: {
    toArray: () => readonly ElementData[];

    insertBefore: (
      reference: ElementData | undefined,
      state: never,
    ) => ElementData | undefined;

    moveBefore: (reference: ElementData | undefined, item: ElementData) => void;

    delete: (item: ElementData) => void;
  };
};

type SvgInfo = { originalRef: string; svg: string; fingerprint: string };

type PageFiguritas = { oldRef: string; info: SvgInfo } | null;

function readSaved(key: string): string | null {
  const cached = memory.get(key);

  if (cached) return cached;

  try {
    for (const prefix of [PREFIX, ...OLD_PREFIXES]) {
      const found = localStorage.getItem(prefix + key);

      if (found) {
        memory.set(key, found);
        return found;
      }
    }
  } catch {
    /** El almacenamiento puede no estar disponible. **/
  }

  return null;
}

function save(key: string, value: string): void {
  memory.set(key, value);

  try {
    localStorage.setItem(PREFIX + key, value);
  } catch {
    /** Continuar. **/
  }
}

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

const isRateLimit = (error: unknown) =>
  /rate.?limit|too many requests|429/i.test(String(error));

async function temporaryUrl(ref: string): Promise<string> {
  const cached = urlCache.get(ref);

  if (cached && cached.expires > Date.now()) return cached.promise;

  const promise = (async () => {
    for (let attempt = 0; attempt < 3; attempt++) {
      const now = Date.now();

      const scheduled = Math.max(now, nextRequest);

      nextRequest = scheduled + 650;

      if (scheduled > now) await sleep(scheduled - now);

      try {
        const result = await getTemporaryUrl({
          type: "image",
          ref: ref as never,
        });

        return result.url;
      } catch (error) {
        if (!isRateLimit(error) || attempt === 2) throw error;

        await sleep(2500 * (attempt + 1));
      }
    }

    throw new Error("Could not retrieve the Canva asset.");
  })();

  urlCache.set(ref, { promise, expires: Date.now() + 120000 });

  try {
    return await promise;
  } catch (error) {
    urlCache.delete(ref);
    throw error;
  }
}

function svgDataUrl(svg: string): string {
  const bytes = new TextEncoder().encode(svg);

  const text = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");

  return "data:image/svg+xml;base64," + btoa(text);
}

async function readSvg(ref: string): Promise<string> {
  const response = await fetch(await temporaryUrl(ref));

  if (!response.ok) throw new Error("Could not read the SVG.");

  const svg = await response.text();

  if (!/<svg[\s>]/i.test(svg)) throw new Error("The file is not an SVG.");

  return svg;
}

async function fingerprint(svg: string): Promise<string> {
  const normalized = svg
    .replace(/<\?\s*xml[\s\S]*?\?>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/>\s+</g, "><")
    .trim();

  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(normalized),
  );

  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

async function getSvgInfo(ref: string): Promise<SvgInfo | null> {
  const originalRef = readSaved("original:" + ref) ?? ref;

  if (svgCache.has(originalRef)) return svgCache.get(originalRef) ?? null;

  try {
    let svg: string;

    try {
      svg = await readSvg(originalRef);
    } catch (error) {
      if (isRateLimit(error) || ref === originalRef) throw error;

      svg = await readSvg(ref);
    }

    const pathCount = (svg.match(/<path\b/gi) ?? []).length;

    if (pathCount < 30) {
      svgCache.set(originalRef, null);
      return null;
    }

    const info: SvgInfo = {
      originalRef,
      svg,
      fingerprint: await fingerprint(svg),
    };

    svgCache.set(originalRef, info);

    return info;
  } catch (error) {
    if (isRateLimit(error)) throw error;

    svgCache.set(originalRef, null);

    return null;
  }
}

function backgroundKey(
  palette: Pick<Palette, "value" | "light" | "dark">,
): string {
  return [
    "background-png",
    palette.value,
    palette.light,
    palette.dark,
    "794x1123",
  ].join(":");
}

const PREVIOUS_PALETTES = [
  ["azul", "#9CBDF3", "#4379D1"],
  ["rojo", "#E95156", "#D94B42"],
  ["morado", "#BF95E9", "#8C51C6"],
  ["naranja", "#FFC28B", "#EB8B3F"],
  ["dorado", "#F4DB89", "#D5A53E"],
  ["verde-oscuro", "#A0CBB0", "#3C8C57"],
  ["plateado", "#E0E4EB", "#A4B1C0"],
  ["marron", "#B98559", "#9D6037"],

  ["rojo", "#F4A39A", "#D94B42"], // Fondo PNG de la versión anterior
  ["verde-claro", "#C6EBC9", "#8DCF96"], // Fondo PNG de la versión anterior
  ["fucsia", "#F1A1D0", "#DA4E9B"], // Fondo PNG de la versión anterior
  ["plateado", "#E0E6ED", "#A4B1C0"], // Fondo PNG de la versión anterior
  ["marron", "#CDA077", "#9D6037"], // Fondo PNG de la versión anterior

  ["celeste", "#A6DCEB", "#72BAD3"],
  ["azul", "#B3D0F5", "#78A5E4"],

  ["rojo", "#F8C8CD", "#E88D9B"],
  ["morado", "#C192E9", "#9155C5"],

  ["amarillo", "#FFE9AD", "#EEC966"],
  ["naranja", "#FFD5B4", "#F0A66F"],

  ["verde", "#BCE9D0", "#80C7A2"],
  ["rosado", "#F9C9E1", "#EB93BF"],

  ["dorado", "#F9E8B4", "#DDBA65"],
  ["negro", "#C7C9CD", "#858991"],

  ["verde-limon", "#EBF7B9", "#C4DF70"],
  ["verde-oscuro", "#C6E3D1", "#75AA8D"],

  ["verde-claro", "#DDF4E0", "#A0DAB0"],
  ["turquesa", "#B9EEE8", "#71D0C7"],

  ["fucsia", "#F7C0E2", "#E580C3"],
  ["plateado", "#EEF0F2", "#B8C0C9"],

  ["celeste", "#C6E6F1", "#8FC7DB"],
  ["azul", "#B7D1F5", "#6598DE"],

  ["rojo", "#FCE0E2", "#F3A2A8"],
  ["morado", "#EDE0FA", "#BEA5E5"],

  ["amarillo", "#FFF1C2", "#F1CF72"],
  ["naranja", "#FFE0C7", "#F5B080"],

  ["verde", "#DDF5E6", "#99D6B4"],
  ["rosado", "#FDE3F0", "#F5B1D4"],
] as const;

function knownBackgroundRefs(): Set<string> {
  const baseKeys = [
    ...PALETTE_DEFINITIONS.map(backgroundKey),
    ...PREVIOUS_PALETTES.map(([value, light, dark]) =>
      backgroundKey({ value, light, dark }),
    ),
  ];
  const keys = baseKeys.flatMap((base) =>
    Array.from({ length: assetGeneration + 1 }, (_, generation) =>
      generation === 0 ? base : base + ":renovado" + generation,
    ),
  );

  return new Set(
    keys.map(readSaved).filter((ref): ref is string => Boolean(ref)),
  );
}

function getImageRefs(page: PageData): string[] {
  if (page.type !== "absolute" || !page.elements) return [];

  const backgrounds = knownBackgroundRefs();

  const refs = new Set<string>();

  for (const element of page.elements.toArray()) {
    if (element.type !== "rect" || element.locked) continue;

    const media = element.fill?.mediaContainer?.ref;

    if (
      media?.type === "image" &&
      media.imageRef &&
      !backgrounds.has(media.imageRef)
    ) {
      refs.add(media.imageRef);
    }
  }

  return [...refs];
}

async function findSvg(page: PageData): Promise<PageFiguritas> {
  for (const ref of getImageRefs(page).slice(0, 24)) {
    const info = await getSvgInfo(ref);

    if (info) return { oldRef: ref, info };
  }

  return null;
}

function recolorSvg(original: string, hex: string): string {
  let svg = original
    .replace(/<\?\s*xml[\s\S]*?\?>/gi, "")
    .replace(/<!\s*DOCTYPE[\s\S]*?>/gi, "");

  svg = svg.replace(
    /\b(fill|stroke)\s*=\s*(["'])(.*?)\2/gi,
    (full, attribute: string, quote: string, value: string) => {
      const color = value.trim().toLowerCase();

      if (
        color === "none" ||
        color === "transparent" ||
        color.startsWith("url(")
      )
        return full;

      return `${attribute}=${quote}${hex}${quote}`;
    },
  );

  svg = svg.replace(
    /\b(fill|stroke)\s*:\s*(#[0-9a-f]{3,8}|rgb\([^)]+\)|rgba\([^)]+\)|[a-z]+)/gi,
    (full, attribute: string, value: string) => {
      const color = value.trim().toLowerCase();

      return color === "none" || color === "transparent"
        ? full
        : `${attribute}:${hex}`;
    },
  );

  const match = svg.match(/<svg\b([^>]*)>/i);

  if (!match) throw new Error("The SVG is invalid.");

  const attributes = (match[1] ?? "").replace(
    /\sfill\s*=\s*(["'])[^"']*\1/gi,
    "",
  );

  return svg.replace(/<svg\b[^>]*>/i, `<svg${attributes} fill="${hex}">`);
}

//* Comprobar si un recurso guardado sigue disponible antes de reutilizarlo.*

//* Canva no recomienda conservar ImageRef de manera indefinida.*

async function savedAssetAvailable(ref: string): Promise<boolean> {
  try {
    const url = await temporaryUrl(ref);

    const response = await fetch(url);

    if (!response.ok) urlCache.delete(ref);

    return response.ok;
  } catch (error) {
    if (isRateLimit(error)) throw error;

    urlCache.delete(ref);

    return false;
  }
}

async function getColoredRef(info: SvgInfo, hex: string): Promise<string> {
  const baseKey = "color:" + info.fingerprint + ":" + hex;

  let key = versionedAssetKey(baseKey);

  const cached = readSaved(key);

  if (cached) {
    if (await savedAssetAvailable(cached)) return cached;

    //* La referencia ya no sirve: pasar a otra generación sin destruir*

    //* el registro histórico de recursos que existen en otros diseños.*

    refreshAssets();

    key = versionedAssetKey(baseKey);
  }

  const thumbnail = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="${hex}"/></svg>`;

  const asset = await upload({
    type: "image",

    mimeType: "image/svg+xml",

    url: svgDataUrl(recolorSvg(info.svg, hex)),

    thumbnailUrl: svgDataUrl(thumbnail),

    aiDisclosure: "none",

    name: "Lettra Colors - Figuritas " + hex,
  });

  await asset.whenUploaded();

  save(key, asset.ref);

  save("original:" + asset.ref, info.originalRef);

  return asset.ref;
}

// El fondo ahora es un color de página nativo; no se crean ni suben PNG.

function getPaths(value: unknown): readonly { fill?: Fill }[] {
  if (Array.isArray(value)) return value;

  if (value && typeof value === "object" && "toArray" in value) {
    const collection = value as { toArray?: () => readonly { fill?: Fill }[] };

    if (typeof collection.toArray === "function") return collection.toArray();
  }

  return [];
}

function getStrip(page: PageData): ColorContainer | null {
  if (page.type !== "absolute" || !page.elements) return null;

  const candidates = page.elements
    .toArray()
    .filter(
      (element) =>
        element.type === "shape" &&
        !element.locked &&
        element.width > 150 &&
        element.width < 350 &&
        element.height > 800 &&
        element.height / element.width > 3.5,
    );

  if (candidates.length !== 1) return null;

  const candidate = candidates[0];
  if (!candidate) return null;
  const paths = getPaths(candidate.paths);

  if (paths.length !== 1) return null;

  const container = paths[0]?.fill?.colorContainer;

  return container?.ref?.type === "solid" && typeof container.set === "function"
    ? container
    : null;
}

function replaceFiguritas(
  page: PageData,
  oldRef: string,
  newRef: string,
): boolean {
  if (!page.elements) return false;

  if (oldRef === newRef) return true;

  for (const element of page.elements.toArray()) {
    const media = element.fill?.mediaContainer;

    if (
      element.type === "rect" &&
      !element.locked &&
      media?.ref?.imageRef === oldRef &&
      media.set
    ) {
      media.set({
        type: "image",
        imageRef: newRef,
        flipX: false,
        flipY: false,
      });

      return true;
    }
  }

  return false;
}

function findBackgroundLayers(
  page: PageData,
  excludedRef: string | null,
): ElementData[] {
  if (!page.elements || !page.dimensions) return [];

  const { width, height } = page.dimensions;

  const known = knownBackgroundRefs();

  return page.elements.toArray().filter((element) => {
    const media = element.fill?.mediaContainer?.ref;

    if (
      element.type !== "rect" ||
      media?.type !== "image" ||
      !media.imageRef ||
      media.imageRef === excludedRef
    )
      return false;

    const big =
      element.width >= width * 0.95 && element.height >= height * 0.95;

    const positioned =
      Math.abs(element.left) < width * 0.15 &&
      Math.abs(element.top) < height * 0.15;

    //* Seguridad: JAMÁS borrar una ilustración solo porque esté en la primera capa.*

    return big && positioned && known.has(media.imageRef);
  });
}

// Aplica un color SOLIDO a la propia página de Canva, no a una imagen.
function nativeBase(page: PageData, color: string): void {
  const background = page.background;
  if (!background || typeof background.colorContainer?.set !== "function") {
    throw new Error(
      "Canva does not allow changing this page's background color directly.",
    );
  }
  // Primero quitar una posible imagen de fondo de Canva y luego fijar el color.
  background.mediaContainer?.set?.(undefined);
  background.colorContainer.set({ type: "solid", color: color.toLowerCase() });
}

// Negro se mantiene oscuro; las demás paletas usan un tono liso y visible.
function pageBackgroundColor(palette: Palette): string {
  if (palette.white) return "#ffffff";
  if (palette.value === "negro") return palette.dark;
  return palette.light;
}

// Solo retiramos los PNG de fondo que Lettra Colors reconoce por sus referencias
// guardadas; JAMAS borramos fotos o ilustraciones ajenas a nuestra aplicación.
function applyBackground(
  page: PageData,
  palette: Palette,
  figuritasRef: string | null,
): number {
  if (!page.elements || !page.dimensions) {
    throw new Error(
      "This page does not support editing its native background.",
    );
  }

  const oldLayers = findBackgroundLayers(page, figuritasRef);
  nativeBase(page, pageBackgroundColor(palette));
  for (const layer of oldLayers) page.elements.delete(layer);
  return oldLayers.length;
}

//* -------------------------------------------------------------*

//* LOMOS: cada página contiene cuatro columnas verticales.*

//* El lomo 1 corresponde a portada/contra 1-2; el 2 a 3-4, etc.*

//* Detectamos su posición sin fijar la cantidad de portadas.*

//* Solo cambiamos la figura de color. Nunca el texto ni sus efectos.*

//* -------------------------------------------------------------*

type LomoTarget = {
  element: ElementData;

  colorContainer: ColorContainer;
};

function getLomoColorContainer(element: ElementData): ColorContainer | null {
  if (element.type === "rect") {
    const container = element.fill?.colorContainer;

    return container?.ref?.type === "solid" ? container : null;
  }

  if (element.type === "shape") {
    const paths = getPaths(element.paths);

    if (paths.length !== 1) return null;

    const container = paths[0]?.fill?.colorContainer;

    return container?.ref?.type === "solid" ? container : null;
  }

  return null;
}

function getLomoCandidates(page: PageData): LomoTarget[] {
  if (page.type !== "absolute" || !page.elements || !page.dimensions) return [];

  const { width: pageWidth, height: pageHeight } = page.dimensions;

  if (pageWidth <= 0 || pageHeight <= 0) return [];

  return page.elements
    .toArray()

    .filter((element) => {
      const widthRatio = element.width / pageWidth;

      const heightRatio = element.height / pageHeight;

      const verticalCoverage =
        element.top <= pageHeight * 0.12 &&
        element.top + element.height >= pageHeight * 0.88;

      const insidePage =
        element.left >= -pageWidth * 0.06 &&
        element.left + element.width <= pageWidth * 1.06;

      return (
        widthRatio >= 0.16 &&
        widthRatio <= 0.34 &&
        heightRatio >= 0.85 &&
        heightRatio <= 1.14 &&
        verticalCoverage &&
        insidePage &&
        getLomoColorContainer(element) != null
      );
    })

    .flatMap((element) => {
      const colorContainer = getLomoColorContainer(element);
      return colorContainer ? [{ element, colorContainer }] : [];
    })

    .sort((a, b) => a.element.left - b.element.left);
}

//* Para reconocer una página completa de lomos exigimos cuatro columnas*

//* que ocupen las posiciones esperadas. No basta con encontrar cualquier*

//* rectángulo alto, pues las portadas también tienen una franja lateral.*

function isFirstLomoPage(page: PageData): boolean {
  if (!page.dimensions) return false;

  const candidates = getLomoCandidates(page);

  if (candidates.length !== 4) return false;

  const pageWidth = page.dimensions.width;

  return candidates.every((candidate, index) => {
    const center = candidate.element.left + candidate.element.width / 2;

    const expected = ((index + 0.5) * pageWidth) / 4;

    return Math.abs(center - expected) <= pageWidth * 0.085;
  });
}

//* Aceptamos páginas completas con cuatro lomos y una última página*

//* con uno, dos o tres. Las posiciones se verifican antes de editar.*

function isLomoPageWithColumns(page: PageData, columns: number): boolean {
  if (!page.dimensions || columns < 1 || columns > 4) return false;

  const candidates = getLomoCandidates(page);

  if (candidates.length !== columns) return false;

  const pageWidth = page.dimensions.width;

  return candidates.every((candidate, index) => {
    const center = candidate.element.left + candidate.element.width / 2;

    const expected = ((index + 0.5) * pageWidth) / 4;

    return Math.abs(center - expected) <= pageWidth * 0.085;
  });
}

//* Identifica únicamente el texto del lomo situado sobre la columna elegida.*

//* No modifica los demás rótulos y nunca crea un cuadro nuevo.*

function findTextForLomo(
  page: PageData,

  columns: LomoTarget[],

  position: number,
): ElementData | null {
  if (!page.elements || !page.dimensions) return null;

  const target = columns[position];

  if (!target) return null;

  const texts = page.elements
    .toArray()
    .filter(
      (element) =>
        element.type === "text" &&
        !element.locked &&
        Boolean(element.text?.formatText) &&
        Boolean(element.text?.readPlaintext().trim()),
    );

  //* Primero: localizar por la posición horizontal, incluso si el texto*

  //* está girado en vertical como los títulos de tus lomos.*

  const centerX = target.element.left + target.element.width / 2;

  const tolerance = page.dimensions.width * 0.12;

  const matches = texts.filter(
    (element) =>
      Math.abs(element.left + element.width / 2 - centerX) <= tolerance,
  );

  if (matches.length === 1) return matches[0] ?? null;

  //* Alternativa segura: si hay exactamente un texto por rectángulo,*

  //* ordenar ambos grupos de izquierda a derecha.*

  if (texts.length === columns.length) {
    return (
      [...texts].sort((a, b) => a.left + a.width / 2 - (b.left + b.width / 2))[
        position
      ] ?? null
    );
  }

  //* Si la página contiene textos extras, mejor no cambiar uno equivocado.*

  return null;
}

type LomoResult = {
  rectChanged: boolean;

  textChanged: boolean;
};

//* Usa la misma sesión del botón principal y cambia solo el relleno de las*

//* letras con formatText({ color }). No toca el efecto/contorno blanco de Canva.*

async function recolorLomoInSession(
  session: {
    pageRefs: { toArray: () => readonly unknown[] };

    helpers: {
      openPage: (
        reference: never,

        callback: (result: { page: unknown }) => Promise<void>,
      ) => Promise<unknown>;
    };
  },

  pairIndex: number,

  hex: string,

  textHex: string,
): Promise<LomoResult> {
  const refs = session.pageRefs.toArray();

  let startIndex: number | null = null;

  let totalPairs = 0;

  //* Primera página de lomos = después de 2 páginas por cada portada.*

  //* Recorremos las ubicaciones candidatas de atrás hacia delante;*

  //* en un documento de 16 portadas probamos también la página 33.*

  for (
    let candidateStart = 2 * Math.floor((refs.length - 1) / 2);
    candidateStart >= 2;
    candidateStart -= 2
  ) {
    const pairs = candidateStart / 2;

    const neededLomoPages = Math.ceil(pairs / 4);

    if (candidateStart + neededLomoPages > refs.length) continue;

    if (pairIndex >= pairs) continue;

    const firstRef = refs[candidateStart] as never;

    if (!firstRef) continue;

    let startsWithFourColumns = false;

    await session.helpers.openPage(firstRef, async ({ page }) => {
      startsWithFourColumns = isFirstLomoPage(page as PageData);
    });

    if (!startsWithFourColumns) continue;

    //* Si la página anterior también tiene 4 lomos, estamos dentro del*

    //* bloque, no en su inicio. Evitamos asociar lomos equivocados.*

    const precedingRef = refs[candidateStart - 1] as never;

    let precedingIsLomo = false;

    if (precedingRef) {
      await session.helpers.openPage(precedingRef, async ({ page }) => {
        precedingIsLomo = isFirstLomoPage(page as PageData);
      });
    }

    if (precedingIsLomo) continue;

    //* Confirmamos todas las páginas de lomos, incluida la última parcial.*

    let validBlock = true;

    for (let group = 0; group < neededLomoPages; group++) {
      const ref = refs[candidateStart + group] as never;

      if (!ref) {
        validBlock = false;
        break;
      }

      const remaining = pairs - group * 4;

      const expectedColumns = Math.min(4, remaining);

      let validPage = false;

      await session.helpers.openPage(ref, async ({ page }) => {
        const data = page as PageData;

        validPage = isLomoPageWithColumns(data, expectedColumns);

        //* Algunas plantillas dejan cuatro rectángulos en la última hoja*

        //* aunque sobren espacios; no se colorean los sobrantes.*

        if (!validPage && expectedColumns < 4) {
          validPage = isFirstLomoPage(data);
        }
      });

      if (!validPage) {
        validBlock = false;
        break;
      }
    }

    if (!validBlock) continue;

    startIndex = candidateStart;

    totalPairs = pairs;

    break;
  }

  if (startIndex == null) {
    return { rectChanged: false, textChanged: false };
  }

  if (pairIndex < 0 || pairIndex >= totalPairs) {
    return { rectChanged: false, textChanged: false };
  }

  const lomoPageIndex = startIndex + Math.floor(pairIndex / 4);

  const position = pairIndex % 4;

  const lomoRef = refs[lomoPageIndex] as never;

  if (!lomoRef) return { rectChanged: false, textChanged: false };

  let changed = false;

  let textChanged = false;

  await session.helpers.openPage(lomoRef, async ({ page: rawPage }) => {
    const page = rawPage as PageData;

    if (page.type !== "absolute" || page.locked) {
      return;
    }

    const candidates = getLomoCandidates(page);

    const expectedColumns = Math.min(
      4,
      totalPairs - Math.floor(pairIndex / 4) * 4,
    );

    const aligned =
      isLomoPageWithColumns(page, expectedColumns) ||
      (expectedColumns < 4 && isFirstLomoPage(page));

    if (!aligned) {
      return;
    }

    const target = candidates[position];

    if (!target || target.element.locked || !target.colorContainer.set) {
      return;
    }

    target.colorContainer.set({ type: "solid", color: hex.toLowerCase() });

    changed = true;

    const label = findTextForLomo(page, candidates, position);

    if (!label?.text) {
      return;
    }

    try {
      const content = label.text.readPlaintext();

      if (!content.trim()) {
        return;
      }

      //* Solo color: no sustituye palabras, fuente, posición, rotación ni efecto.*

      label.text.formatText(
        { index: 0, length: content.length },

        { color: textHex.toLowerCase() },
      );

      textChanged = true;
    } catch {
      //* El rectángulo ya cambió; el texto conserva su color.*
    }
  });

  return { rectChanged: changed, textChanged };
}

//* Comparamos el contenido completo para no tocar títulos ni otros textos.*

function normalizedText(value: string): string {
  return value
    .normalize("NFC")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleLowerCase("es");
}

//* Contraportada: colorear solo Nombres y Apellidos, manteniendo su tipografía.*

//* No usar formatParagraph: en las pruebas anteriores dio errores de Canva.*

function getBackTextColor(palette: Palette): string {
  if (palette.value === "negro" || palette.value === "azul-marino")
    return "#ffffff";

  if (palette.white) return "#555555";

  const rgb = (hex: string): number[] =>
    [1, 3, 5].map((n) => parseInt(hex.slice(n, n + 2), 16));

  const luminance = (hex: string): number => {
    const channels = rgb(hex).map((v) => {
      const c = v / 255;

      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });

    const [red = 0, green = 0, blue = 0] = channels;
    return red * 0.2126 + green * 0.7152 + blue * 0.0722;
  };

  const contrast = (a: string, b: string): number => {
    const l1 = luminance(a);

    const l2 = luminance(b);

    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };

  const base = rgb(palette.accent);

  //* Oscurecer gradualmente hasta un contraste práctico, sin llegar a negro.*

  //* Para textos pequeños sobre determinados fondos puede*

  //* ser necesario revisar el contraste visualmente antes de imprimir.*

  for (let step = 0; step <= 60; step++) {
    const scale = 1 - step / 100;

    const color =
      "#" +
      base

        .map((v) =>
          Math.round(v * scale)
            .toString(16)
            .padStart(2, "0"),
        )

        .join("");

    if (
      contrast(color, palette.dark) >= 3 &&
      contrast(color, palette.light) >= 3
    ) {
      return color;
    }
  }

  //* Mantener el matiz original si el contraste resulta insuficiente.*

  return (
    "#" +
    base

      .map((v) =>
        Math.round(v * 0.4)
          .toString(16)
          .padStart(2, "0"),
      )

      .join("")
  );
}

//* Letras del lomo: mantenemos el efecto/borde BLANCO que ya esta en Canva.*

//* Solamente modificamos el color del texto; no cambiamos el efecto.*

function darkenHex(hex: string, amount: number): string {
  const digits = hex.replace(/^#/, "");

  if (!/^[0-9a-fA-F]{6}$/.test(digits)) return hex.toLowerCase();

  const factor = Math.max(0, Math.min(1, 1 - amount));

  const values = [0, 2, 4].map((start) =>
    Math.round(parseInt(digits.slice(start, start + 2), 16) * factor)

      .toString(16)

      .padStart(2, "0"),
  );

  return "#" + values.join("");
}

function getLomoTextColor(palette: Palette): string {
  //* Negro: letras negras, borde blanco.*

  if (palette.value === "negro") return "#050505";

  //* Blanco: plomito, porque letra y borde blancos no se distinguen.*

  if (palette.white) return "#eaeaea";

  //* Resto: mismo matiz de la franja, un tono mas oscuro.*

  return darkenHex(palette.strip, 0.28);
}

//* Solo cambia los cuadros de Nombres y Apellidos en la contraportada.*

//* Si ya fueron personalizados y son los dos únicos cuadros de texto,*

//* también los reconoce sin exigir que conserven las etiquetas originales.*

function recolorBackNames(
  page: PageData,
  color: string,
  names: string,
  surnames: string,
): number {
  if (!page.elements) return 0;

  const texts = page.elements
    .toArray()
    .filter(
      (element) =>
        element.type === "text" &&
        !element.locked &&
        element.text &&
        element.text.readPlaintext().trim(),
    );

  const expected = ["Nombres", "Apellidos", names, surnames]

    .filter((value) => value.trim())

    .map(normalizedText);

  let candidates = texts.filter(
    (element) =>
      element.text &&
      expected.includes(normalizedText(element.text.readPlaintext())),
  );

  //* Solo si hay exactamente dos cuadros de texto, asumir que son*

  //* nombres y apellidos ya personalizados (como en la plantilla mostrada).*

  if (texts.length === 2) candidates = texts;

  let changed = 0;

  for (const element of candidates) {
    const text = element.text;
    if (!text) continue;
    const content = text.readPlaintext();

    try {
      text.formatText({ index: 0, length: content.length }, { color });

      changed++;
    } catch {
      //* Mantener intacta la tipografía si un elemento no es editable.*
    }
  }

  return changed;
}

// A student detail the app wrote, with its measurements before the change.
type PlacedDetail = {
  key: string;
  pageIndex: number;
  elementIndex: number;
  text: string;
  height: number;
  fontSize: number | undefined;
};

// Relative font sizes to try, from largest to smallest readable size.
const FIT_SCALES = [0.85, 0.72, 0.6];

/**
 * Shrinks details that wrap onto a second line, because the text boxes below
 * don't move and would overlap. The SDK can't widen a text box, so the app
 * compares its height with the height of the original single-line label.
 *
 * First and last names of the same original size keep matching sizes.
 *
 * @returns The indexes of the pages where the text still doesn't fit.
 */
async function fitDetails(
  placed: readonly PlacedDetail[],
  openPage: (
    pageIndex: number,
    callback: (page: PageData) => void,
  ) => Promise<void>,
  sync: () => Promise<void>,
): Promise<number[]> {
  const pending = new Map<number, PlacedDetail[]>();

  for (const detail of placed) {
    const details = pending.get(detail.pageIndex) ?? [];
    details.push(detail);
    pending.set(detail.pageIndex, details);
  }

  const unresolved = new Set<number>();

  // The last round only checks the smallest size.
  for (let round = 0; round <= FIT_SCALES.length; round++) {
    const currentScale = round === 0 ? 1 : (FIT_SCALES[round - 1] ?? 1);
    const nextScale = FIT_SCALES[round];
    let resized = false;

    for (const [pageIndex, details] of [...pending]) {
      let nextDetails: PlacedDetail[] = [];
      let checked = false;

      await openPage(pageIndex, (page) => {
        checked = true;

        const elements = page.elements?.toArray() ?? [];
        const elementFor = (detail: PlacedDetail) => {
          const element = elements[detail.elementIndex];
          const matches =
            element?.text &&
            normalizedText(element.text.readPlaintext()) ===
              normalizedText(detail.text);

          return matches ? element : undefined;
        };

        const wrapped = details.filter((detail) => {
          const element = elementFor(detail);

          return element && element.height > detail.height * currentScale * 1.5;
        });

        if (wrapped.length === 0) return;

        if (
          nextScale === undefined ||
          wrapped.some((detail) => !detail.fontSize)
        ) {
          unresolved.add(pageIndex);

          return;
        }

        const isName = (detail: PlacedDetail) => detail.key !== "grado";

        nextDetails = details.filter((detail) =>
          wrapped.some(
            (other) =>
              other === detail ||
              (isName(other) &&
                isName(detail) &&
                other.fontSize === detail.fontSize),
          ),
        );

        for (const detail of nextDetails) {
          const text = elementFor(detail)?.text;
          if (!text || !detail.fontSize) continue;

          text.formatParagraph(
            { index: 0, length: text.readPlaintext().length },
            { fontSize: Math.round(detail.fontSize * nextScale * 10) / 10 },
          );

          resized = true;
        }
      });

      if (!checked) unresolved.add(pageIndex);

      if (nextDetails.length > 0) pending.set(pageIndex, nextDetails);
      else pending.delete(pageIndex);
    }

    if (!resized) break;

    await sync();
  }

  return [...unresolved].sort((a, b) => a - b);
}

type CoverPart =
  | "background"
  | "strip"
  | "backText"
  | "illustrations"
  | "spine"
  | "spineText";

type NoticeTone = "progress" | "positive" | "warn" | "critical";

type Notice = { tone: NoticeTone; text: string };

// El avance es texto normal; los resultados y errores usan el Alert de Canva.
const NoticeMessage = ({ notice }: { notice: Notice | null }) => {
  if (!notice) return null;

  return notice.tone === "progress" ? (
    <Text size="small">{notice.text}</Text>
  ) : (
    <Alert tone={notice.tone}>{notice.text}</Alert>
  );
};

export const App = () => {
  const intl = useLettraIntl();
  const PALETTES: Palette[] = PALETTE_DEFINITIONS.map((item) => ({
    ...item,
    label: intl.formatMessage(item.label),
  }));
  const [selected, setSelected] = useState("celeste");

  //* Los textos originales son fijos en todas las plantillas.*

  //* No necesitamos pedirlos cada vez.*

  //* Lo que queremos escribir en los cuadros originales.*

  const [newNames, setNewNames] = useState("");

  const [newSurnames, setNewSurnames] = useState("");

  const [newGrade, setNewGrade] = useState("");

  // Cada sección muestra su propio resultado junto a su botón.
  const [paletteNotice, setPaletteNotice] = useState<Notice | null>(null);
  const [detailsNotice, setDetailsNotice] = useState<Notice | null>(null);

  const showPaletteNotice = (tone: NoticeTone, text: string) =>
    setPaletteNotice({ tone, text });
  const showDetailsNotice = (tone: NoticeTone, text: string) =>
    setDetailsNotice({ tone, text });

  // Se activa al enviar los tres campos vacíos; basta con llenar uno.
  const [detailsMissing, setDetailsMissing] = useState(false);

  const updateDetail = (setValue: (value: string) => void, value: string) => {
    setValue(value);

    if (detailsMissing && value.trim()) {
      setDetailsMissing(false);
      setDetailsNotice(null);
    }
  };

  const [busy, setBusy] = useState(false);

  const running = useRef(false);

  const defaultPalette = PALETTES[0];
  if (!defaultPalette) throw new Error("No palette definitions available.");
  const palette: Palette =
    PALETTES.find((item) => item.value === selected) ?? defaultPalette;

  const describeFailure = (error: unknown, fallback: string): string => {
    if (error instanceof LocalizedError)
      return intl.formatMessage(error.descriptor);

    if (isRateLimit(error))
      return intl.formatMessage({
        defaultMessage: "Canva is busy. Wait a minute and try again.",
        description:
          'Error below the "Apply cover palette" or "Apply details to all pages" button when Canva temporarily limits requests. "Busy" means it has too much to process right now. Max. number of characters: 140',
      });

    return fallback;
  };

  const lockedPagesMessage = (pages: number[]): string =>
    intl.formatMessage(
      {
        defaultMessage:
          "{pageCount, plural, one {We couldn't change this page: {pages}. Unlock it and try again.} other {We couldn't change these pages: {pages}. Unlock them and try again.}}",
        description:
          'Message below a button when some design pages are locked. {pageCount} selects singular or plural, and {pages} is a list of page numbers, such as 3 and 5. "Unlock" is a verb. Max. number of characters: 140',
      },
      { pageCount: pages.length, pages: intl.formatList(pages.map(String)) },
    );

  const partLabel = (part: CoverPart): string => {
    switch (part) {
      case "background":
        return intl.formatMessage({
          defaultMessage: "background",
          description:
            'Background color of a notebook cover. Noun in lowercase, placed inside a list in the warning "We couldn\'t change: ...". Max. number of characters: 30',
        });
      case "strip":
        return intl.formatMessage({
          defaultMessage: "side strip",
          description:
            'Vertical color band on the side of a notebook cover. Noun in lowercase, placed inside a list in the warning "We couldn\'t change: ...". Max. number of characters: 30',
        });
      case "backText":
        return intl.formatMessage({
          defaultMessage: "back cover text",
          description:
            'Student name printed on the back cover of a notebook. Noun in lowercase, placed inside a list in the warning "We couldn\'t change: ...". Max. number of characters: 30',
        });
      case "illustrations":
        return intl.formatMessage({
          defaultMessage: "illustrations",
          description:
            'Drawings on a notebook cover. Noun in lowercase, placed inside a list in the warning "We couldn\'t change: ...". Max. number of characters: 30',
        });
      case "spine":
        return intl.formatMessage({
          defaultMessage: "spine",
          description:
            'Narrow edge of a notebook that joins the front and back covers, not a body part. Noun in lowercase, placed inside a list in the warning "We couldn\'t change: ...". Max. number of characters: 30',
        });
      default:
        return intl.formatMessage({
          defaultMessage: "spine text",
          description:
            'Text on the narrow edge of a notebook that joins the front and back covers. Noun in lowercase, placed inside a list in the warning "We couldn\'t change: ...". Max. number of characters: 30',
        });
    }
  };

  const apply = async () => {
    if (running.current) return;

    running.current = true;

    setBusy(true);

    showPaletteNotice(
      "progress",
      intl.formatMessage(
        {
          defaultMessage: "Applying {palette}…",
          description:
            'Progress text below the "Apply cover palette" button. {palette} is a color name, such as Sky blue. Max. number of characters: 60',
        },
        { palette: palette.label },
      ),
    );

    try {
      let currentId: string | undefined;

      let supported = true;

      await openDesign({ type: "current_page" }, async (session) => {
        const page = session.page as unknown as PageData;

        supported = page.type === "absolute";

        currentId = page.id;
      });

      if (!supported)
        throw new LocalizedError(
          defineMessage({
            defaultMessage:
              "We can't use this type of page. Open a Lettra cover and try again.",
            description:
              'Error below the "Apply cover palette" button when the open page cannot be edited. Lettra is a brand name; do not translate it. "Cover" is the front of a notebook. Max. number of characters: 140',
          }),
        );

      if (!currentId) throw new Error("Canva did not provide the page ID.");

      let firstIndex = -1;

      let pageCount = 0;

      const svgByIndex = new Map<number, PageFiguritas>();

      await openDesign({ type: "all_pages" }, async (session) => {
        const refs = session.pageRefs.toArray();

        pageCount = refs.length;

        let currentIndex = -1;

        for (let i = 0; i < refs.length; i++) {
          const ref = refs[i];

          if (!ref || ref.type !== "absolute") continue;

          await session.helpers.openPage(ref, async ({ page }) => {
            const data = page as unknown as PageData;

            if (data.id === currentId) currentIndex = i;
          });

          if (currentIndex >= 0) break;
        }

        if (currentIndex < 0) return;

        firstIndex = Math.floor(currentIndex / 2) * 2;

        if (firstIndex + 1 >= refs.length) return;

        for (const index of [firstIndex, firstIndex + 1]) {
          const ref = refs[index];

          if (!ref || ref.type !== "absolute") {
            svgByIndex.set(index, null);
            continue;
          }

          await session.helpers.openPage(ref, async ({ page }) => {
            const data = page as unknown as PageData;

            svgByIndex.set(index, data.locked ? null : await findSvg(data));
          });
        }
      });

      if (firstIndex < 0) throw new Error("Could not find the current page.");

      if (firstIndex + 1 >= pageCount)
        throw new LocalizedError(
          defineMessage({
            defaultMessage:
              "The back cover is missing. Add it on the next page and try again.",
            description:
              'Error below the "Apply cover palette" button when the open notebook cover has no back cover on the following page. Max. number of characters: 140',
          }),
        );

      const refsByIndex = new Map<number, string>();

      for (const index of [firstIndex, firstIndex + 1]) {
        const match = svgByIndex.get(index);

        if (match)
          refsByIndex.set(
            index,
            await getColoredRef(match.info, palette.accent),
          );
      }

      let appliedChanges = 0;

      const failedParts = new Set<CoverPart>();

      const lockedPages: number[] = [];

      await openDesign({ type: "all_pages" }, async (session) => {
        const refs = session.pageRefs.toArray();

        for (const index of [firstIndex, firstIndex + 1]) {
          const ref = refs[index];

          if (!ref || ref.type !== "absolute") {
            lockedPages.push(index + 1);

            continue;
          }

          await session.helpers.openPage(ref, async (result) => {
            const page = result.page as unknown as PageData;

            if (page.type !== "absolute" || page.locked) {
              lockedPages.push(index + 1);

              return;
            }

            const match = svgByIndex.get(index) ?? null;

            try {
              applyBackground(page, palette, match?.oldRef ?? null);

              appliedChanges++;
            } catch {
              failedParts.add("background");
            }

            const strip = getStrip(page);

            if (strip) {
              strip.set?.({
                type: "solid",
                color: palette.strip.toLowerCase(),
              });

              appliedChanges++;
            } else {
              failedParts.add("strip");
            }

            //* La página 2, 4, 6... es la contraportada.*

            if (index % 2 === 1) {
              try {
                appliedChanges += recolorBackNames(
                  page,
                  getBackTextColor(palette),
                  newNames,
                  newSurnames,
                );
              } catch {
                failedParts.add("backText");
              }
            }

            const newSvgRef = refsByIndex.get(index);

            if (
              match &&
              newSvgRef &&
              replaceFiguritas(page, match.oldRef, newSvgRef)
            ) {
              appliedChanges++;
            } else {
              failedParts.add("illustrations");
            }
          });
        }

        //* LOMO: un solo rectángulo, asociado a la pareja seleccionada.*

        //* Si la estructura no coincide, conservamos el resto del diseño.*

        try {
          const lomoResult = await recolorLomoInSession(
            session as unknown as Parameters<typeof recolorLomoInSession>[0],

            firstIndex / 2,

            palette.strip,

            getLomoTextColor(palette),
          );

          if (lomoResult.rectChanged) appliedChanges++;
          else failedParts.add("spine");

          if (lomoResult.textChanged) appliedChanges++;
          else if (lomoResult.rectChanged) failedParts.add("spineText");
        } catch {
          failedParts.add("spine");
        }

        if (appliedChanges > 0) await session.sync();
      });

      const pages = { firstPage: firstIndex + 1, secondPage: firstIndex + 2 };

      if (appliedChanges === 0) {
        showPaletteNotice(
          "critical",
          intl.formatMessage(
            {
              defaultMessage:
                "We couldn't change pages {firstPage} and {secondPage}. Unlock them and try again.",
              description:
                'Error below the "Apply cover palette" button when no colors changed. {firstPage} and {secondPage} are page numbers. "Unlock" is a verb. Max. number of characters: 140',
            },
            pages,
          ),
        );

        return;
      }

      const problems: string[] = [];

      if (lockedPages.length > 0)
        problems.push(lockedPagesMessage(lockedPages));

      if (failedParts.size > 0)
        problems.push(
          intl.formatMessage(
            {
              defaultMessage:
                "We couldn't change: {parts}. Check they're unlocked, then try again.",
              description:
                'Warning below the "Apply cover palette" button when only some parts of a notebook cover changed. {parts} is a list, such as illustrations and spine. Max. number of characters: 140',
            },
            { parts: intl.formatList([...failedParts].map(partLabel)) },
          ),
        );

      if (problems.length > 0) {
        showPaletteNotice("warn", problems.join(" "));

        return;
      }

      showPaletteNotice(
        "positive",
        intl.formatMessage(
          {
            defaultMessage:
              "Pages {firstPage} and {secondPage} now use {palette}.",
            description:
              'Success message below the "Apply cover palette" button. {firstPage} and {secondPage} are page numbers, and {palette} is a color name, such as Sky blue. Max. number of characters: 100',
          },
          { ...pages, palette: palette.label },
        ),
      );
    } catch (error) {
      showPaletteNotice(
        "critical",
        describeFailure(
          error,
          intl.formatMessage({
            defaultMessage:
              "We couldn't apply the palette. Try again in a few moments.",
            description:
              'Error below the "Apply cover palette" button when the colors could not be changed for an unknown reason. Max. number of characters: 140',
          }),
        ),
      );
    } finally {
      running.current = false;

      setBusy(false);
    }
  };

  //* Botón independiente: reemplaza los textos coincidentes en TODO el diseño.*

  //* El botón de colores sigue trabajando únicamente con la pareja seleccionada.*

  const applyTexts = async () => {
    if (running.current) return;

    //* Buscar únicamente cuadros completos con estas etiquetas de plantilla.*

    //* El grado puede aparecer como GRADO o como el ejemplo 3° A.*

    const wanted = [
      {
        key: "nombres",
        label: intl.formatMessage({
          defaultMessage: "First names",
          description:
            "The student's given names. Field name placed inside a list in the warning \"We couldn't find a place for: ...\". Max. number of characters: 30",
        }),
        originals: ["NOMBRES"],
        replacement: newNames,
      },

      {
        key: "apellidos",
        label: intl.formatMessage({
          defaultMessage: "Last names",
          description:
            "The student's family names. Field name placed inside a list in the warning \"We couldn't find a place for: ...\". Max. number of characters: 30",
        }),
        originals: ["APELLIDOS"],
        replacement: newSurnames,
      },

      {
        key: "grado",
        label: intl.formatMessage({
          defaultMessage: "Grade",
          description:
            "The student's school year and class, not an exam score. Field name placed inside a list in the warning \"We couldn't find a place for: ...\". Max. number of characters: 30",
        }),
        originals: ["GRADO", "3° A", "3°A"],
        replacement: newGrade,
      },
    ].filter((item) => item.replacement.trim().length > 0);

    if (wanted.length === 0) {
      setDetailsMissing(true);

      showDetailsNotice(
        "critical",
        intl.formatMessage({
          defaultMessage: "Enter a first name, last name, or grade.",
          description:
            'Error below the "Apply details to all pages" button when all three student details fields are empty. "Grade" is a school year, not an exam score. Max. number of characters: 140',
        }),
      );

      return;
    }

    running.current = true;

    setBusy(true);

    try {
      showDetailsNotice(
        "progress",
        intl.formatMessage({
          defaultMessage: "Checking your pages…",
          description:
            'Progress text below the "Apply details to all pages" button while the app looks for the text to replace. Max. number of characters: 60',
        }),
      );

      const changed: Record<string, number> = {
        nombres: 0,
        apellidos: 0,
        grado: 0,
      };

      const touchedPages = new Set<number>();

      const lockedPages: number[] = [];

      const placed: PlacedDetail[] = [];

      let overflowPages: number[] = [];

      let scannedPages = 0;

      let totalPages = 0;

      await openDesign({ type: "all_pages" }, async (session) => {
        const refs = session.pageRefs.toArray();

        totalPages = refs.length;

        //* Solo cambiamos cuadros enteros que contengan una etiqueta original.*

        //* No modificamos títulos ni otros textos de las plantillas.*

        for (let index = 0; index < refs.length; index++) {
          const ref = refs[index];

          if (!ref || ref.type !== "absolute") continue;

          await session.helpers.openPage(ref, async ({ page }) => {
            const data = page as unknown as PageData;

            if (data.type !== "absolute" || data.locked || !data.elements) {
              lockedPages.push(index + 1);

              return;
            }

            for (const [elementIndex, element] of data.elements
              .toArray()
              .entries()) {
              if (element.type !== "text" || element.locked || !element.text)
                continue;

              const current = element.text.readPlaintext();

              const match = wanted.find((item) =>
                item.originals.some(
                  (original) =>
                    normalizedText(current) === normalizedText(original),
                ),
              );

              if (!match || current === match.replacement.trim()) continue;

              placed.push({
                key: match.key,
                pageIndex: index,
                elementIndex,
                text: match.replacement.trim(),
                height: element.height,
                fontSize: element.text
                  .readTextRegions()
                  .find((region) => region.formatting?.fontSize)?.formatting
                  ?.fontSize,
              });

              element.text.replaceText(
                { index: 0, length: current.length },

                match.replacement.trim(),
              );

              changed[match.key] = (changed[match.key] ?? 0) + 1;

              touchedPages.add(index + 1);
            }
          });

          scannedPages++;

          if (scannedPages % 10 === 0) {
            showDetailsNotice(
              "progress",
              intl.formatMessage(
                {
                  defaultMessage:
                    "Checked {checkedCount} of {totalCount, plural, one {# page} other {# pages}}…",
                  description:
                    'Progress text below the "Apply details to all pages" button in a long design. {checkedCount} is the number of pages checked so far, and {totalCount} is the number of pages in the design. Max. number of characters: 60',
                },
                { checkedCount: scannedPages, totalCount: totalPages },
              ),
            );
          }
        }

        if (placed.length === 0) return;

        await session.sync();

        showDetailsNotice(
          "progress",
          intl.formatMessage({
            defaultMessage: "Checking that the text fits…",
            description:
              'Progress text below the "Apply details to all pages" button while the app makes long student names smaller. Max. number of characters: 60',
          }),
        );

        try {
          overflowPages = await fitDetails(
            placed,
            async (pageIndex, callback) => {
              const ref = refs[pageIndex];
              if (!ref) return;

              await session.helpers.openPage(ref, async ({ page }) =>
                callback(page as unknown as PageData),
              );
            },
            () => session.sync(),
          );
        } catch {
          // The details are already saved, so ask the user to check the text.
          overflowPages = [...touchedPages].map((page) => page - 1);
        }
      });

      const total = Object.values(changed).reduce(
        (sum, count) => sum + count,
        0,
      );

      const problems: string[] = [];

      if (total === 0 && lockedPages.length < scannedPages)
        problems.push(
          intl.formatMessage({
            defaultMessage:
              "We couldn't find NOMBRES, APELLIDOS, or GRADO. Use a template that still has those words.",
            description:
              'Error below the "Apply details to all pages" button when no text was replaced. Keep NOMBRES, APELLIDOS, and GRADO in Spanish: they are the exact words in the template. Max. number of characters: 140',
          }),
        );

      const missing = wanted

        .filter((item) => (changed[item.key] ?? 0) === 0)

        .map((item) => item.label);

      if (total > 0 && missing.length > 0)
        problems.push(
          intl.formatMessage(
            {
              defaultMessage:
                "We couldn't find a place for: {fields}. Check that text in your template.",
              description:
                'Warning below the "Apply details to all pages" button when some details were not added to the design. {fields} is a list of field names, such as First names and Grade. Max. number of characters: 140',
            },
            { fields: intl.formatList(missing) },
          ),
        );

      const firstOverflowPage = overflowPages[0];

      if (firstOverflowPage !== undefined)
        problems.push(
          intl.formatMessage(
            {
              defaultMessage:
                "The text may not fit on {pageCount, plural, one {# page} other {# pages}}. Check page {firstPage} first and make the text smaller.",
              description:
                'Warning below the "Apply details to all pages" button when a student name is too long for its text box. {pageCount} is the number of pages to check, and {firstPage} is the first page number. Max. number of characters: 140',
            },
            {
              pageCount: overflowPages.length,
              firstPage: firstOverflowPage + 1,
            },
          ),
        );

      if (lockedPages.length > 0)
        problems.push(lockedPagesMessage(lockedPages));

      if (total === 0) {
        showDetailsNotice("critical", problems.join(" "));

        return;
      }

      const updated = intl.formatMessage(
        {
          defaultMessage:
            "We updated the student details on {pageCount, plural, one {# page} other {# pages}}.",
          description:
            'Success message below the "Apply details to all pages" button. {pageCount} is the number of design pages that changed. Max. number of characters: 100',
        },
        { pageCount: touchedPages.size },
      );

      showDetailsNotice(
        problems.length > 0 ? "warn" : "positive",
        [updated, ...problems].join(" "),
      );
    } catch (error) {
      showDetailsNotice(
        "critical",
        describeFailure(
          error,
          intl.formatMessage({
            defaultMessage:
              "We couldn't apply the details. Try again in a few moments.",
            description:
              'Error below the "Apply details to all pages" button when the student details could not be added for an unknown reason. Max. number of characters: 140',
          }),
        ),
      );
    } finally {
      running.current = false;

      setBusy(false);
    }
  };

  return (
    <Box paddingEnd="2u" paddingBottom="2u">
      <Rows spacing="3u">
        <Rows spacing="1u">
          <Title size="small">
            {intl.formatMessage({
              defaultMessage: "Cover colors",
              description:
                "Heading of the section where the user chooses colors for a notebook cover. Noun. Max. number of characters: 30",
            })}
          </Title>
          <Text size="small">
            {intl.formatMessage({
              defaultMessage: "Open a Lettra cover or back cover.",
              description:
                'Instruction below the "Cover colors" heading. It asks the user to open a notebook cover page in the design before choosing colors. Lettra is a brand name; do not translate it. Max. number of characters: 80',
            })}
          </Text>
          <FormField
            label={intl.formatMessage({
              defaultMessage: "Palette",
              description:
                "Label of a dropdown where the user chooses a set of colors for a notebook cover. Max. number of characters: 30",
            })}
            value={selected}
            control={(props) => (
              <Select
                {...props}
                searchable={{
                  inputPlaceholder: intl.formatMessage({
                    defaultMessage: "Search by color name",
                    description:
                      "Placeholder in the search box of the color palette dropdown. The user types a color name, such as Blue. Max. number of characters: 30",
                  }),
                }}
                options={[...PALETTES]
                  .sort((a, b) => a.label.localeCompare(b.label, intl.locale))
                  .map((item) => ({ label: item.label, value: item.value }))}
                onChange={setSelected}
              />
            )}
          />
          <Button
            variant="primary"
            onClick={() => void apply()}
            disabled={busy}
            stretch
          >
            {intl.formatMessage({
              defaultMessage: "Apply cover palette",
              description:
                'Button label. It changes the colors of the open notebook cover, its back cover, and its spine. "Apply" is a verb. Max. number of characters: 40',
            })}
          </Button>
          <NoticeMessage notice={paletteNotice} />
        </Rows>

        <Rows spacing="1u">
          <Title size="small">
            {intl.formatMessage({
              defaultMessage: "Student details",
              description:
                "Heading of the section where the user enters a student's name and school grade. Noun. Max. number of characters: 30",
            })}
          </Title>
          <FormField
            label={intl.formatMessage({
              defaultMessage: "First names",
              description:
                "Label of the text field for the student's given names. Max. number of characters: 30",
            })}
            value={newNames}
            error={detailsMissing}
            control={(props) => (
              <TextInput
                {...props}
                onChange={(value) => updateDetail(setNewNames, value)}
              />
            )}
          />
          <FormField
            label={intl.formatMessage({
              defaultMessage: "Last names",
              description:
                "Label of the text field for the student's family names. Max. number of characters: 30",
            })}
            value={newSurnames}
            error={detailsMissing}
            control={(props) => (
              <TextInput
                {...props}
                onChange={(value) => updateDetail(setNewSurnames, value)}
              />
            )}
          />
          <FormField
            label={intl.formatMessage({
              defaultMessage: "Grade",
              description:
                "Label of the text field for the student's school year and class, not an exam score. Max. number of characters: 30",
            })}
            value={newGrade}
            error={detailsMissing}
            control={(props) => (
              <TextInput
                {...props}
                onChange={(value) => updateDetail(setNewGrade, value)}
                placeholder={intl.formatMessage({
                  defaultMessage: "Grade 3, Class A",
                  description:
                    'Example inside the empty "Grade" text field. Use a school year and class that are common in the target language. Max. number of characters: 30',
                })}
              />
            )}
          />
          <Text size="small">
            {intl.formatMessage({
              defaultMessage: "Only the fields you fill in will change.",
              description:
                'Hint above the "Apply details to all pages" button. The user can leave a field empty to keep that text unchanged in the design. Max. number of characters: 80',
            })}
          </Text>
          <Button
            variant="secondary"
            onClick={() => void applyTexts()}
            disabled={busy}
            stretch
          >
            {intl.formatMessage({
              defaultMessage: "Apply details to all pages",
              description:
                'Button label. It replaces the name and grade placeholders on every page of the design. "Apply" is a verb. Max. number of characters: 40',
            })}
          </Button>
          <NoticeMessage notice={detailsNotice} />
        </Rows>
      </Rows>
    </Box>
  );
};
