const form = document.getElementById('fraudForm');
const result = document.getElementById('result');
const statusBadge = document.getElementById('backendStatus');

async function checkBackend() {
  try {
    const response = await fetch('/api/health');
    const data = await response.json();
    statusBadge.textContent = data.model_loaded ? 'API + ML model connected' : 'API connected · ML model pending';
    statusBadge.className = data.model_loaded ? 'backend-status connected' : 'backend-status pending';
  } catch (error) {
    statusBadge.textContent = 'Backend offline';
    statusBadge.className = 'backend-status offline';
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = {
    amount: Number(document.getElementById('amount').value),
    category: document.getElementById('category').value,
    city: document.getElementById('city').value.trim(),
    type: document.getElementById('type').value
  };

  if (!payload.amount || payload.amount <= 0 || !payload.category || !payload.city) {
    result.textContent = 'Please enter a valid amount, category and city.';
    return;
  }

  result.textContent = 'Sending transaction securely to the backend...';
  try {
    const response = await fetch('/api/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) {
      result.innerHTML = `<strong>Backend response</strong><br>${data.error || 'Request failed.'}` +
        (data.next_step ? `<br><small>${data.next_step}</small>` : '');
      return;
    }
    const probability = data.fraud_probability == null ? 'Not available' : `${(data.fraud_probability * 100).toFixed(2)}%`;
    result.innerHTML = `<strong>${data.label}</strong><br>Fraud probability: ${probability}<br><small>${data.message}</small>`;
  } catch (error) {
    result.textContent = 'Cannot reach backend. Start the Flask server and refresh this page.';
  }
});

checkBackend();
