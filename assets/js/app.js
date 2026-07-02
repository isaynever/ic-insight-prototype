/* ===========================================================
   IC — общий слой прототипа B2B-портала СК «Инсайт».
   Данные хранятся в localStorage (IC_DB), сессия — в localStorage (IC_SESSION).
   =========================================================== */
(function(){
  const DB_KEY = 'IC_DB_V1';
  const SESSION_KEY = 'IC_SESSION_V1';
  const ROOT = (function(){
    const path = location.pathname;
    const inSub = /\/(contracts|reports|acts|receivables|payments|agent-agreement)\//.test(path);
    return inSub ? '../' : './';
  })();

  const ICONS = {
    home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9.5a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10"/>',
    doc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    car:'<path d="M4 16V11l2.2-4.4A2 2 0 0 1 8 5.5h8a2 2 0 0 1 1.8 1.1L20 11v5"/><circle cx="7.5" cy="16.5" r="1.6"/><circle cx="16.5" cy="16.5" r="1.6"/><path d="M4 16h2.4M20 16h-2.4M9.4 16h5.2"/>',
    contract:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/><path d="M15.5 15.5 17 17l2.5-2.5" stroke-width="1.8"/>',
    wallet:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="17" cy="14.2" r="1"/>',
    sign:'<path d="M4 19h16"/><path d="M6 15.5 15 6.5a1.6 1.6 0 0 1 2.3 2.3L8.3 17.8 5 19l1.2-3.3Z"/>',
    chart:'<path d="M4 20V10M11 20V4M18 20v-7"/><path d="M3 20h18"/>',
    card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c2.4.3 4.5 2.5 4.5 5.8"/>',
    logout:'<path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3"/><path d="M14 16l4-4-4-4"/><path d="M18 12H8"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    check:'<path d="M4 12.5 9 17l11-11"/>',
    alert:'<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-5-5"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    chevron:'<path d="M9 5l7 7-7 7"/>',
    filecheck:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8.5 12.5 2 2 4-4.4"/>',
    bank:'<path d="M4 10 12 4l8 6"/><path d="M5 10v9M9 10v9M15 10v9M19 10v9"/><path d="M3 21h18"/>',
    bell:'<path d="M18 16v-5a6 6 0 1 0-12 0v5l-2 3h16l-2-3Z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    phone:'<path d="M6 3h3l1.6 4.3-2 1.6a12 12 0 0 0 6.5 6.5l1.6-2L21 15v3a2 2 0 0 1-2 2C10.4 20 4 13.6 4 5a2 2 0 0 1 2-2Z"/>',
  };
  function icon(name, cls){
    return `<svg class="${cls||'ic'}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||''}</svg>`;
  }

  /* ---------------- DB ---------------- */
  function loadDB(){
    let raw = localStorage.getItem(DB_KEY);
    if(!raw){
      const db = JSON.parse(JSON.stringify(IC_SEED));
      localStorage.setItem(DB_KEY, JSON.stringify(db));
      return db;
    }
    try{ return JSON.parse(raw); }catch(e){ localStorage.removeItem(DB_KEY); return loadDB(); }
  }
  function saveDB(db){ localStorage.setItem(DB_KEY, JSON.stringify(db)); }
  function resetDB(){ localStorage.removeItem(DB_KEY); return loadDB(); }

  let DB = loadDB();

  function uid(prefix){ return prefix + '-' + Math.random().toString(36).slice(2,8); }

  /* ---------------- Session / auth ---------------- */
  function getSession(){
    try{ return JSON.parse(localStorage.getItem(SESSION_KEY)); }catch(e){ return null; }
  }
  function setSession(userId){ localStorage.setItem(SESSION_KEY, JSON.stringify({ userId })); }
  function clearSession(){ localStorage.removeItem(SESSION_KEY); }
  function currentUser(){
    const s = getSession();
    if(!s) return null;
    return DB.users.find(u => u.id === s.userId) || null;
  }
  function requireAuth(){
    if(!currentUser()){ location.href = ROOT + 'index.html'; }
  }
  function switchRole(userId){ setSession(userId); location.reload(); }

  /* ---------------- Visibility helpers ---------------- */
  function myAgentIds(){
    const u = currentUser();
    if(!u) return [];
    if(u.role === 'agent') return [u.id];
    return DB.users.filter(x => x.role==='agent' && x.curatorId === u.id).map(x=>x.id);
  }
  function visible(list){
    const ids = myAgentIds();
    return list.filter(x => ids.includes(x.agentId));
  }
  function agentById(id){ return DB.users.find(u=>u.id===id); }
  function clientById(id){ return DB.clients.find(c=>c.id===id); }
  function vehicleById(id){ return DB.vehicles.find(v=>v.id===id); }

  /* ---------------- Formatting ---------------- */
  function money(n){ return (Math.round(n)).toLocaleString('ru-RU') + ' ₽'; }
  function dateRu(d){ if(!d) return '—'; const [y,m,day]=d.split('-'); return `${day}.${m}.${y}`; }
  function todayISO(){ return new Date().toISOString().slice(0,10); }
  function daysBetween(a,b){ return Math.round((new Date(b) - new Date(a))/86400000); }

  const CONTRACT_STATUS = {
    draft:{label:'Проект', cls:'badge-gray'},
    calc:{label:'Расчёт', cls:'badge-gray'},
    rsa_check:{label:'Проверка РСА', cls:'badge-orange'},
    rsa_ok:{label:'Проверка РСА пройдена', cls:'badge-blue'},
    awaiting_payment:{label:'Ожидает оплаты', cls:'badge-orange'},
    paid:{label:'Оплачен', cls:'badge-blue'},
    active:{label:'Действует', cls:'badge-green'},
    overdue:{label:'ПДЗ (просрочен платёж)', cls:'badge-red'},
    terminated:{label:'Расторгнут', cls:'badge-gray'},
    expired:{label:'Истёк', cls:'badge-gray'},
  };
  const REPORT_STATUS = {
    to_sign_esign:{label:'Отправлен на подтверждение', cls:'badge-orange'},
    remarks:{label:'Направлены замечания', cls:'badge-red'},
    signing:{label:'На подписании ЭЦП', cls:'badge-blue'},
    signed:{label:'Подписан', cls:'badge-blue'},
    posted:{label:'Проведён', cls:'badge-navy'},
    partially_paid:{label:'Частично оплачен', cls:'badge-orange'},
    paid:{label:'Оплачен', cls:'badge-green'},
  };
  const ACT_STATUS = {
    to_sign_pep:{label:'Отправлен на подтверждение', cls:'badge-orange'},
    signed:{label:'Подписан', cls:'badge-green'},
    paid:{label:'Оплачен', cls:'badge-green'},
  };
  const DS_STATUS = {
    to_sign:{label:'К подписанию ЭЦП', cls:'badge-orange'},
    to_sign_manual:{label:'К подписанию вручную', cls:'badge-gray'},
    signed:{label:'Подписан', cls:'badge-green'},
  };
  const PRODUCT_LABEL = { OSAGO_FL:'ОСАГО (ФЛ)', OSAGO_UL:'ОСАГО (ЮЛ)', KASKO:'КАСКО Моторс V2' };
  const PAYTYPE_LABEL = {
    receipt_a7:'Квитанция А7 (наличные)',
    cashless_agent:'Безналичная оплата от Агента в Компанию',
    card_site:'Оплата картой через сайт Инсайт',
    cashin_client:'Оплата через cash-in терминал от Клиента',
    cashin_agent:'Оплата через cash-in терминал от Агента',
    card_b2b:'Оплата картой в В2В (одноразовая)',
    cash_to_agent:'Наличная оплата Агенту от Клиента',
    kkt_receipt:'Чек ККТ',
  };

  function badge(map, key){
    const s = map[key] || {label:key, cls:'badge-gray'};
    return `<span class="badge ${s.cls}"><span class="dot"></span>${s.label}</span>`;
  }

  /* ---------------- ПДЗ formula ---------------- */
  function pdzSummary(agentIds){
    const contractsPdz = DB.contracts.filter(c=>agentIds.includes(c.agentId) && c.status==='overdue')
      .reduce((s,c)=>s+c.premium,0);
    const reportsPdz = DB.pdzReports.filter(r=>agentIds.includes(r.agentId))
      .reduce((s,r)=>s+r.amount,0);
    const kz = DB.payments.filter(p=>agentIds.includes(p.agentId) && p.status==='unassigned')
      .reduce((s,p)=>s+p.amount,0);
    return { contractsPdz, reportsPdz, kz, total: contractsPdz + reportsPdz - kz };
  }

  /* ---------------- Toast ---------------- */
  function toast(msg, type){
    let host = document.getElementById('toast-host');
    if(!host){ host = document.createElement('div'); host.id='toast-host'; document.body.appendChild(host); }
    const t = document.createElement('div');
    t.className = 'toast' + (type ? ' '+type : '');
    t.textContent = msg;
    host.appendChild(t);
    setTimeout(()=>{ t.style.opacity='0'; t.style.transform='translateY(-6px)'; t.style.transition='.25s'; setTimeout(()=>t.remove(),250); }, 3200);
  }

  /* ---------------- Modal helpers ---------------- */
  function openModal(id){ document.getElementById(id).classList.add('show'); }
  function closeModal(id){ document.getElementById(id).classList.remove('show'); }

  /* ---------------- Signature flows (ПЭП / ЭЦП Sign.Me) ---------------- */
  function pepModal(docLabel, onDone){
    const host = document.createElement('div');
    host.className = 'overlay show';
    host.innerHTML = `
      <div class="modal">
        <div class="modal-head"><h2>Подписание простой электронной подписью</h2><button class="modal-close">&times;</button></div>
        <p class="muted small">Документ: <b>${docLabel}</b></p>
        <p class="small">Код подтверждения отправлен на номер, привязанный к учётной записи В2В: <b>${(currentUser()||{}).phone||''}</b></p>
        <div class="field"><label class="req">Код из СМС</label><input type="text" maxlength="4" placeholder="••••" id="pep-code"></div>
        <div class="modal-foot">
          <button class="btn btn-ghost js-cancel">Отмена</button>
          <button class="btn btn-primary js-ok">ОК</button>
        </div>
      </div>`;
    document.body.appendChild(host);
    host.querySelector('.modal-close').onclick = host.querySelector('.js-cancel').onclick = ()=>host.remove();
    host.querySelector('.js-ok').onclick = ()=>{
      const code = host.querySelector('#pep-code').value.trim();
      if(code.length < 4){ toast('Введите код подтверждения из СМС','err'); return; }
      host.remove();
      toast('Документ подписан ПЭП', 'ok');
      onDone && onDone();
    };
  }

  function esignModal(docLabel, onDone){
    const host = document.createElement('div');
    host.className = 'overlay show';
    const phone = (currentUser()||{}).phone || '';
    host.innerHTML = `
      <div class="modal">
        <div class="modal-head"><h2>Подписание через Sign.Me</h2><button class="modal-close">&times;</button></div>
        <p class="small muted">Удостоверяющий центр Sign.Me — облачная ЭЦП. Не закрывайте окно до завершения подписания.</p>
        <div class="picker-box filled" style="margin-bottom:14px;">
          <div class="info">${icon('filecheck')}</div>
          <div class="info" style="flex:1"><b>${docLabel}</b><span>PDF, готов к подписанию</span></div>
        </div>
        <div class="field"><label>Логин</label><input type="text" value="${phone}" id="es-login"></div>
        <div class="field"><label class="req">Пароль ЭЦП</label><input type="password" placeholder="Введите пароль сертификата" id="es-pass"></div>
        <div id="es-step2" style="display:none">
          <div class="divider"></div>
          <p class="small">Удостоверяющий центр подтвердил владельца сертификата. Нажмите «Подписать», чтобы завершить.</p>
        </div>
        <div class="modal-foot">
          <button class="btn btn-ghost js-cancel">Отмена</button>
          <button class="btn btn-primary js-continue">Продолжить</button>
        </div>
      </div>`;
    document.body.appendChild(host);
    host.querySelector('.modal-close').onclick = host.querySelector('.js-cancel').onclick = ()=>host.remove();
    host.querySelector('.js-continue').onclick = (e)=>{
      const btn = e.currentTarget;
      if(btn.textContent.trim() === 'Продолжить'){
        const pass = host.querySelector('#es-pass').value;
        if(!pass){ toast('Введите пароль ЭЦП', 'err'); return; }
        host.querySelector('#es-step2').style.display = 'block';
        host.querySelector('#es-login').disabled = true;
        host.querySelector('#es-pass').disabled = true;
        btn.textContent = 'Подписать';
        toast('Sign.Me проверяет сертификат…');
      } else {
        host.remove();
        toast('Документ успешно подписан ЭЦП через Sign.Me', 'ok');
        onDone && onDone();
      }
    };
  }

  /* ---------------- Layout (sidebar + topbar) ---------------- */
  const NAV = [
    { key:'dashboard', label:'Главная', href:'dashboard.html', icon:'home' },
    { key:'contracts', label:'Договоры', href:'contracts/list.html', icon:'contract' },
    { key:'agent-agreement', label:'Агентский договор', href:'agent-agreement/index.html', icon:'sign', badgeFn: ()=> DB.additionalAgreements.filter(d=>d.agentId===((currentUser()||{}).id) && d.status==='to_sign').length },
    { key:'reports', label:'Отчёты агента', href:'reports/list.html', icon:'doc', badgeFn: ()=> visible(DB.agentReports).filter(r=>r.status==='to_sign_esign').length },
    { key:'acts', label:'Акты выполненных работ', href:'acts/list.html', icon:'filecheck', badgeFn: ()=> visible(DB.acts).filter(a=>a.status==='to_sign_pep').length },
    { key:'receivables', label:'Дебиторская задолженность', href:'receivables/index.html', icon:'alert', badgeFn: ()=> { const p = pdzSummary(myAgentIds()); return (p.total>0 ? 1 : 0); }, badgeMode:'dot' },
    { key:'payments', label:'Сдача денег в СК', href:'payments/index.html', icon:'wallet' },
  ];

  function layout(activeKey, contentHtml, opts){
    opts = opts || {};
    const u = currentUser();
    if(!u){ location.href = ROOT + 'index.html'; return; }
    const roleLabel = u.role === 'agent' ? (u.agentType==='UL'?'Агент ЮЛ':(u.agentType==='IP'?'Агент ИП':'Агент ФЛ')) : 'Куратор (СК)';

    const navHtml = NAV.map(n=>{
      const count = n.badgeFn ? n.badgeFn() : 0;
      let badgeHtml = '';
      if(count>0){ badgeHtml = n.badgeMode==='dot' ? `<span class="indicator" style="margin-left:auto"></span>` : `<span class="side-badge">${count}</span>`; }
      return `<a class="side-link ${n.key===activeKey?'active':''}" href="${ROOT}${n.href}">${icon(n.icon,'ic')}<span>${n.label}</span>${badgeHtml}</a>`;
    }).join('');

    const shell = `
      <div class="app-shell">
        <aside class="sidebar" id="sidebar">
          <div class="brand"><img src="${ROOT}assets/img/logo.png" alt="СК Инсайт"><strong>B2B Агенты</strong></div>
          <nav>${navHtml}</nav>
          <div class="support">Служба поддержки В2В<br><a href="mailto:sos@insightins.ru">sos@insightins.ru</a></div>
        </aside>
        <div class="main-col">
          <div class="topbar">
            <button class="menu-toggle" id="menuToggle">${icon('menu')}</button>
            <h1>${opts.title || ''}</h1>
            <div class="role-switcher">
              ${DB.users.filter(x=>x.role==='agent').slice(0,1).map(a=>`<button data-uid="${a.id}" class="${u.id===a.id?'active':''}">Агент</button>`).join('')}
              ${DB.users.filter(x=>x.role==='curator').slice(0,1).map(c=>`<button data-uid="${c.id}" class="${u.id===c.id?'active':''}">Куратор СК</button>`).join('')}
            </div>
            <div class="user-chip">
              <div class="avatar">${u.initials}</div>
              <div class="who"><b>${u.name}</b><span>${roleLabel}${u.role==='agent'?(' · ИКП '+u.ikp):''}</span></div>
            </div>
            <a class="logout-link" href="#" id="logoutLink">Выйти</a>
          </div>
          <div class="content">${contentHtml}</div>
        </div>
      </div>
      <div id="toast-host"></div>`;
    document.getElementById('app').innerHTML = shell;

    document.getElementById('logoutLink').onclick = (e)=>{ e.preventDefault(); clearSession(); location.href = ROOT + 'index.html'; };
    document.getElementById('menuToggle').onclick = ()=> document.getElementById('sidebar').classList.toggle('open');
    document.querySelectorAll('.role-switcher button').forEach(b=>{
      b.onclick = ()=> switchRole(b.dataset.uid);
    });
  }

  /* ---------------- expose ---------------- */
  window.IC = {
    ROOT, icon, DB, uid, saveDB, resetDB,
    getSession, setSession, clearSession, currentUser, requireAuth, switchRole,
    myAgentIds, visible, agentById, clientById, vehicleById,
    money, dateRu, todayISO, daysBetween,
    CONTRACT_STATUS, REPORT_STATUS, ACT_STATUS, DS_STATUS, PRODUCT_LABEL, PAYTYPE_LABEL, badge,
    pdzSummary, toast, openModal, closeModal, pepModal, esignModal, layout,
  };
})();
