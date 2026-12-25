import { useState } from 'react';

export default function LinkForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [tag, setTag] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanUrl = url.trim();
    if (!cleanTitle || !cleanUrl) return;
    const normalizedUrl = /^https?:\/\//i.test(cleanUrl)
      ? cleanUrl
      : `https://${cleanUrl}`;
    onAdd({ title: cleanTitle, url: normalizedUrl, tag: tag.trim() });
    setTitle('');
    setUrl('');
    setTag('');
  }

  return (
    <form className="link-form" onSubmit={handleSubmit}>
      <h2>Add a link</h2>
      <label>
        Title
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="My channel"
          required
        />
      </label>
      <label>
        URL
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://example.com"
          inputMode="url"
          required
        />
      </label>
      <label>
        Tag (optional)
        <input
          value={tag}
          onChange={(event) => setTag(event.target.value)}
          placeholder="Music"
        />
      </label>
      <button type="submit">Add link</button>
    </form>
  );
}
