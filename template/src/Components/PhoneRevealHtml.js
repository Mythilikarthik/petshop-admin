import React, { useState, useMemo } from 'react';

const CATEGORY_SHORT_CODES = {
  pet_grooming: 'pg',
  pet_shop: 'ps',
  pet_shops: 'ps',
  pet_shop_south_india: 'ps_si',
  pet_grooming_south_india: 'pg_si',
  golden_retriever: 'gr',
  pet_boarding: 'pb',
  pet_clinic: 'vet',
  dog_trainer: 'dt',
  pet_breeders: 'br',
  chihuahua_puppies: 'cp',
  persian_cat: 'pc',
  doberman: 'db',
  pet_cemeteries_crematoriums: 'pcc',
  pet_food: 'pf',
};

const toSlugPart = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

const buildPseoEventName = (location, category, businessName) => {
  const locPart = toSlugPart(location) || 'unknown_area';
  const catKey = toSlugPart(category);
  const catPart = CATEGORY_SHORT_CODES[catKey] || catKey.slice(0, 4) || 'gen';
  const bizPart = toSlugPart(businessName) || 'listing';

  // Format: avadi_pg_fuzzy_wuzzy_pet_styling (max 40 chars for GA4)
  const fullEvent = `${locPart}_${catPart}_${bizPart}`.slice(0, 40).replace(/_+$/, '');
  return /^[a-z]/.test(fullEvent) ? fullEvent : `loc_${fullEvent}`.slice(0, 40);
};

const isFieldLabel = (txt) =>
  /^(phone|ph\.?|mobile|tel|contact|address|locality|location|rating|highlights|email|website|timing|hours|services|key\s*services|specialties|facilities|fees|price|pricing)\s*:?$/i.test(
    txt.trim()
  );

const cleanShopTitle = (txt) =>
  String(txt || '')
    .replace(/^\s*\d+[\).\-\s]+/, '') // strips leading "1. ", "2) ", etc.
    .replace(/[:\-–—]+$/, '')
    .trim();

const extractShopName = (textNode) => {
  const el = textNode.parentElement;
  if (!el) return '';

  // 1. TABLE ROW (<tr>): First column is the business name
  const tr = el.closest('tr');
  if (tr) {
    const firstCell = tr.querySelector('td, th');
    if (firstCell) {
      const title = cleanShopTitle(firstCell.textContent);
      if (title && !isFieldLabel(title)) return title;
    }
  }

  // 2. LIST ITEM (<li>):
  //    - <li><strong>Fuzzy Wuzzy...</strong><br><strong>Address:</strong>...<br><strong>Phone:</strong>...</li>
  //    - <h3>Wet Pets</h3><ul><li><strong>Phone:</strong>...</li></ul>
  const li = el.closest('li');
  if (li) {
    const boldTags = Array.from(li.querySelectorAll('strong, b'));
    for (const tag of boldTags) {
      const candidate = cleanShopTitle(tag.textContent);
      if (candidate && !isFieldLabel(candidate)) {
        return candidate;
      }
    }

    const firstLine = li.textContent.split(/\n|Address:|Locality:|Phone:|Contact:|Key Services:/i)[0];
    const lineCandidate = cleanShopTitle(firstLine);
    if (lineCandidate && !isFieldLabel(lineCandidate)) {
      return lineCandidate;
    }

    const listContainer = li.closest('ul, ol');
    let prev = listContainer ? listContainer.previousElementSibling : li.previousElementSibling;
    while (prev) {
      if (/^H[3-6]$/.test(prev.tagName) && prev.textContent.trim()) {
        return cleanShopTitle(prev.textContent);
      }
      const subHeading = prev.querySelector && prev.querySelector('h3, h4, h5, h6');
      if (subHeading && subHeading.textContent.trim()) {
        return cleanShopTitle(subHeading.textContent);
      }
      prev = prev.previousElementSibling;
    }
  }

  // 3. PARAGRAPH (<p>):
  //    - <p><strong>1. Central Bangalore Canines</strong><br>Locality:...<br>Contact: +91...</p>
  //    - <h3>TailWaggers Pet Grooming Studio</h3><p><strong>Address:</strong>...<strong>Contact:</strong> +91...</p>
  const p = el.closest('p');
  if (p) {
    const boldTags = Array.from(p.querySelectorAll('strong, b'));
    for (const tag of boldTags) {
      const candidate = cleanShopTitle(tag.textContent);
      if (candidate && !isFieldLabel(candidate)) {
        return candidate;
      }
    }

    const firstLine = p.textContent.split(/\n|Locality:|Address:|Contact:|Phone:|Key Services:/i)[0];
    const lineCandidate = cleanShopTitle(firstLine);
    if (lineCandidate && !isFieldLabel(lineCandidate)) {
      return lineCandidate;
    }

    let prev = p.previousElementSibling;
    while (prev) {
      if (/^H[3-6]$/.test(prev.tagName) && prev.textContent.trim()) {
        return cleanShopTitle(prev.textContent);
      }
      const subHeading = prev.querySelector && prev.querySelector('h3, h4, h5, h6');
      if (subHeading && subHeading.textContent.trim()) {
        return cleanShopTitle(subHeading.textContent);
      }
      prev = prev.previousElementSibling;
    }
  }

  // 4. GENERAL FALLBACK: Walk backwards through preceding elements for <h3>-<h6> or non-label <strong>/<b>
  let prev = el.previousElementSibling;
  while (prev) {
    if (/^H[3-6]$/.test(prev.tagName) && prev.textContent.trim()) {
      return cleanShopTitle(prev.textContent);
    }
    const boldEl = prev.querySelector && prev.querySelector('strong, b');
    if (boldEl) {
      const candidate = cleanShopTitle(boldEl.textContent);
      if (candidate && !isFieldLabel(candidate)) return candidate;
    }
    prev = prev.previousElementSibling;
  }

  let parentPrev = el.parentElement && el.parentElement.previousElementSibling;
  let steps = 0;
  while (parentPrev && steps < 4) {
    if (/^H[3-6]$/.test(parentPrev.tagName) && parentPrev.textContent.trim()) {
      return cleanShopTitle(parentPrev.textContent);
    }
    if (/^(STRONG|B)$/.test(parentPrev.tagName)) {
      const candidate = cleanShopTitle(parentPrev.textContent);
      if (candidate && !isFieldLabel(candidate)) return candidate;
    }
    parentPrev = parentPrev.previousElementSibling;
    steps++;
  }

  return '';
};

export function formatPhoneNumbersInHtml(
  htmlContent,
  revealedPhones = {},
  buttonText = 'View Phone Number'
) {
  if (!htmlContent) return '';

  const parser = new DOMParser();
  const doc = parser.parseFromString(String(htmlContent), 'text/html');
  let phoneIdx = 0;

  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, null, false);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    const parentEl = node.parentElement;
    if (
      parentEl &&
      (parentEl.closest('button.view-phone-btn') ||
        parentEl.closest('.revealed-phone-text') ||
        parentEl.closest('script, style'))
    ) {
      continue;
    }
    if (node.nodeValue && node.nodeValue.trim()) {
      textNodes.push(node);
    }
  }

  const phoneRegex =
    /(?:\+91[\s-]*|\(?0\d{2,4}\)?[\s-]*|\b)\d{2,5}(?:[\s-]*\d{2,5}){1,3}/g;

  textNodes.forEach((textNode) => {
    const text = textNode.nodeValue;
    phoneRegex.lastIndex = 0;

    const frag = doc.createDocumentFragment();
    let lastIndex = 0;
    let matchedAny = false;
    let match;

    while ((match = phoneRegex.exec(text)) !== null) {
      const rawMatch = match[0].replace(/[\s-]+$/, '');
      const digitCount = (rawMatch.match(/\d/g) || []).length;
      if (digitCount < 8) continue;

      matchedAny = true;
      const start = match.index;
      const end = start + rawMatch.length;

      if (start > lastIndex) {
        frag.appendChild(doc.createTextNode(text.slice(lastIndex, start)));
      }

      const id = `phone_${phoneIdx++}`;
      if (revealedPhones[id]) {
        const span = doc.createElement('span');
        span.className = 'revealed-phone-text';
        span.textContent = rawMatch;
        frag.appendChild(span);
      } else {
        const shopName = extractShopName(textNode);
        const btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'view-phone-btn';
        btn.setAttribute('data-phone-id', id);
        btn.setAttribute('data-phone', rawMatch);
        if (shopName) {
          btn.setAttribute('data-shop-name', shopName);
        }
        btn.textContent = buttonText;
        frag.appendChild(btn);
      }

      lastIndex = end;
    }

    if (!matchedAny) return;

    if (lastIndex < text.length) {
      frag.appendChild(doc.createTextNode(text.slice(lastIndex)));
    }

    textNode.parentNode.replaceChild(frag, textNode);
  });

  return doc.body.innerHTML;
}

export default function PhoneRevealHtml({
  html,
  category = '',
  location = '',
  className = 'excel-content p-0',
  buttonText = 'View Phone Number',
}) {
  const [revealedPhones, setRevealedPhones] = useState({});

  const processedHtml = useMemo(
    () => formatPhoneNumbersInHtml(html, revealedPhones, buttonText),
    [html, revealedPhones, buttonText]
  );

  const handleClick = (e) => {
    const btn = e.target.closest('.view-phone-btn');
    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();

    const phoneId = btn.getAttribute('data-phone-id');
    const phone = btn.getAttribute('data-phone');
    const shopName = btn.getAttribute('data-shop-name') || '';
    if (!phoneId || !phone) return;

    const eventName = buildPseoEventName(location, category, shopName);

    if (typeof window !== 'undefined') {
      const payload = {
        location_name: location || undefined,
        category_name: category || undefined,
        business_name: shopName || undefined,
      };

      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, payload);
      } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
          event: eventName,
          ...payload,
        });
      }
    }

    setRevealedPhones((prev) => ({
      ...prev,
      [phoneId]: phone,
    }));
  };

  return (
    <>
      <style>{`
        .view-phone-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: #fff5f0;
          color: #ff4e00;
          border: 1.5px solid #ff4e00;
          border-radius: 50px;
          padding: 4px 14px;
          font-size: 0.82rem;
          font-weight: 700;
          line-height: 1.4;
          letter-spacing: 0.2px;
          white-space: nowrap;
          cursor: pointer;
          margin-left: 6px;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 2px 6px rgba(255, 78, 0, 0.08);
        }
        .view-phone-btn:hover {
          background-color: #ff4e00;
          color: #ffffff;
          transform: translateY(-1px);
          box-shadow: 0 6px 14px rgba(255, 78, 0, 0.22);
        }
        .view-phone-btn:active {
          transform: translateY(0);
          box-shadow: 0 2px 4px rgba(255, 78, 0, 0.15);
        }
        .view-phone-btn:focus-visible {
          outline: 2px solid rgba(255, 78, 0, 0.4);
          outline-offset: 2px;
        }
        .revealed-phone-text {
          color: #111827;
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 0.3px;
          margin-left: 4px;
          white-space: nowrap;
        }
      `}</style>
      <div
        className={className}
        onClick={handleClick}
        dangerouslySetInnerHTML={{ __html: processedHtml }}
      />
    </>
  );
}
