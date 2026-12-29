const callBtn = document.getElementById('callBtn')
const status = document.getElementById('status')
const phoneInput = document.getElementById('phone')
const buttonLabel = document.getElementById('buttonLabel')
const statusIndicator = document.getElementById('statusIndicator')
const healthLabel = document.getElementById('healthLabel')

function setStatus(message, kind = 'idle') {
  status.textContent = message
  statusIndicator.className = `status-indicator ${kind}`
}

async function checkHealth() {
  try {
    const response = await fetch('/health')
    const data = await response.json()
    if (!response.ok) throw new Error('Service unavailable')
    healthLabel.textContent = data.twilio_configured ? 'Service ready' : 'Configuration needed'
  } catch {
    healthLabel.textContent = 'Service offline'
  }
}

callBtn.addEventListener('click', async () => {
  const phone = phoneInput.value.trim()
  if (!phone) {
    setStatus('Enter a destination phone number', 'error')
    phoneInput.focus()
    return
  }

  callBtn.disabled = true
  buttonLabel.textContent = 'Connecting'
  setStatus('Initiating secure call...', 'loading')

  try {
    const response = await fetch('/trigger_call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: phone.startsWith('+') ? phone : `+${phone.replace(/[^0-9]/g, '')}` })
    })
    const data = await response.json()
    if (response.ok) {
      setStatus(data.status === 'simulated' ? 'Webhook simulation completed' : 'Call started successfully', 'success')
      buttonLabel.textContent = 'Call started'
    } else {
      setStatus(data.error || 'Unable to start call', 'error')
      buttonLabel.textContent = 'Try again'
    }
  } catch (error) {
    setStatus(error.message || 'Network error', 'error')
    buttonLabel.textContent = 'Try again'
  } finally {
    callBtn.disabled = false
    setTimeout(() => {
      if (buttonLabel.textContent !== 'Call started') buttonLabel.textContent = 'Start call'
    }, 3000)
  }
})

phoneInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') callBtn.click()
})

checkHealth()
