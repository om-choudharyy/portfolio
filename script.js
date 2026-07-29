// ===== CONTACT FORM: SAVE TO "DATABASE" (localStorage) =====

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault(); 

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email) {
    alert('Please fill in your name and email.');
    return;
  }

  const newResponse = {
    id: Date.now(),         
    name: name,
    email: email,
    message: message,
    timestamp: new Date().toLocaleString()
  };

  saveResponse(newResponse);

  alert('Message sent successfully!');
  contactForm.reset();
});

// Save one response into localStorage
function saveResponse(responseObj) {
  const allResponses = getAllResponses();
  allResponses.push(responseObj);
  localStorage.setItem('contactResponses', JSON.stringify(allResponses));
}


function getAllResponses() {
  const stored = localStorage.getItem('contactResponses');
  return stored ? JSON.parse(stored) : [];
}
const SCRIPT_URL ="https://script.google.com/macros/s/AKfycbyJSUHrritThbseabfUDO6q01T9FxsRHAhxm6Izkudul_mMgzLP-D3F40xuFXfl5dTF/exec";

// Send a new contact response to Google Sheets
async function saveResponseToSheet(responseObj) {
  const res = await fetch(SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify(responseObj)
  });
  return res.json();
}

// Fetch all responses from Google Sheets
async function getAllResponsesFromSheet() {
  const res = await fetch(SCRIPT_URL);
  return res.json();
}