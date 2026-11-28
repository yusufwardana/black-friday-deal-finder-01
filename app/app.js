// DealRadar app: search, filters, sort and hash routes. The category lives in
// the hash (#/cat/audio) so a filtered view is a real page you can link to;
// search text, store, discount and sort are live controls on the page.

(function () {
  var view = document.getElementById('view');
  var searchInput = document.getElementById('search');
  var chipsBox = document.getElementById('category-chips');
  var storeFilter = document.getElementById('store-filter');
  var discountFilter = document.getElementById('discount-filter');
  var sortOrder = document.getElementById('sort-order');

  var state = {
    category: 'all',
    query: '',
    store: 'all',
    minDiscount: 0,
    sort: 'discount',
  };

  function readRoute() {
    var hash = window.location.hash || '#/';
    var parts = hash.replace(/^#\/?/, '').split('/');
    if (parts[0] === 'deal' && parts[1]) return { page: 'deal', slug: parts[1] };
    if (parts[0] === 'cat' && parts[1]) return { page: 'grid', category: parts[1] };
    return { page: 'grid', category: 'all' };
  }

  function renderChips() {
    chipsBox.innerHTML = CATEGORIES.map(function (cat) {
      var active = state.category === cat.slug;
      var count =
        cat.slug === 'all'
          ? DEALS.length
          : DEALS.filter(function (d) { return d.category === cat.slug; }).length;
      return (
        '<button type="button" class="chip" data-category="' +
        cat.slug +
        '" aria-pressed="' +
        active +
        '">' +
        cat.label +
        ' (' +
        count +
        ')</button>'
      );
    }).join('');
  }

  function applyFilters() {
    var query = state.query.trim().toLowerCase();
    var list = DEALS.filter(function (deal) {
      if (state.category !== 'all' && deal.category !== state.category) return false;
      if (state.store !== 'all' && deal.store !== state.store) return false;
      if (discountPct(deal) < state.minDiscount) return false;
      if (query) {
        var hay = (deal.name + ' ' + deal.store + ' ' + categoryLabel(deal.category)).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });
    var sorted = list.slice();
    if (state.sort === 'discount') {
      sorted.sort(function (a, b) { return discountPct(b) - discountPct(a); });
    } else if (state.sort === 'saving') {
      sorted.sort(function (a, b) { return savedAmount(b) - savedAmount(a); });
    } else if (state.sort === 'price-asc') {
      sorted.sort(function (a, b) { return a.sale - b.sale; });
    } else if (state.sort === 'price-desc') {
      sorted.sort(function (a, b) { return b.sale - a.sale; });
    }
    return sorted;
  }

  function render() {
    var route = readRoute();
    document.body.classList.toggle('detail-page', route.page === 'deal');
    state.category = route.page === 'grid' ? route.category : state.category;
    if (route.page === 'deal') {
      var deal = DEALS.find(function (d) { return d.slug === route.slug; });
      view.innerHTML = deal
        ? detailHtml(deal)
        : '<div class="empty-state"><p>That deal is not in this finder.</p><a href="#/">Back to all deals</a></div>';
      renderChips();
      return;
    }
    renderChips();
    view.innerHTML = gridHtml(applyFilters(), DEALS.length);
    var clearButton = document.getElementById('clear-filters');
    if (clearButton) {
      clearButton.addEventListener('click', function () {
        state.query = '';
        state.store = 'all';
        state.minDiscount = 0;
        state.sort = 'discount';
        searchInput.value = '';
        storeFilter.value = 'all';
        discountFilter.value = '0';
        sortOrder.value = 'discount';
        window.location.hash = '#/';
        render();
      });
    }
  }

  function renderTotals() {
    var totals = totalsHtml();
    document.getElementById('total-deals').textContent = totals.deals;
    document.getElementById('total-savings').textContent = totals.savings;
    document.getElementById('total-lows').textContent = totals.lows;
    document.getElementById('total-stores').textContent = totals.stores;
  }

  chipsBox.addEventListener('click', function (event) {
    var button = event.target.closest('[data-category]');
    if (!button) return;
    var slug = button.getAttribute('data-category');
    window.location.hash = slug === 'all' ? '#/' : '#/cat/' + slug;
  });

  searchInput.addEventListener('input', function () {
    state.query = searchInput.value;
    if (readRoute().page === 'grid') render();
  });

  storeFilter.addEventListener('change', function () {
    state.store = storeFilter.value;
    render();
  });

  discountFilter.addEventListener('change', function () {
    state.minDiscount = Number(discountFilter.value);
    render();
  });

  sortOrder.addEventListener('change', function () {
    state.sort = sortOrder.value;
    render();
  });

  window.addEventListener('hashchange', render);

  renderTotals();
  render();
})();
