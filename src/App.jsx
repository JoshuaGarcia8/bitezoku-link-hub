import { useEffect, useMemo, useState } from 'react';
import LinkCard from './components/LinkCard.jsx';
import LinkForm from './components/LinkForm.jsx';
import { defaultLinks } from './data.js';

const STORAGE_KEY = 'bitezoku-links';

function loadLinks() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultLinks;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : defaultLinks;
  } catch {
    return defaultLinks;
  }
}

export default function App() {
  const [links, setLinks] = useState(loadLinks);
  const [search, setSearch] = useState('');

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  }, [links]);

  const filteredLinks = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return links;
    return links.filter((link) =>
      [link.title, link.url, link.tag]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query)),
    );
  }, [links, search]);

  function handleAdd({ title, url, tag }) {
    const id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `link-${Date.now()}`;
    setLinks((current) => [{ id, title, url, tag }, ...current]);
  }

  function handleRemove(id) {
    setLinks((current) => current.filter((link) => link.id !== id));
  }

  function handleReset() {
    setLinks(defaultLinks);
    setSearch('');
  }

  return (
    <main className="app">
      <header className="app__header">
        <p className="app__eyebrow">Bitezoku</p>
        <h1>Link Hub</h1>
        <p className="app__intro">
          Music, video and social links in one place. Search them, add your
          own, or remove the ones you no longer need — your list is saved in
          this browser.
        </p>
      </header>

      <section className="app__toolbar" aria-label="Search links">
        <label className="search">
          Search links
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by title, URL or tag"
            type="search"
          />
        </label>
        <button type="button" className="reset-button" onClick={handleReset}>
          Reset to defaults
        </button>
      </section>

      <LinkForm onAdd={handleAdd} />

      <section aria-label="Links">
        {filteredLinks.length > 0 ? (
          <div className="link-grid">
            {filteredLinks.map((link) => (
              <LinkCard key={link.id} link={link} onRemove={handleRemove} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No links match your search yet.</p>
        )}
      </section>
    </main>
  );
}
