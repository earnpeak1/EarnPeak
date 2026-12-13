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

NAV.push(['be', 'Backend', 'gear']);

AV.be = async () => {
  av('<div class="card"><p class="m">Connecting to backend...</p></div>');
  let cfg, ledger = null, ledgerError = '';
  try {
    const r = await backendRequest('/admin/config');
    cfg = r.config || r.data || r;
  } catch (e) {
    if (ast == 'be') av(`<div class="card"><h2>Backend not connected</h2><p class="m">${E(e.message)}</p></div>`);
    return;
  }
  try { ledger = (await backendRequest('/admin/ledger')).ledger || []; }
  catch (e) { ledgerError = e.message; }
  if (ast != 'be') return;
  const check = (id, label, on) => `<label style="display:flex;justify-content:space-between;align-items:center;padding:10px 0">${label}<input type="checkbox" id="${id}" ${on ? 'checked' : ''} style="width:22px;height:22px;margin:0"></label>`;
  const rows = (ledger || []).slice(0, 50).map(x => `<div style="padding:8px 0;border-top:1px solid var(--b);overflow-wrap:anywhere">${Object.entries(x).slice(0, 6).map(([k, v]) => `<span class="m">${E(k)}: ${E(String(typeof v == 'object' ? JSON.stringify(v) : v))}</span>`).join('<br>')}</div>`).join('');
  av(`<div class="card"><h2>Backend connected ✓</h2><p class="m">Press Save to apply these settings to the user app.</p>
${check('bp', 'Payouts paused', cfg.payoutsPaused)}${check('bm', 'Maintenance mode', cfg.maintenanceMode)}
<span class="m">Announcement</span><textarea id="ba2" rows="3">${E(cfg.announcement || '')}</textarea><button class="btn" id="bs">Save</button></div>
<div class="card"><h2>Wallet ledger</h2>${ledgerError ? `<p class="m">${E(ledgerError)}</p>` : rows || '<p class="m">No entries yet.</p>'}</div>`);
  document.getElementById('bs').onclick = async e => {
    e.target.disabled = true;
    const body = {};
    ['service', 'phase', 'dailyRewardsEnabled', 'walletBackendWithdrawable', 'mode'].forEach(k => { if (k in cfg) body[k] = cfg[k]; });
    body.payoutsPaused = document.getElementById('bp').checked;
    body.maintenanceMode = document.getElementById('bm').checked;
    body.announcement = document.getElementById('ba2').value.trim();
    try {
      try { await backendRequest('/admin/config', { method: 'PUT', body }); }
      catch (x) {
        if (!/route not found/i.test(x.message)) throw x;
        await backendRequest('/admin/config', { method: 'POST', body });
      }
      await D.doc('settings/app').set({ payoutsPaused: body.payoutsPaused, maintenance: body.maintenanceMode, announcement: body.announcement });
      toast('Saved. User app updated.');
      AV.be();
    } catch (x) {
      e.target.disabled = false;
      toast('Not saved: ' + x.message);
    }
  };
};
