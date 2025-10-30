const API = 'http://localhost:5000/api';
const params = new URLSearchParams(location.search);
const user = params.get('u');

async function api(path, method='GET', body=null, isForm=false){
  const headers = {};
  const t = localStorage.getItem('token');
  if(t) headers['Authorization'] = 'Bearer ' + t;
  let opts = { method, headers };
  if(body){
    if(isForm) opts.body = body;
    else { headers['Content-Type']='application/json'; opts.body = JSON.stringify(body); }
  }
  const res = await fetch(API + path, opts);
  return res.json();
}

async function loadProfile(){
  const res = await api('/users/' + user);
  const sec = document.getElementById('profileSection');
  if(res.user){
    sec.innerHTML = `
      <div class="profile-header">
        <img src="${res.user.avatar || 'https://picsum.photos/200/200?random=4'}" />
        <div>
          <h2>${res.user.username}</h2>
          <p class="small">${res.user.bio || ''}</p>
          <p class="small">Followers: ${res.user.followers} • Following: ${res.user.following}</p>
        </div>
      </div>
      <div id="postsArea"></div>
    `;
    // load posts
    const posts = await api('/posts/user/' + user);
    const area = document.getElementById('postsArea');
    (posts.posts || []).forEach(p=>{
      const d = document.createElement('div');
      d.className = 'card post';
      d.innerHTML = `<div class="meta"><img src="${p.author.avatar||''}" /><div><strong>${p.author.username}</strong><div class="small">${new Date(p.createdAt).toLocaleString()}</div></div></div><div class="content">${p.text}</div>`;
      area.appendChild(d);
    });
  } else {
    sec.innerHTML = '<p>User not found</p>';
  }
}

document.getElementById('btn-logout')?.addEventListener('click', ()=>{
  localStorage.removeItem('token');
  location.href = 'login.html';
});

loadProfile();
