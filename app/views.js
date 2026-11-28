// DealRadar views: turn the deal data into HTML. All prices are formatted and
// all discounts computed here, so a card can never show a discount that does not
// follow from its two prices.

function money(amount) {
  return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function moneyShort(amount) {
  return '$' + Math.round(amount).toLocaleString('en-US');
}

function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function savedAmount(deal) {
  return deal.usual - deal.sale;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(text) {
  return escapeHtml(text).replace(/'/g, '&#39;');
}

function categoryLabel(slug) {
  const found = CATEGORIES.find((c) => c.slug === slug);
  return found ? found.label : slug;
}

function badgeHtml(deal) {
  return (
    '<span class="badge badge-' +
    deal.signal +
    '" title="' +
    escapeAttr(SIGNAL_NOTES[deal.signal]) +
    '">' +
    SIGNAL_LABELS[deal.signal] +
    '</span>'
  );
}

function dealCardHtml(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  const saveText =
    deal.signal === 'inflated'
      ? 'Claimed saving ' + money(saved) + ' — against an inflated list price'
      : 'You save ' + money(saved);
  return (
    '<article class="deal-card">' +
    '<div class="card-top"><span class="store-chip">' +
    escapeHtml(deal.store) +
    '</span>' +
    badgeHtml(deal) +
    '</div>' +
    '<h2><a href="#/deal/' +
    deal.slug +
    '">' +
    escapeHtml(deal.name) +
    '</a></h2>' +
    '<div class="price-row"><span class="sale-price">' +
    money(deal.sale) +
    '</span><span class="usual-price">' +
    money(deal.usual) +
    '</span><span class="discount-pill">−' +
    pct +
    '%</span></div>' +
    '<p class="save-line' +
    (deal.signal === 'inflated' ? ' inflated-note' : '') +
    '">' +
    saveText +
    '</p>' +
    '<p class="verdict">' +
    escapeHtml(deal.verdict) +
    '</p>' +
    '<p class="checked-line">Checked ' +
    CHECKED_ON +
    ' · Source: ' +
    escapeHtml(deal.source) +
    '</p>' +
    '<div class="card-actions">' +
    '<a class="store-link" href="' +
    escapeAttr(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    escapeHtml(deal.store) +
    ' →</a>' +
    '<a class="details-link" href="#/deal/' +
    deal.slug +
    '">Details</a>' +
    '</div>' +
    '</article>'
  );
}

function gridHtml(deals, totalCount) {
  if (deals.length === 0) {
    return (
      '<p class="result-line">Showing <strong>0</strong> of ' +
      totalCount +
      ' deals.</p>' +
      '<div class="empty-state"><p>No deals match that search. Try a different word, or clear the filters.</p>' +
      '<button type="button" id="clear-filters">Show all deals</button></div>'
    );
  }
  return (
    '<p class="result-line">Showing <strong>' +
    deals.length +
    '</strong> of ' +
    totalCount +
    ' deals.</p>' +
    '<div class="deal-grid">' +
    deals.map(dealCardHtml).join('') +
    '</div>'
  );
}

function compareTableHtml(deal) {
  if (!deal.also || deal.also.length === 0) return '';
  const rows = [{ store: deal.store, price: deal.sale, note: 'This listing' }]
    .concat(deal.also)
    .sort((a, b) => a.price - b.price);
  const best = rows[0].price;
  return (
    '<h2>Same product, other stores</h2>' +
    '<table class="compare-table"><thead><tr><th>Store</th><th>Price</th><th>Note</th></tr></thead><tbody>' +
    rows
      .map(
        (row) =>
          '<tr><td>' +
          escapeHtml(row.store) +
          '</td><td class="' +
          (row.price === best ? 'best' : '') +
          '">' +
          money(row.price) +
          (row.price === best ? ' ★ lowest' : '') +
          '</td><td>' +
          escapeHtml(row.note || '') +
          '</td></tr>',
      )
      .join('') +
    '</tbody></table>'
  );
}

function detailHtml(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  return (
    '<article class="detail">' +
    '<a class="back-link" href="#/">← All deals</a>' +
    '<h1>' +
    escapeHtml(deal.name) +
    '</h1>' +
    '<div class="card-top"><span class="store-chip">' +
    escapeHtml(deal.store) +
    ' · ' +
    escapeHtml(categoryLabel(deal.category)) +
    '</span>' +
    badgeHtml(deal) +
    '</div>' +
    '<div class="detail-prices"><span class="sale-price">' +
    money(deal.sale) +
    '</span><span class="usual-price">' +
    money(deal.usual) +
    '</span><span class="discount-pill">−' +
    pct +
    '%</span></div>' +
    '<p class="save-line' +
    (deal.signal === 'inflated' ? ' inflated-note' : '') +
    '">' +
    (deal.signal === 'inflated'
      ? 'Claimed saving ' + money(saved) + ' — against an inflated list price'
      : 'You save ' + money(saved)) +
    '</p>' +
    '<h2>Our verdict</h2>' +
    '<p class="verdict">' +
    escapeHtml(deal.verdict) +
    '</p>' +
    compareTableHtml(deal) +
    '<h2>What we checked</h2>' +
    '<ul class="check-list">' +
    '<li>Sale price <strong>' +
    money(deal.sale) +
    '</strong> and usual price <strong>' +
    money(deal.usual) +
    '</strong> read at the store on ' +
    CHECKED_ON +
    '.</li>' +
    '<li>Source: ' +
    escapeHtml(deal.source) +
    '.</li>' +
    '<li>Signal: <strong>' +
    SIGNAL_LABELS[deal.signal] +
    '</strong> — ' +
    escapeHtml(SIGNAL_NOTES[deal.signal]) +
    '</li>' +
    '<li>Prices move fast on Black Friday — the store’s checkout price is final.</li>' +
    '</ul>' +
    '<div class="detail-actions">' +
    '<a class="store-link" href="' +
    escapeAttr(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    escapeHtml(deal.store) +
    ' →</a>' +
    '<a class="details-link" href="#/">← Back to all deals</a>' +
    '</div>' +
    '</article>'
  );
}

function totalsHtml() {
  const totalSaved = DEALS.reduce((sum, deal) => sum + savedAmount(deal), 0);
  const lows = DEALS.filter((deal) => deal.signal === 'new-low').length;
  const stores = new Set(DEALS.map((deal) => deal.store)).size;
  return {
    deals: String(DEALS.length),
    savings: moneyShort(totalSaved),
    lows: String(lows),
    stores: String(stores),
  };
}
