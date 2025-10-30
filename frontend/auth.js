const API = 'http://localhost:5000/api';

async function request(path, method='POST', data){
  const res = await fetch(API + path, {
    method,
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  });
  return res.json();
}

document.getElementById('registerForm')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const res = await request('/auth/register', 'POST', { username, email, password });
  if(res.token) {
    localStorage.setItem('token', res.token);
    location.href = 'index.html';
  } else alert(res.message || 'Error');
});

document.getElementById('loginForm')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const emailOrUsername = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const res = await request('/auth/login', 'POST', { emailOrUsername, password });
  if(res.token) {
    localStorage.setItem('token', res.token);
    location.href = 'index.html';
  } else alert(res.message || 'Error');
});
