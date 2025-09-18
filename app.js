// --- i18n
const I18N = {
  es: {
    'settings.title': 'Ajustes de credenciales',
    'settings.subtitle': 'Demo: se guardan en localStorage. En producción van en el servidor.',
    'settings.google': 'Google Maps API Key (Places/Directions)',
    'settings.mapbox': 'Mapbox Access Token',
    'settings.stripe': 'Stripe Publishable Key',
    'settings.backend': 'Backend Base URL',
    'settings.impact': 'Impact Partner ID (opcional, afiliados)',
    'settings.save': 'Guardar',
    'settings.saved': 'Credenciales guardadas ✔',
    'settings.warning': 'Nunca pongas secret keys en el cliente.',

    'payments.title': 'Pagos – Stripe',
    'payments.subtitle': 'Checkout real con tu backend o prueba en modo test.',
    'payments.total': 'Total',
    'payments.payTest': 'Pagar ahora (test)',
    'payments.checkout': 'Checkout real',
    'payments.paid': 'Pagado',
    'payments.pending': 'Pendiente',
    'payments.breakdown': 'Conductor: ${driver} · Comisión (18%): ${fee}',

    'errors.configBackend': 'Configura BACKEND_BASE_URL en Ajustes',
    'errors.invalidBackendResponse': 'Respuesta inválida del backend',
    'errors.checkoutStart': 'No se pudo iniciar Checkout',
  },
  en: {
    'settings.title': 'Credential settings',
    'settings.subtitle': 'Demo: stored in localStorage. In production they live on the server.',
    'settings.google': 'Google Maps API Key (Places/Directions)',
    'settings.mapbox': 'Mapbox Access Token',
    'settings.stripe': 'Stripe Publishable Key',
    'settings.backend': 'Backend Base URL',
    'settings.impact': 'Impact Partner ID (optional, affiliates)',
    'settings.save': 'Save',
    'settings.saved': 'Credentials saved ✔',
    'settings.warning': 'Never put secret keys in the client.',

    'payments.title': 'Payments – Stripe',
    'payments.subtitle': 'Real Checkout via your backend or try in test mode.',
    'payments.total': 'Total',
    'payments.payTest': 'Pay now (test)',
    'payments.checkout': 'Real Checkout',
    'payments.paid': 'Paid',
    'payments.pending': 'Pending',
    'payments.breakdown': 'Driver: ${driver} · Fee (18%): ${fee}',

    'errors.configBackend': 'Set BACKEND_BASE_URL in Settings',
    'errors.invalidBackendResponse': 'Invalid backend response',
    'errors.checkoutStart': 'Could not start Checkout',
  }
};
const Lang = {
  get(){ try{return localStorage.getItem('LANG')||'es'}catch{return 'es'} },
  set(v){ try{localStorage.setItem('LANG',v); render();}catch{} }
}
function t(key, vars={}){
  const dict = I18N[Lang.get()]||I18N.es;
  let s = dict[key] || key;
  return s.replace(/\$\{(\w+)\}/g, (_,k)=> vars[k] ?? '');
}

// --- hydrate UI
const el = (id)=>document.getElementById(id);
function loadInputs(){
  ['GOOGLE_API_KEY','MAPBOX_TOKEN','STRIPE_PUBLISHABLE_KEY','BACKEND_BASE_URL','IMPACT_PARTNER_ID'].forEach(k=>{
    const v = localStorage.getItem(k)||''; const inp = el(k); if(inp) inp.value = v;
  });
}
function saveInputs(){
  ['GOOGLE_API_KEY','MAPBOX_TOKEN','STRIPE_PUBLISHABLE_KEY','BACKEND_BASE_URL','IMPACT_PARTNER_ID'].forEach(k=>{
    const inp = el(k); if(inp) localStorage.setItem(k, (inp.value||'').trim());
  });
  alert(t('settings.saved'));
}

async function startCheckout(){
  const base = (localStorage.getItem('BACKEND_BASE_URL')||'').replace(/\/$/, '');
  if(!base){ alert(t('errors.configBackend')); return; }
  const amount = Number(el('amount').value||0);
  try{
    const res = await fetch(base+'/create-checkout-session', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ amount, breakdown:{driverPay: amount*0.82, appFee: amount*0.18}, client_origin: location.origin })
    });
    const data = await res.json();
    if(data?.url){ location.href = data.url; } else { alert(t('errors.invalidBackendResponse')); }
  }catch(err){ alert(t('errors.checkoutStart')); }
}

function testPay(){
  el('paidBadge').textContent = t('payments.paid');
  el('paidBadge').classList.remove('warn','danger');
  el('paidBadge').classList.add('ok');
}

// breakdown calc
function updateBreakdown(){
  const amount = Number(el('amount').value||0);
  const driver = (amount*0.82).toFixed(2);
  const fee = (amount*0.18).toFixed(2);
  el('breakdown').textContent = t('payments.breakdown', {driver, fee});
}

// i18n render
function render(){
  el('lang').value = Lang.get();
  el('t_settings_title').textContent = t('settings.title');
  el('t_settings_subtitle').textContent = t('settings.subtitle');
  el('t_settings_google').textContent = t('settings.google');
  el('t_settings_mapbox').textContent = t('settings.mapbox');
  el('t_settings_stripe').textContent = t('settings.stripe');
  el('t_settings_backend').textContent = t('settings.backend');
  el('t_settings_impact').textContent = t('settings.impact');
  el('saveBtn').textContent = t('settings.save');
  el('t_settings_warning').textContent = t('settings.warning');

  el('t_payments_title').textContent = t('payments.title');
  el('t_payments_sub').textContent = t('payments.subtitle');
  el('paidBadge').textContent = t('payments.pending');
  el('testPayBtn').textContent = t('payments.payTest');
  el('checkoutBtn').textContent = t('payments.checkout');
  updateBreakdown();
}

function init(){
  // inputs & lang
  loadInputs();
  render();
  el('lang').addEventListener('change', (e)=> Lang.set(e.target.value));
  el('saveBtn').addEventListener('click', saveInputs);
  el('testPayBtn').addEventListener('click', testPay);
  el('checkoutBtn').addEventListener('click', startCheckout);
  el('amount').addEventListener('input', updateBreakdown);
  el('curUrl').textContent = location.href;

  // PWA
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js').then(()=>{
      document.getElementById('pwaState').textContent = 'activo';
    }).catch(()=>{
      document.getElementById('pwaState').textContent = 'sin control';
    });
  } else {
    document.getElementById('pwaState').textContent = 'no compatible';
  }
}
document.addEventListener('DOMContentLoaded', init);
