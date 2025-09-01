
// Set min date to today for date picker
const dateInput = document.getElementById('date');
if (dateInput){
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth()+1).padStart(2,'0');
  const dd = String(today.getDate()).padStart(2,'0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

// Very simple estimate calculator (you can tweak numbers)
const form = document.getElementById('quick-quote');
const estEl = document.getElementById('est');
if (form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const beds = Number(data.get('bedrooms'))||0;
    const baths = Number(data.get('bathrooms'))||1;
    const service = data.get('service');
    let base = 79; // studio baseline
    base += beds * 30 + (baths-1) * 25;
    if (service.includes('Deep')) base *= 1.35;
    if (service.includes('Move')) base *= 1.45;
    if (service.includes('Airbnb')) base *= 1.2;
    estEl.textContent = `Estimated from $${Math.round(base)} (final price confirmed after booking).`;
  });
}
