const form = document.getElementById('fraudForm');
const result = document.getElementById('result');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const amount = Number(document.getElementById('amount').value);
  const category = document.getElementById('category').value;
  const city = document.getElementById('city').value.trim();
  const type = document.getElementById('type').value;

  if (!amount || amount < 0 || !category || !city) {
    result.textContent = 'Please enter valid transaction details.';
    return;
  }

  // Demo-only response. Replace this section when the Flask ML backend is connected.
  result.innerHTML = `<strong>Details captured (demo)</strong><br>
    Amount: ₹${amount.toLocaleString('en-IN')} · Category: ${category}<br>
    City: ${city} · Type: ${type}<br>
    <span style="color:#f4d59a">No real fraud prediction has been made yet. The ML model will be connected in the backend stage.</span>`;
});
