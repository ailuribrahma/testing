/**
 * SwiftShip - Package Delivery Tracking
 * Mock tracking data for demonstration
 */

const MOCK_TRACKING_DATA = {
  '1Z999AA10123456784': {
    id: '1Z999AA10123456784',
    carrier: 'UPS',
    status: 'in-transit',
    statusLabel: 'In Transit',
    estimatedDelivery: '2024-03-10',
    timeline: [
      { date: '2024-03-08 14:32', title: 'Out for Delivery', location: 'Local distribution center', completed: false },
      { date: '2024-03-08 06:15', title: 'Arrived at Facility', location: 'Chicago, IL', completed: true },
      { date: '2024-03-07 22:45', title: 'In Transit', location: 'Indianapolis, IN → Chicago, IL', completed: true },
      { date: '2024-03-06 18:20', title: 'Departed Facility', location: 'Louisville, KY', completed: true },
      { date: '2024-03-05 09:00', title: 'Package Received', location: 'Los Angeles, CA', completed: true },
    ],
  },
  '9405511899223197845123': {
    id: '9405511899223197845123',
    carrier: 'USPS',
    status: 'delivered',
    statusLabel: 'Delivered',
    estimatedDelivery: '2024-03-07',
    deliveredAt: '2024-03-07 11:24',
    timeline: [
      { date: '2024-03-07 11:24', title: 'Delivered', location: 'Front porch, San Francisco, CA', completed: true },
      { date: '2024-03-07 08:15', title: 'Out for Delivery', location: 'San Francisco, CA', completed: true },
      { date: '2024-03-06 16:30', title: 'Arrived at Post Office', location: 'San Francisco, CA', completed: true },
      { date: '2024-03-05 12:00', title: 'In Transit', location: 'Oakland, CA', completed: true },
      { date: '2024-03-04 09:00', title: 'Accepted at USPS', location: 'Seattle, WA', completed: true },
    ],
  },
  'SWIFT-2024-001': {
    id: 'SWIFT-2024-001',
    carrier: 'SwiftShip',
    status: 'processing',
    statusLabel: 'Processing',
    estimatedDelivery: '2024-03-12',
    timeline: [
      { date: '2024-03-08 10:00', title: 'Order Processed', location: 'Warehouse', completed: true },
      { date: '2024-03-08 09:30', title: 'Label Created', location: 'Online', completed: true },
      { date: '2024-03-07 16:00', title: 'Order Received', location: 'Online', completed: true },
    ],
  },
};

// Normalize input for lookup (trim, uppercase for alphanumeric)
function normalizeTrackingId(input) {
  return String(input).trim().toUpperCase();
}

function getStatusBadgeClass(status) {
  const map = {
    delivered: 'delivered',
    'in-transit': 'in-transit',
    processing: 'processing',
    pending: 'pending',
  };
  return map[status] || 'pending';
}

function renderTimeline(timeline) {
  return timeline
    .map(
      (item) => `
    <div class="timeline-item ${item.completed ? 'completed' : ''}">
      <div class="date">${item.date}</div>
      <div class="title">${item.title}</div>
      <div class="location">${item.location}</div>
    </div>
  `
    )
    .join('');
}

function renderTrackingResult(data) {
  const statusClass = getStatusBadgeClass(data.status);
  const timelineHtml = renderTimeline(data.timeline);

  return `
    <div class="tracking-result">
      <div class="result-header">
        <span class="tracking-id">Tracking #${data.id}</span>
        <span class="status-badge ${statusClass}">${data.statusLabel}</span>
      </div>
      <div class="timeline">
        ${timelineHtml}
      </div>
    </div>
  `;
}

function renderError(message) {
  return `
    <div class="tracking-result error">
      <p>${message}</p>
      <p style="margin-top: 0.5rem; font-size: 0.9rem;">Please check your tracking number and try again.</p>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderApiResult(data) {
  const prettyJson = JSON.stringify(data, null, 2);
  return `
    <div class="tracking-result">
      <div class="result-header">
        <span class="tracking-id">API response from jsonplaceholder.typicode.com</span>
      </div>
      <pre class="api-json">${escapeHtml(prettyJson)}</pre>
    </div>
  `;
}

function showResults(html) {
  const container = document.getElementById('results-container');
  container.innerHTML = html;
  container.classList.remove('hidden');
  container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideResults() {
  const container = document.getElementById('results-container');
  container.classList.add('hidden');
  container.innerHTML = '';
}

function handleTrack(e) {
  e.preventDefault();
  const input = document.getElementById('tracking-input');
  const value = input.value.trim();

  if (!value) {
    // Default to ID 1 if no input is provided
    input.value = '1';
  }

  const id = value || '1';
  const url = `https://jsonplaceholder.typicode.com/todos/${encodeURIComponent(id)}`;

  showResults('<div class="tracking-result"><p>Loading...</p></div>');

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      showResults(renderApiResult(data));
    })
    .catch(() => {
      showResults(renderError('Unable to fetch tracking information right now.'));
    });
}

function init() {
  const form = document.getElementById('tracking-form');
  form.addEventListener('submit', handleTrack);
}

init();
