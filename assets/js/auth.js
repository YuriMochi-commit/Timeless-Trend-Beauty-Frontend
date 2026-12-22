'use strict';
// Demo accounts for the static site: kept only in this browser, not real security.
(function () {
  function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } }
  async function hash(text) {
    if (!window.crypto || !crypto.subtle) return 'plain:' + text;
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  var link = document.getElementById('account-link');
  if (link && read('session')) {
    link.textContent = 'Log out';
    link.href = '#';
    link.addEventListener('click', function (e) {
      e.preventDefault();
      try { localStorage.removeItem('session'); } catch (err) {}
      location.href = 'index.html';
    });
  }
  var field = function (id) { return document.getElementById(id); };
  var form = field('password-field') && field('password-field').form;
  if (!form) return;
  var message = document.createElement('div');
  message.className = 'alert alert-danger py-2';
  message.setAttribute('role', 'alert');
  message.hidden = true;
  form.prepend(message);
  function fail(text) { message.textContent = text; message.hidden = false; }
  var eye = form.querySelector('.password-hide-unhide');
  if (eye) eye.addEventListener('click', function () {
    var p = field('password-field');
    p.type = p.type === 'password' ? 'text' : 'password';
  });
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var email = field('email').value.trim().toLowerCase();
    var password = field('password-field').value;
    var signingUp = !!field('username');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail('Please enter a valid email address.');
    if (!password) return fail('Please enter your password.');
    var users = read('users') || {};
    if (signingUp) {
      var name = field('username').value.trim();
      if (!name) return fail('Please enter your name.');
      if (password.length < 6) return fail('Password must be at least 6 characters.');
      if (field('cpassword-field') && field('cpassword-field').value !== password) return fail('Passwords do not match.');
      if (users[email]) return fail('This email is already registered.');
      users[email] = { name: name, password: await hash(password) };
      if (!write('users', users)) return fail('Your browser blocked storage, so the account was not saved.');
    } else if (!users[email] || users[email].password !== await hash(password)) {
      return fail('Email or password is incorrect.');
    }
    write('session', { email: email });
    location.href = 'index.html';
  });
})();
