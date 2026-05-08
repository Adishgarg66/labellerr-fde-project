// Store customer data globally so next screens can use it
let customerData = {};

function goToScreen2() {
  // Basic validation
  const company = document.getElementById('companyName').value.trim();
  const robot = document.getElementById('robotType').value;
  const email = document.getElementById('contactEmail').value.trim();
  const dataset = document.getElementById('datasetSize').value;

  if (!company || !robot || !email || !dataset) {
    alert('Please fill in all fields before continuing.');
    return;
  }

  // Collect checked sensors
  const sensors = [];
  document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked')
    .forEach(cb => sensors.push(cb.value));

  if (sensors.length === 0) {
    alert('Please select at least one sensor type.');
    return;
  }

  // Save customer data
  customerData = { company, robot, sensors, dataset, email };
  console.log('Customer data saved:', customerData);

  // Navigate to screen 2
  showScreen('screen2', 2);
}

function goToScreen1() {
  showScreen('screen1', 1);
}

function showScreen(screenId, stepNumber) {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  // Show target screen
  document.getElementById(screenId).classList.add('active');
  // Update progress bar
  const percent = (stepNumber / 4) * 100;
  document.getElementById('progressBar').style.width = percent + '%';
  // Update label
  const labels = {
    1: 'Step 1 of 4 — Customer Intake',
    2: 'Step 2 of 4 — Dataset Upload',
    3: 'Step 3 of 4 — Quality Report',
    4: 'Step 4 of 4 — Next Steps'
  };
  document.getElementById('stepLabel').textContent = labels[stepNumber];
}