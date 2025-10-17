export function decodeHtml(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;//gives plan text
}

//html → a string containing HTML entities (like &amp;, &quot;, &#039;).