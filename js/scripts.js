document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
    });
  });
});


function submitContactForm(e){
  e.preventDefault();
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const message = document.getElementById('c-message').value.trim();
  if(!name || !email || !message){
    showAlert('Please fill in name, email and message.', 'danger');
    return;
  }
  
  showAlert('Thanks, ' + name + '! Your message has been recorded.', 'success');
  document.getElementById('contact-form').reset();

  const submissions = JSON.parse(localStorage.getItem('contacts') || '[]');
  submissions.push({name,email,message,ts:new Date().toISOString()});
  localStorage.setItem('contacts', JSON.stringify(submissions));
}

function showAlert(msg,type='info'){
  const container = document.getElementById('alert-container');
  container.innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">
    ${msg}
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
  </div>`;
 
  setTimeout(()=>{ const b = container.querySelector('.alert'); if(b) b.classList.remove('show'); }, 6000);
}
