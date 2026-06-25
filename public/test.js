let token = '';

document.getElementById('btn-register').addEventListener('click', async () => {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: document.getElementById('reg-username').value,
      email: document.getElementById('reg-email').value,
      password: document.getElementById('reg-password').value
    })
  });
  const data = await res.json();
  document.getElementById('reg-result').textContent = JSON.stringify(data, null, 2);
});

document.getElementById('btn-login').addEventListener('click', async () => {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: document.getElementById('login-email').value,
      password: document.getElementById('login-password').value
    })
  });
  const data = await res.json();
  if (data.token) {
    token = data.token;
    data._note = 'Token saved! You can now create posts.';
  }
  document.getElementById('login-result').textContent = JSON.stringify(data, null, 2);
});

document.getElementById('btn-create-post').addEventListener('click', async () => {
  const res = await fetch('/api/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      title: document.getElementById('post-title').value,
      content: document.getElementById('post-content').value
    })
  });
  const data = await res.json();
  document.getElementById('post-result').textContent = JSON.stringify(data, null, 2);
});

document.getElementById('btn-get-posts').addEventListener('click', async () => {
  const res = await fetch('/api/posts');
  const data = await res.json();
  document.getElementById('posts-result').textContent = JSON.stringify(data, null, 2);
});