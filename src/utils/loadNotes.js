/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { generateNotePosts } = require('./sitemapUtils');

function readMarkdownNotes() {
  const directory = path.join(process.cwd(), 'content', 'notes');
  return fs
    .readdirSync(directory)
    .filter((name) => name.endsWith('.md') && name !== 'README.md')
    .map((name) => {
      const { data, content } = matter(fs.readFileSync(path.join(directory, name), 'utf8'));
      const { publishedAt, updatedAt = publishedAt, ...fields } = data;
      if (
        typeof publishedAt !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(publishedAt) ||
        !Number.isFinite(Date.parse(publishedAt)) ||
        name !== fields.slug + '.md'
      ) {
        throw new Error('Invalid publication date or slug in ' + name);
      }
      return {
        sys: { id: fields.slug, created: publishedAt, updated: updatedAt },
        fields: { ...fields, body: content.trim() },
      };
    });
}

async function loadNotes(client) {
  const entries = [];
  let page;
  do {
    page = await client.getEntries({
      content_type: 'notes',
      order: 'sys.createdAt',
      skip: entries.length,
      limit: 100,
    });
    entries.push(...page.items);
  } while (page.items.length && entries.length < page.total);

  const bySlug = new Map();
  for (const note of [...generateNotePosts(entries), ...readMarkdownNotes()]) {
    bySlug.set(note.fields.slug, note);
  }
  // Navigation walks oldest first. Lists reverse this order for display.
  return Array.from(bySlug.values()).sort(
    (a, b) => Date.parse(a.sys.created) - Date.parse(b.sys.created)
  );
}

function noteSummary(note) {
  return { ...note, fields: { ...note.fields, body: null } };
}

module.exports = { loadNotes, noteSummary };
