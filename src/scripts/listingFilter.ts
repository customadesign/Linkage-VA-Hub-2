// Generic client-side search / filter / sort / paginate engine for the
// marketplace listing pages (find-a-job, find-a-virtual-assistant).
//
// Configuration is read entirely from the DOM via data-* attributes so the
// same engine drives any listing without per-page JS. See find-a-job.astro
// for the markup contract. Vanilla TS, no framework.

type SortKey =
  | 'newest'
  | 'salary-desc'
  | 'salary-asc'
  | 'rate-asc'
  | 'rate-desc'
  | 'rating-desc'
  | 'reviews-desc'
  | 'relevant';

interface RateRange {
  min: number;
  max: number;
}

function parseRateRange(label: string): RateRange | null {
  // Matches "$10–$15 / hr", "$15-20/hr", "$20+ / hr".
  const nums = (label.match(/\d+(?:\.\d+)?/g) || []).map(Number);
  if (nums.length === 0) return null;
  if (/\+/.test(label)) return { min: nums[0], max: Infinity };
  if (nums.length === 1) return { min: nums[0], max: nums[0] };
  return { min: nums[0], max: nums[1] };
}

function num(value: string | undefined): number {
  const n = parseFloat(value || '');
  return Number.isFinite(n) ? n : 0;
}

function comparator(sort: SortKey): (a: HTMLElement, b: HTMLElement) => number {
  const order = (el: HTMLElement) => num(el.dataset.order);
  switch (sort) {
    case 'salary-desc':
      return (a, b) => num(b.dataset.sortSalary) - num(a.dataset.sortSalary);
    case 'salary-asc':
      return (a, b) => num(a.dataset.sortSalary) - num(b.dataset.sortSalary);
    case 'rate-asc':
      return (a, b) => num(a.dataset.sortRate) - num(b.dataset.sortRate);
    case 'rate-desc':
      return (a, b) => num(b.dataset.sortRate) - num(a.dataset.sortRate);
    case 'rating-desc':
      return (a, b) => num(b.dataset.sortRating) - num(a.dataset.sortRating);
    case 'reviews-desc':
      return (a, b) => num(b.dataset.sortReviews) - num(a.dataset.sortReviews);
    case 'newest':
    case 'relevant':
    default:
      return (a, b) => order(a) - order(b);
  }
}

function initRoot(root: HTMLElement): void {
  const search = root.querySelector<HTMLInputElement>('[data-listing-search]');
  const filters = Array.from(
    root.querySelectorAll<HTMLSelectElement>('select[data-listing-filter]'),
  );
  const sortSel = root.querySelector<HTMLSelectElement>('[data-listing-sort]');
  const countEl = root.querySelector<HTMLElement>('[data-listing-count]');
  const itemsBox = root.querySelector<HTMLElement>('[data-listing-items]');
  const emptyEl = root.querySelector<HTMLElement>('[data-listing-empty]');
  const resets = Array.from(root.querySelectorAll<HTMLElement>('[data-listing-reset]'));
  const pagEl = root.querySelector<HTMLElement>('[data-listing-pagination]');
  if (!itemsBox) return;

  const items = Array.from(itemsBox.querySelectorAll<HTMLElement>('[data-listing-item]'));
  const pageSize = num(root.dataset.listingPageSize) || items.length || 1;

  let currentPage = 1;

  function selectedSort(): SortKey {
    const opt = sortSel?.selectedOptions[0];
    return (opt?.dataset.sortKey as SortKey) || 'newest';
  }

  function matchesFilters(item: HTMLElement): boolean {
    for (const sel of filters) {
      const anyVal = sel.dataset.listingAny ?? sel.options[0]?.value ?? '';
      const val = sel.value;
      if (val === anyVal || val === '') continue;
      const match = sel.dataset.listingMatch || 'exact';
      if (match === 'rate') {
        const range = parseRateRange(val);
        if (!range) continue;
        const rate = num(item.dataset.sortRate);
        if (rate < range.min || rate > range.max) return false;
      } else {
        const key = sel.dataset.listingFilter || '';
        const field = (item.dataset[`f${key.charAt(0).toUpperCase()}${key.slice(1)}`] || '')
          .toLowerCase();
        const needle = val.toLowerCase();
        if (match === 'includes') {
          if (!field.includes(needle)) return false;
        } else if (field !== needle) {
          return false;
        }
      }
    }
    return true;
  }

  function syncUrl(): void {
    const params = new URLSearchParams();
    const q = search?.value.trim() || '';
    if (q) params.set('q', q);
    for (const sel of filters) {
      const anyVal = sel.dataset.listingAny ?? sel.options[0]?.value ?? '';
      const param = sel.dataset.listingParam;
      if (param && sel.value && sel.value !== anyVal) params.set(param, sel.value);
    }
    if (sortSel && sortSel.selectedIndex > 0) {
      params.set('sort', sortSel.value);
    }
    if (currentPage > 1) params.set('page', String(currentPage));
    const qs = params.toString();
    const url = qs ? `${location.pathname}?${qs}` : location.pathname;
    history.replaceState(null, '', url);
  }

  function renderPagination(totalPages: number): void {
    if (!pagEl) return;
    if (totalPages <= 1) {
      pagEl.hidden = true;
      pagEl.innerHTML = '';
      return;
    }
    pagEl.hidden = false;
    const parts: string[] = [];
    const disPrev = currentPage === 1 ? ' aria-disabled="true"' : '';
    const disNext = currentPage === totalPages ? ' aria-disabled="true"' : '';
    parts.push(
      `<button type="button" class="page-arrow" data-page-prev aria-label="Previous page"${disPrev}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg></button>`,
    );
    for (let p = 1; p <= totalPages; p++) {
      const active = p === currentPage ? ' active' : '';
      const cur = p === currentPage ? ' aria-current="page"' : '';
      parts.push(
        `<button type="button" class="page-num${active}" data-page="${p}"${cur}>${p}</button>`,
      );
    }
    parts.push(
      `<button type="button" class="page-arrow" data-page-next aria-label="Next page"${disNext}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></button>`,
    );
    pagEl.innerHTML = parts.join('');
  }

  function apply(updateUrl = true): void {
    const q = (search?.value || '').trim().toLowerCase();
    const visible = items.filter(
      (item) =>
        (q === '' || (item.dataset.text || '').includes(q)) && matchesFilters(item),
    );
    visible.sort(comparator(selectedSort()));

    const total = visible.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    if (currentPage > totalPages) currentPage = totalPages;
    const start = (currentPage - 1) * pageSize;
    const pageItems = new Set(visible.slice(start, start + pageSize));

    // Re-order visible items in the container, then hide the rest.
    for (const item of visible) itemsBox!.appendChild(item);
    for (const item of items) {
      const show = pageItems.has(item);
      item.hidden = !show;
      item.style.display = show ? '' : 'none';
    }

    if (countEl) countEl.textContent = String(total);
    if (emptyEl) emptyEl.hidden = total > 0;
    renderPagination(totalPages);
    if (updateUrl) syncUrl();
  }

  function initFromUrl(): void {
    const params = new URLSearchParams(location.search);
    if (search) search.value = params.get('q') || '';
    for (const sel of filters) {
      const param = sel.dataset.listingParam;
      const val = param ? params.get(param) : null;
      if (val && Array.from(sel.options).some((o) => o.value === val)) sel.value = val;
    }
    const sort = params.get('sort');
    if (sortSel && sort && Array.from(sortSel.options).some((o) => o.value === sort)) {
      sortSel.value = sort;
    }
    const page = parseInt(params.get('page') || '1', 10);
    currentPage = Number.isFinite(page) && page > 0 ? page : 1;
  }

  // --- Events ---
  let t: number | undefined;
  search?.addEventListener('input', () => {
    window.clearTimeout(t);
    t = window.setTimeout(() => {
      currentPage = 1;
      apply();
    }, 200);
  });
  const form = search?.closest('form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    window.clearTimeout(t);
    currentPage = 1;
    apply();
  });
  for (const sel of [...filters, ...(sortSel ? [sortSel] : [])]) {
    sel.addEventListener('change', () => {
      currentPage = 1;
      apply();
    });
  }
  for (const btn of resets) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (search) search.value = '';
      for (const sel of filters) sel.selectedIndex = 0;
      if (sortSel) sortSel.selectedIndex = 0;
      currentPage = 1;
      apply();
    });
  }
  pagEl?.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-page],[data-page-prev],[data-page-next]');
    if (!target || target.getAttribute('aria-disabled') === 'true') return;
    if (target.hasAttribute('data-page-prev')) currentPage = Math.max(1, currentPage - 1);
    else if (target.hasAttribute('data-page-next')) currentPage += 1;
    else currentPage = num(target.dataset.page) || 1;
    apply();
    root.querySelector('[data-listing-items]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  window.addEventListener('popstate', () => {
    initFromUrl();
    apply(false);
  });

  initFromUrl();
  apply(false);
}

export function initListingFilters(): void {
  document
    .querySelectorAll<HTMLElement>('[data-listing]')
    .forEach((root) => initRoot(root));
}
