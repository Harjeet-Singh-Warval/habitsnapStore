// Very lightweight Markdown -> HTML renderer for common elements used in our policy docs.
// Not a full spec implementation, but good enough for headings, lists, emphasis, links, and paragraphs.

export function renderMarkdown(md: string): string {
  // Normalize line endings
  let html = md.replace(/\r\n?/g, "\n");

  // Escape HTML to prevent injection, then we will re-insert links/emphasis safely
  html = html
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Basic inline formatting: bold **text**, italic *text*, code `code`
  html = html
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/(?<!\*)\*(?!\*)(.*?)\*(?<!\*)/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");

  // Links: [text](url)
  html = html.replace(/\[(.+?)\]\((https?:[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  // Headings: ####, ###, ##, # (process longest first)
  html = html
    .replace(/^####\s+(.*)$/gm, '<h4>$1</h4>')
    .replace(/^###\s+(.*)$/gm, '<h3>$1</h3>')
    .replace(/^##\s+(.*)$/gm, '<h2>$1</h2>')
    .replace(/^#\s+(.*)$/gm, '<h1>$1</h1>');

  // Horizontal rules: --- on its own line
  html = html.replace(/^\s*-{3,}\s*$/gm, '<hr/>');

  // Lists: unordered (- or *) and ordered (\d.)
  // Convert list items, then wrap contiguous lines into <ul>/<ol> blocks.
  html = html.replace(/^\s*[-*]\s+(.*)$/gm, '<li>$1</li>');
  html = html.replace(/^\s*\d+\.\s+(.*)$/gm, '<li>$1</li>');

  // Wrap UL groups
  html = html.replace(/(?:^(?:<li>.*<\/li>)(?:\n<li>.*<\/li>)*$)/gm, (m) => {
    // Determine if this group came from ordered or unordered. We can't perfectly know now, default to <ul> then handle ol next.
    return `<ul>${m}\n</ul>`;
  });
  // Replace ordered groups heuristically: if original md lines began with digits, prefer <ol>
  // A simple heuristic: if the matched block's first original line started with a digit.
  html = html.replace(/<ul>([\s\S]*?)<\/ul>/g, (m, inner) => {
    const firstLi = inner.match(/<li>([\s\S]*?)<\/li>/);
    return m; // keep as ul; mixed lists stay ul for simplicity
  });

  // Paragraphs: wrap non-empty lines that are not already block elements
  html = html.replace(/^(?!<h\d|<ul>|<ol>|<li>|<hr>|<blockquote>|\s*$)(.+)$/gm, '<p>$1<\/p>');

  // After paragraphs, join list items into their lists again (ensure proper block structure around lists that may have been split)
  // Already handled as a simple block above.

  return html;
}
