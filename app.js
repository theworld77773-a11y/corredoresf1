class Runner {
  constructor(name, email, birthdate, gender, category, documentType, documentNumber, club, emergencyContactName, emergencyContactPhone, shirtSize, paymentMethod, paymentDate, signature) {
    this.name = name;
    this.email = email;
    this.birthdate = birthdate;
    this.gender = gender;
    this.category = category;
    this.documentType = documentType;
    this.documentNumber = documentNumber;
    this.club = club;
    this.emergencyContactName = emergencyContactName;
    this.emergencyContactPhone = emergencyContactPhone;
    this.shirtSize = shirtSize;
    this.paymentMethod = paymentMethod;
    this.paymentDate = paymentDate;
    this.signature = signature;
    this.id = Date.now(); // Unique ID
  }
}

// DOM Elements
const registrationForm = document.getElementById('registration-form');
const runnerList = document.getElementById('runner-list');
const birthdateInput = document.querySelector('input[name="birthdate"]');
const signatureSection = document.getElementById('signature-section');
const signatureCanvas = document.getElementById('signature-canvas');
const clearSignatureBtn = document.getElementById('clear-signature');

// Load runners from localStorage on start
let runners = JSON.parse(localStorage.getItem('runners')) || [];

// Function to save runners to localStorage
function saveRunners() {
  localStorage.setItem('runners', JSON.stringify(runners));
}

// Function to display runners
function displayRunners() {
  runnerList.innerHTML = '';
  
  runners.forEach((runner, index) => {
    const runnerElement = document.createElement('div');
    runnerElement.className = 'col';
    runnerElement.innerHTML = `
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">Corredor #${index + 1}</h5>
          <p class="card-text">
            <strong>${runner.name}</strong><br>
            Club: ${runner.club}
          </p>
        </div>
        <div class="card-footer">
          <button class="btn btn-sm btn-danger btn-delete" data-id="${runner.id}">Eliminar</button>
        </div>
      </div>
    `;
    
    runnerList.appendChild(runnerElement);
  });
  
  // Add event listeners to delete buttons
  document.querySelectorAll('.btn-delete').forEach(button => {
    button.addEventListener('click', (e) => {
      const id = Number(e.target.dataset.id);
      runners = runners.filter(runner => runner.id !== id);
      saveRunners();
      displayRunners();
    });
  });
}

// Check age and toggle signature section
birthdateInput.addEventListener('change', () => {
  const birthdate = new Date(birthdateInput.value);
  const today = new Date();
  let age = today.getFullYear() - birthdate.getFullYear();
  const monthDiff = today.getMonth() - birthdate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdate.getDate())) {
    age--;
  }
  
  if (age < 18) {
    signatureSection.style.display = 'block';
  } else {
    signatureSection.style.display = 'none';
  }
});

// Setup canvas for drawing
const ctx = signatureCanvas.getContext('2d');
let isDrawing = false;

signatureCanvas.addEventListener('mousedown', startDrawing);
signatureCanvas.addEventListener('mousemove', draw);
signatureCanvas.addEventListener('mouseup', stopDrawing);
signatureCanvas.addEventListener('mouseout', stopDrawing);

function startDrawing(e) {
  isDrawing = true;
  const rect = signatureCanvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  ctx.beginPath();
  ctx.moveTo(x, y);
}

function draw(e) {
  if (!isDrawing) return;
  
  const rect = signatureCanvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#000';
  
  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y);
}

function stopDrawing() {
  isDrawing = false;
  ctx.beginPath();
}

// Clear signature
clearSignatureBtn.addEventListener('click', () => {
  ctx.clearRect(0, 0, signatureCanvas.width, signatureCanvas.height);
});

// Handle form submission
registrationForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(registrationForm);
  const name = formData.get('name');
  const email = formData.get('email');
  const birthdate = formData.get('birthdate');
  const gender = formData.get('gender');
  const category = formData.get('category');
  const documentType = formData.get('document_type');
  const documentNumber = formData.get('document_number');
  const club = formData.get('club');
  const emergencyContactName = formData.get('emergency_contact_name');
  const emergencyContactPhone = formData.get('emergency_contact_phone');
  const shirtSize = formData.get('shirt_size');
  const paymentMethod = formData.get('payment_method');
  const paymentDate = formData.get('payment_date');
  
  const signature = signatureCanvas.toDataURL();
  
  const newRunner = new Runner(
    name, 
    email, 
    birthdate, 
    gender, 
    category,
    documentType,
    documentNumber,
    club,
    emergencyContactName,
    emergencyContactPhone,
    shirtSize,
    paymentMethod,
    paymentDate,
    signature
  );
  
  runners.push(newRunner);
  saveRunners();
  displayRunners();
  
  // Reset form
  registrationForm.reset();
  ctx.clearRect(0, 0, signatureCanvas.width, signatureCanvas.height);
});

// Initial display
displayRunners();
