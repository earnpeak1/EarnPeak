// Admin panel <-> EarnPeak Cloudflare backend
const BACKEND_URL = "https://earnpeak-backend.umardrazofficial13.workers.dev";

async function backendRequest(path, options = {}) {
  const user = A.currentUser;
  if (!user) throw new Error("Please login first");
  const token = await user.getIdToken();
  const response = await fetch(BACKEND_URL + path, {
    method: options.method || "GET",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
    ...(options.body ? { body: JSON.stringify(options.body) } : {})
  });
  const data = await response.json();
  if (!response.ok || data.success === false) throw new Error(data.error || "Backend request failed");
  return data;
}

NAV.push(['be', 'App Control', 'gear']);
document.head.insertAdjacentHTML('beforeend', '<style>#mb{flex:none;width:48px;height:48px;padding:0!important;justify-content:center;align-items:center}</style>');

// Settings seedha Firestore mein: Cloudflare down ho to bhi chalti hain
AV.be = async () => {
  let cfg;
  try {
    const s = await D.doc('settings/app').get();
    cfg = s.exists ? s.data() : {};
  } catch (e) {
    if (ast == 'be') { av('<div class="card"><h2>Could not load</h2><p class="m">Check your internet and try again.</p><button class="btn" id="br">Try again</button></div>'); document.getElementById('br').onclick = () => AV.be(); }
    return;
  }
  if (ast != 'be') return;
  const check = (id, label, on) => `<label style="display:flex;justify-content:space-between;align-items:center;padding:10px 0">${label}<input type="checkbox" id="${id}" ${on ? 'checked' : ''} style="width:22px;height:22px;margin:0"></label>`;
  av(`<div class="card"><h2>App Control</h2><p class="m">Press Save to apply these settings to the user app.</p>
${check('bp', 'Payouts paused', cfg.payoutsPaused)}${check('bm', 'Maintenance mode', cfg.maintenance)}
<span class="m">Announcement</span><textarea id="ba2" rows="3">${E(cfg.announcement || '')}</textarea><button class="btn" id="bs">Save</button></div>`);
  document.getElementById('bs').onclick = async e => {
    const btn = e.target, label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Saving...';
    toast('Saving...');
    const slow = setTimeout(() => toast('Slow connection, still saving...'), 8000);
    const v = {
      payoutsPaused: document.getElementById('bp').checked,
      maintenance: document.getElementById('bm').checked,
      announcement: document.getElementById('ba2').value.trim()
    };
    try {
      await D.doc('settings/app').set(v);
      toast('Saved. User app updated.');
    } catch (x) {
      toast('Not saved: ' + x.message);
    }
    clearTimeout(slow);
    btn.disabled = false; btn.textContent = label;
  };
};
