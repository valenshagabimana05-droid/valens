document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('regForm');
  const username = document.getElementById('username');
  const userHint = document.getElementById('userHint');
  const pwd = document.getElementById('password');
  const confirm = document.getElementById('confirm');
  const strength = document.getElementById('strength');
  const toggle = document.getElementById('togglePwd');
  const avatar = document.getElementById('avatar');
  const avatarPreview = document.getElementById('avatarPreview');
  const terms = document.getElementById('terms');
  const submitBtn = document.getElementById('submitBtn');
  const result = document.getElementById('result');

  let usernameTimer = 0;

  function scorePassword(s){
    let score=0; if(!s) return 0;
    if(s.length>=8) score+=1; if(/[A-Z]/.test(s)) score+=1; if(/[0-9]/.test(s)) score+=1; if(/[^A-Za-z0-9]/.test(s)) score+=1;
    if(s.length>=12) score+=1; return score;
  }

  function updateStrength(){
    const sc = scorePassword(pwd.value);
    const pct = (sc/5)*100;
    strength.style.width = pct + '%';
    if(pct<40) strength.style.filter = 'hue-rotate(0deg)';
    else if(pct<70) strength.style.filter = 'hue-rotate(90deg)';
    else strength.style.filter = 'hue-rotate(140deg)';
  }

  pwd.addEventListener('input', ()=>{ updateStrength(); checkFormValidity(); });
  confirm.addEventListener('input', checkFormValidity);

  toggle.addEventListener('click', ()=>{
    const t = pwd.type === 'password' ? 'text' : 'password';
    pwd.type = confirm.type = t; toggle.textContent = t==='text' ? 'Hide' : 'Show';
  });

  avatar.addEventListener('change', ()=>{
    const f = avatar.files && avatar.files[0];
    if(!f){ avatarPreview.style.opacity=0; return; }
    const url = URL.createObjectURL(f);
    avatarPreview.src = url; avatarPreview.style.opacity=1;
  });

  username.addEventListener('input', ()=>{
    userHint.textContent = 'Checking...';
    clearTimeout(usernameTimer);
    usernameTimer = setTimeout(()=>{
      // Simulate async availability check
      const blocked = ['admin','root','user','test'];
      const u = username.value.trim().toLowerCase();
      if(!u){ userHint.textContent=''; return; }
      if(blocked.includes(u) || u.length<3){ userHint.textContent = 'Not available'; userHint.style.color='var(--danger)'; }
      else { userHint.textContent = 'Available'; userHint.style.color='var(--accent)'; }
      checkFormValidity();
    }, 600);
  });

  function checkFormValidity(){
    const okName = document.getElementById('fullname').value.trim().length>=2;
    const okEmail = document.getElementById('email').checkValidity();
    const okUser = username.value.trim().length>=3 && userHint.textContent!=='Not available';
    const okPwd = scorePassword(pwd.value) >= 2 && pwd.value === confirm.value;
    const okTerms = terms.checked;
    submitBtn.disabled = !(okName && okEmail && okUser && okPwd && okTerms);
    return submitBtn.disabled===false;
  }

  form.addEventListener('input', checkFormValidity);

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(!checkFormValidity()){
      result.textContent = 'Please complete the form correctly.'; result.style.color = 'var(--danger)'; return;
    }
    // Simulate submit
    submitBtn.disabled = true; submitBtn.textContent = 'Creating...';
    setTimeout(()=>{
      submitBtn.textContent = 'Register'; submitBtn.disabled = false;
      result.style.color = 'var(--accent)'; result.textContent = 'Account created — demo only.';
      form.reset(); strength.style.width='0'; avatarPreview.style.opacity=0; userHint.textContent='';
    }, 900);
  });

  // initial
  updateStrength(); checkFormValidity();
});
