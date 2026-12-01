# Notes drafts: epilot work (import guide)

Sixteen notes about my work as a Senior Product Engineer at epilot, written as Markdown so an agent
(or I) can create them as entries of the Contentful content type `notes`. Nothing in this folder is
read by the site. The site only reads Contentful.

All sixteen are `status: "draft"`. **None may be published until I have ticked off its
`reviewChecklist`** (customer names cleared with epilot, numbers checked, placeholders filled).

## Files

One file per note: `content/notes/<slug>.md`. Each has YAML frontmatter, then the body.

| publishOrder | Slug                                     | Series            |
| ------------ | ---------------------------------------- | ----------------- |
| 1            | `ship-the-whole-thing`                   | How I Work        |
| 2            | `one-journey-every-door`                 | Building Journeys |
| 3            | `leaving-the-iframe`                     | Building Journeys |
| 4            | `pair-programming-with-agents`           | How I Work        |
| 5            | `catch-it-before-the-customer-does`      | Building Journeys |
| 6            | `your-escape-hatch-is-a-roadmap`         | Building Journeys |
| 7            | `rules-without-regret`                   | Building Journeys |
| 8            | `write-it-down-first`                    | How I Work        |
| 9            | `accessibility-isnt-a-checkbox`          | Building Journeys |
| 10           | `two-design-systems-one-design-language` | Building Journeys |
| 11           | `never-key-on-a-label`                   | Building Journeys |
| 12           | `let-customers-define-valid`             | Building Journeys |
| 13           | `close-to-the-customer-from-a-distance`  | How I Work        |
| 14           | `notes-from-the-on-call-rotation`        | How I Work        |
| 15           | `a-utility-that-doesnt-exist`            | Building Journeys |
| 16           | `past-the-pixels`                        | How I Work        |

The order opens with the principles piece (it frames everything else), then alternates the bigger
feature stories with the how-I-work pieces. The last two still contain `[Add: ...]` placeholders that
only I can fill in.

## Field mapping to Contentful `notes`

| Frontmatter                               | Contentful field            | Notes                                                                                    |
| ----------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------- |
| `title`                                   | `title`                     | Rendered as the page heading, `<title>` and `og:title`                                   |
| `subtitle`                                | `subtitle`                  | Also used as `og:description` and `twitter:description`                                  |
| `slug`                                    | `slug`                      | Route is `/notes/<slug>`; must be unique                                                 |
| `tags`                                    | `tags`                      | Array of short text. Added to the page's `keywords` meta                                 |
| `author`                                  | `author`                    | Always `Adeola Adeyemo`                                                                  |
| `backdropColor`                           | `backdropColor`             | Header colour behind the hero image                                                      |
| `imageLink`                               | `imageLink`                 | **Empty, needs a hero image** (Cloudinary URL, used as header background and `og:image`) |
| `imageWidth`, `imageHeight`               | `imageWidth`, `imageHeight` | Integers matching the image                                                              |
| body (everything after the closing `---`) | `body`                      | Markdown. Do not include the frontmatter                                                 |

The other frontmatter keys are publishing context, not Contentful fields: `status`, `publishOrder`,
`series`, `readingTimeMinutes`, `summary`, `metaDescription`, `primaryKeyword`, `keywords`,
`socialHashtags`, `audience`, `context`, `canonicalUrl`, `crossPost`, `relatedNotes`,
`reviewChecklist`. Use them for social posts, cross-posting and the review (`socialHashtags` are
for LinkedIn, Substack and dev.to posts, not the site). Do not add fields to the `notes` content
model without asking me first.

## Importing

1. Read every `*.md` file except this README with a YAML frontmatter parser (for example
   `gray-matter`). The body is the content after the frontmatter, trimmed.
2. Use the Contentful Management API with a management token and the space from
   `CONTENTFUL_SPACE_ID` (environment `master`, locale as configured in the space, usually `en-US`).
   The Delivery token in `.sample-env` is read-only and cannot create entries.
3. Create each note as an entry of content type `notes`, using the slug as the entry ID
   (`createEntryWithId('notes', slug, ...)`) so a re-run updates instead of duplicating.
4. **Create, never publish.** Leave every entry in Draft. I publish them one at a time.
5. Skip a note if an entry with the same `fields.slug` already exists under a different ID, and
   report it.
6. Report back: entry ID, slug, and the note's open `reviewChecklist` items.

### Publish order and dates

`/notes` lists entries by `sys.createdAt`, newest first, and each note shows that date as
"Published". On the Delivery API, `sys.createdAt` should be the first-publish time, so drafts created
early still show the date they go live. Check this after the first publish: if a note shows the date
its draft was created instead, create the remaining entries just before each one is published.

## Body format constraints

The body is rendered by `next-mdx-remote` 2 (MDX v1). The files already follow these rules. Keep them
when editing:

- No `# H1` in the body (the page renders the title). Sections are `##` and `###`.
- No raw HTML or JSX tags in prose, no HTML comments, no `<https://...>` autolinks.
- No em dashes anywhere (site style rule). Use commas, colons, periods or parentheses.
- Fenced code blocks with a language tag. GFM tables work.
- No internal epilot links (Confluence, Jira, GitLab, Slack, Datadog, FullStory).

## Cross-posting

The canonical copy lives on deolaj.com. When cross-posting (see each note's `crossPost`), set the
platform's canonical URL to the note's `canonicalUrl`: dev.to and Hashnode have a canonical URL
field, Medium has "Import a story" which sets it automatically. LinkedIn Articles have no canonical
field, so post a short version with a link instead of the full text.

## Known gaps on the site (not part of this change)

These affect how well the notes rank and share. Fix them in a separate change before or alongside
the first publish:

- No `<meta name="description">` on note pages. `metaDescription` is ready for it.
- No `<link rel="canonical">`. `canonicalUrl` is ready for it.
- `og:url` is `www.deolaj.com/...` without `https://`, and the sitemap uses `https://deolaj.com`.
- The note `keywords` meta starts with a fixed list ("frontend engineer", "lagos", ...) that no
  longer describes these notes.
