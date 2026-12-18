/* Landing page: fills in each room block with its cabinet / item counts and wires the theme button. */
(function () {
  'use strict';
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  Object.keys(window.ROOMS).forEach((id) => {
    const room = window.ROOMS[id];
    const data = window[room.dataVar] || { cabinets: {} };
    const ids = room.cabinets.map((c) => c.id);
    const items = ids.reduce((n, c) => n + ((data.cabinets[c] || []).length), 0);
    const empty = ids.filter((c) => !(data.cabinets[c] || []).length).length;
    const el = document.querySelector('[data-stat="' + id + '"]');
    if (el) {
      el.replaceChildren();
      [plural(ids.length, 'cabinet'), plural(items, 'item'), empty ? empty + ' empty' : ''].filter(Boolean).forEach((t) => {
        const line = document.createElement('span'); line.textContent = t; el.append(line);
      });
    }
  });
  /* ---------------- search across every room ---------------- */
  const norm = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const escRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const el = (tag, cls, ...kids) => {
    const e = document.createElement(tag); if (cls) e.className = cls;
    kids.flat().forEach((k) => { if (k != null && k !== false) e.append(k); }); return e;
  };
  const hl = (text, tokens) => {
    const frag = document.createDocumentFragment();
    const toks = tokens.filter(Boolean).map(escRe);
    if (!text) return frag;
    if (!toks.length) { frag.append(text); return frag; }
    String(text).split(new RegExp('(' + toks.join('|') + ')', 'gi')).forEach((part, i) => {
      if (i % 2 === 1) frag.append(el('mark', '', part)); else if (part) frag.append(part);
    });
    return frag;
  };
  const ENTRIES = [];
  Object.keys(window.ROOMS).forEach((rid) => {
    const room = window.ROOMS[rid], data = window[room.dataVar] || { cabinets: {} };
    room.cabinets.forEach((c) => {
      (data.cabinets[c.id] || []).forEach((it) => ENTRIES.push({
        room: rid, cab: c.id, item: it,
        hay: [it.name, it.qty, it.condition, it.remarks, it.tags.join(' '), c.id, room.name].join(' ').toLowerCase(),
        norm: it.tags.map(norm).concat(norm(c.id)).join(' '),
      }));
      ((data.notes || {})[c.id] || []).forEach((t) => ENTRIES.push({
        room: rid, cab: c.id, note: t.charAt(0).toUpperCase() + t.slice(1), hay: (t + ' ' + c.id + ' ' + room.name).toLowerCase(), norm: norm(c.id),
      }));
    });
    (room.projects || []).forEach((p) => ENTRIES.push({
      room: rid, cab: null, project: p, hay: (p.name + ' in-house innovation project table centre center ' + room.name).toLowerCase(), norm: '',
    }));
  });

  const input = document.getElementById('q'), clearBtn = document.getElementById('clear'), box = document.getElementById('results');
  const href = (rid, q, cab) => window.ROOMS[rid].page + '#tab=search&q=' + encodeURIComponent(q) + (cab ? '&cab=' + encodeURIComponent(cab) : '');

  function render() {
    const q = input.value.trim();
    clearBtn.hidden = !q; box.replaceChildren(); box.hidden = !q;
    if (!q) return;
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = ENTRIES.filter((e) => tokens.every((t) => e.hay.includes(t) || (norm(t).length >= 3 && e.norm.includes(norm(t)))));
    const qn = norm(q);                       // typing just a cabinet name, e.g. HC-03, shows that cabinet in each room
    Object.keys(window.ROOMS).forEach((rid) => window.ROOMS[rid].cabinets.forEach((c) => {
      if (norm(c.id) === qn && !hits.some((e) => e.room === rid && e.cab === c.id)) hits.push({ room: rid, cab: c.id, empty: true });
    }));
    if (!hits.length) {
      box.append(el('div', 'banner bad', el('div', '', el('b', '', 'Not found in any room'),
        'Nothing matches “' + q + '”. Check the spelling, try a shorter word, or search by the asset tag.')));
      return;
    }
    const groups = new Map();                 // room -> cabinet -> entries
    hits.forEach((e) => {
      const k = e.room + '|' + (e.cab || '');
      if (!groups.has(k)) groups.set(k, { room: e.room, cab: e.cab, list: [] });
      groups.get(k).list.push(e);
    });
    const real = hits.filter((e) => !e.empty).length;
    box.append(el('div', 'banner ok', el('div', '', el('b', '', real ? 'Yes, we have it' : 'Cabinet found'),
      real ? real + (real === 1 ? ' match' : ' matches') + ' across ' + groups.size + (groups.size === 1 ? ' location' : ' locations') + '. Click a result to see it on the map.' : 'That cabinet has no items.')));
    window.ROOMS && Object.keys(window.ROOMS).forEach((rid) => {
      [...groups.values()].filter((g) => g.room === rid).forEach((g) => {
        const room = window.ROOMS[rid];
        const group = el('div', 'group');
        group.append(el('a', 'groupHead', el('span', '', el('span', 'badge', room.name + ' · ' + (g.cab || 'Centre table'))),
          el('span', 'go', 'Open', (function () { const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('viewBox', '0 0 24 24'); sv.setAttribute('class', 'ico'); sv.innerHTML = '<path d="M5 12h14M13 6l6 6-6 6"/>'; return sv; })())));
        group.firstChild.href = href(rid, q, g.cab);
        g.list.forEach((e) => {
          if (e.item) {
            const it = e.item;
            group.append(el('div', 'hit', el('div', 'nm', hl(it.name, tokens)),
              el('div', 'meta', it.qty ? el('span', '', 'Qty: ', hl(it.qty, tokens)) : null,
                it.condition ? el('span', 'cond ' + it.condition.toLowerCase().split(' ')[0], it.condition) : null,
                it.remarks ? el('span', '', hl(it.remarks, tokens)) : null),
              it.tags.length ? el('div', 'tagrow', it.tags.map((t) => el('span', 'tag', hl(t, tokens)))) : null));
          } else if (e.note) group.append(el('div', 'hit', el('div', 'nm', hl(e.note, tokens))));
          else if (e.project) group.append(el('div', 'hit', el('div', 'nm', hl(e.project.name, tokens)), el('div', 'meta', 'In-house innovation project on the centre table')));
          else group.append(el('div', 'hit', el('span', 'helper', window.ROOMS[rid].emptyText)));
        });
        box.append(group);
      });
    });
  }
  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { input.value = ''; render(); } });
  clearBtn.addEventListener('click', () => { input.value = ''; render(); input.focus(); });

  document.getElementById('theme').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
  });
})();
