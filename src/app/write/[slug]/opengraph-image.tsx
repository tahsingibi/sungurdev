import { getPost, getPosts } from "@/lib/posts";
import settings from "@/lib/settings";
import { themeColors } from "@/lib/theme";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createOpenGraphImage } from "@/lib/opengraph";

/**
 * Yazıya özel OpenGraph kartı.
 *
 * Ana karttaki kabuğun aynısı — is siyahı zemin, yumuşak köşeli tek yüzey,
 * mono künye satırları — ama merkezinde yazının başlığı var. Her yazı için
 * derleme anında bir kez üretiliyor ve statik varlık olarak yayınlanıyor.
 *
 * `generateStaticParams` olmadan bu route dinamik kalır ve Cloudflare
 * Workers'ta çalışma anında font okumaya çalışırdı — orada dosya sistemi yok.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = themeColors.dark;
const BG = colors.background;
const CARD = colors.card;
const LINE = colors.border;
const FG = colors.foreground;
const BODY = colors["body-foreground"];
const DIM = colors["muted-foreground"];

/** `2026-08-16` → `16 Aug 2026`. Kartta da sitedeki biçim. */
function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

/** Text width inside the card: 1200 − 2×48 outer padding − 2×64 card padding. */
const TEXT_WIDTH = 976;

/** Lines a title needs at a font size; greedy word wrap with Geist's average glyph width. */
function estimateLines(text: string, fontSize: number) {
  const perLine = Math.floor(TEXT_WIDTH / (fontSize * 0.54));
  let lines = 1;
  let used = 0;
  for (const word of text.split(/\s+/)) {
    const width = used ? used + 1 + word.length : word.length;
    if (width > perLine && used) {
      lines += 1;
      used = word.length;
    } else {
      used = width;
    }
  }
  return lines;
}

/**
 * The card's inner height is ~404px: the header and footer rows take ~135px,
 * a two-line description ~108px, which leaves ~160px for the title. So:
 * 78px only for one-line titles, otherwise the largest size that fits two
 * lines. A title that still needs three lines drops the description instead
 * of running into it.
 */
function titleLayout(title: string) {
  if (estimateLines(title, 78) === 1) return { fontSize: 78, showDescription: true };
  for (const fontSize of [66, 56, 48]) {
    if (estimateLines(title, fontSize) <= 2) return { fontSize, showDescription: true };
  }
  return { fontSize: estimateLines(title, 56) <= 3 ? 56 : 48, showDescription: false };
}

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export default async function PostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  const fontDir = path.join(process.cwd(), "public", "fonts");
  const [sans, sansMedium, mono] = await Promise.all([
    readFile(path.join(fontDir, "Geist-Regular.ttf")),
    readFile(path.join(fontDir, "Geist-Medium.ttf")),
    readFile(path.join(fontDir, "GeistMono-Regular.ttf")),
  ]);

  const title = post?.title ?? settings.name;
  /*
   * Punto başlık uzunluğuna göre iniyor: sabit bıraksak uzun başlıklar
   * kartı taşırıyor, kısa olanlar da kaybolmuş görünüyordu.
   */
  const { fontSize: titleSize, showDescription } = titleLayout(title);

  /* Açıklama iki satırı geçmesin (30px’te satır başına ~60 karakter). */
  const description = !showDescription
    ? undefined
    : post?.description && post.description.length > 110
      ? `${post.description.slice(0, 107).trimEnd()}…`
      : post?.description;

  return createOpenGraphImage(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: BG,
          padding: 48,
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            background: CARD,
            border: `1px solid ${LINE}`,
            borderRadius: 32,
            padding: 64,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "GeistMono",
              fontSize: 26,
              color: DIM,
            }}
          >
            <span>{(post?.category ?? "write").toLowerCase()}</span>
            <span>{formatDate(post?.publishDate)}</span>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: "auto",
              flexShrink: 0,
              fontSize: titleSize,
              fontWeight: 500,
              lineHeight: 1.15,
              letterSpacing: -1.5,
              color: FG,
            }}
          >
            {title}
          </div>

          {description ? (
            <div
              style={{
                marginTop: 24,
                flexShrink: 0,
                display: "flex",
                fontSize: 30,
                lineHeight: 1.4,
                color: DIM,
              }}
            >
              {description}
            </div>
          ) : null}

          <div
            style={{ marginTop: 44, height: 1, background: LINE, display: "flex" }}
          />

          <div
            style={{
              marginTop: 28,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: "GeistMono",
              fontSize: 26,
            }}
          >
            <span style={{ color: BODY }}>{settings.name}</span>
            <span style={{ color: DIM }}>
              {settings.url.replace(/^https?:\/\/|\/$/g, "")}
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: sans, weight: 400, style: "normal" },
        { name: "Geist", data: sansMedium, weight: 500, style: "normal" },
        { name: "GeistMono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
