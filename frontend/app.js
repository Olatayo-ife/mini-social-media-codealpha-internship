const API = 'http://localhost:5000/api';
const token = localStorage.getItem('token');
if(!token){
  if(!location.pathname.endsWith('login.html') && !location.pathname.endsWith('register.html')) location.href = 'login.html';
}
document.getElementById('btn-logout')?.addEventListener('click', ()=>{
  localStorage.removeItem('token');
  location.href = 'login.html';
});

async function api(path, method='GET', body=null, isForm=false) {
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
  const me = await api('/auth/me');
  const p = document.getElementById('profileCard');
  if(me?.user){
    p.innerHTML = `<div class="card">
      <img src="${me.user.avatar || 'https://picsum.photos/400/200?random=1'}" />
      <h3>${me.user.username}</h3>
      <p class="small">${me.user.bio || ''}</p>
      <p class="small">Followers: ${me.user.followers || 0} • Following: ${me.user.following || 0}</p>
      <a href="profile.html?u=${me.user.username}">View profile</a>
    </div>`;
  } else {
    p.innerHTML = '<p>Not signed in</p>';
  }
}

async function loadFeed(){
  const res = await api('/posts/feed');
  const feed = document.getElementById('feed');
  feed.innerHTML = '';
  (res.posts || []).forEach(post=>{
    const el = document.createElement('div');
    el.className = 'card post';
    el.innerHTML = `
      <div class="meta">
        <img src="${post.author.avatar || 'https://picsum.photos/80/80?random=2'}" />
        <div>
          <strong>${post.author.username}</strong>
          <div class="small">${new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>
      <div class="content">${post.text || ''}</div>
      ${post.image?`<img class="content-image" src="${post.image}" />`:''}
      <div class="actions">
        <button data-id="${post.id}" class="likeBtn">Like (${post.likesCount||0})</button>
        <button data-id="${post.id}" class="commentBtn">Comment (${post.commentsCount||0})</button>
      </div>
    `;
    feed.appendChild(el);
  });

  document.querySelectorAll('.likeBtn').forEach(b=>{
    b.addEventListener('click', async (e)=>{
      const id = b.dataset.id;
      await api('/posts/' + id + '/like', 'POST');
      loadFeed();
    });
  });
}

document.getElementById('btn-new')?.addEventListener('click', ()=>document.getElementById('newModal').classList.add('show'));
document.getElementById('closeModal')?.addEventListener('click', ()=>document.getElementById('newModal').classList.remove('show'));

document.getElementById('newPostForm')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const text = document.getElementById('postText').value;
  const file = document.getElementById('postImage').files[0];
  const form = new FormData();
  form.append('text', text);
  if(file) form.append('image', file);
  await api('/posts', 'POST', form, true);
  document.getElementById('newModal').classList.remove('show');
  loadFeed();
});

loadProfile();
loadFeed();
