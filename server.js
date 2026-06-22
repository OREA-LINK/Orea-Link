const PAYSTACK_PUBLIC_KEY = 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';

let chosenMethod = 'card';
let formData = {};

const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    const name = document.querySelector('input[type="text"]').value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const budget = document.getElementById('budgetSelect').value;
    const message = document.querySelector('textarea').value.trim();

    if (!name || !email || !service || !budget || !message) {
      alert('Please fill in all fields before submitting.');
      return;
    }

    formData = { name, email, service, budget, message };

    document.getElementById('payName').textContent = name;
    document.getElementById('payService').textContent = service;
    document.getElementById('payBudget').textContent = budget;

    document.getElementById('bankRef').textContent = 'OL-' + Date.now().toString().slice(-6);

    openModal();
  });
}

function openModal() {
  goToStep1();
  document.getElementById('paymentOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('paymentOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('paymentOverlay').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});
document.getElementById('payClose').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function selectMethod(method) {
  chosenMethod = method;
  document.querySelectorAll('.pay-method-card').forEach(c => c.classList.remove('selected'));
  const map = { card: 'methodCard', paypal: 'methodPaypal', bank: 'methodBank' };
  document.getElementById(map[method]).classList.add('selected');
}
selectMethod('card');

function setStep(n) {
  ['step1dot', 'step2dot', 'step3dot'].forEach((id, i) => {
    document.getElementById(id).classList.toggle('active', i < n);
    document.getElementById(id).classList.toggle('done', i < n - 1);
  });
  ['panelChoose', 'panelDetails', 'panelConfirm', 'panelSuccess'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
}

function goToStep1() {
  setStep(1);
  document.getElementById('panelChoose').classList.remove('hidden');
}

function goToStep2() {
  setStep(2);
  document.getElementById('panelDetails').classList.remove('hidden');
  ['detailsCard', 'detailsPaypal', 'detailsBank'].forEach(id =>
    document.getElementById(id).classList.add('hidden'));
  const detailMap = { card: 'detailsCard', paypal: 'detailsPaypal', bank: 'detailsBank' };
  document.getElementById(detailMap[chosenMethod]).classList.remove('hidden');
}

function goToStep3() {
  document.getElementById('confName').textContent = formData.name;
  document.getElementById('confEmail').textContent = formData.email;
  document.getElementById('confService').textContent = formData.service;
  document.getElementById('confBudget').textContent = formData.budget;
  const methodNames = { card: 'Credit / Debit Card via Paystack', paypal: 'PayPal', bank: 'Bank Transfer' };
  document.getElementById('confMethod').textContent = methodNames[chosenMethod];
  setStep(3);
  document.getElementById('panelConfirm').classList.remove('hidden');
}

function confirmPayment() {
  const btn = document.getElementById('btnConfirm');
  const label = document.getElementById('confirmLabel');

  if (chosenMethod === 'bank') {
    label.textContent = 'Sending...';
    btn.disabled = true;
    sendBookingEmail({ ...formData, paymentMethod: 'Bank Transfer', paymentRef: document.getElementById('bankRef').textContent })
      .then(() => showSuccess())
      .catch(() => showSuccess())
      .finally(() => { btn.disabled = false; label.textContent = 'Confirm & Send Booking'; });
    return;
  }

  label.textContent = 'Processing...';
  btn.disabled = true;
  setTimeout(() => {
    showSuccess();
    btn.disabled = false;
    label.textContent = 'Confirm & Send Booking';
  }, 1500);
}

async function sendBookingEmail(data) {
  return fetch('/api/book', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).catch(() => { });
}

function showSuccess() {
  document.getElementById('successName').textContent = formData.name.split(' ')[0];
  setStep(4);
  document.getElementById('panelSuccess').classList.remove('hidden');
  document.querySelector('input[type="text"]').value = '';
  document.querySelector('input[type="email"]').value = '';
  document.getElementById('serviceSelect').value = '';
  document.getElementById('budgetSelect').value = '';
  document.querySelector('textarea').value = '';
}

function fmtCard(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 16);
  el.value = v.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function fmtExp(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 3) v = v.slice(0, 2) + ' / ' + v.slice(2);
  el.value = v;
}

const floatBook = document.getElementById('floatBook');
if (floatBook) {
  window.addEventListener('scroll', () => {
    floatBook.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
}

const nav = document.querySelector('.site-nav');
window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('nav-scrolled', window.scrollY > 60);
}, { passive: true });

const sections = Array.from(document.querySelectorAll('section[id]'));
const navLinks = document.querySelectorAll('.nav-links a');
function updateActiveNav() {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) current = s.id;
  });
  navLinks.forEach(a => {
    const isActive = a.getAttribute('href') === '#' + current;
    a.classList.toggle('nav-active', isActive);
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });