/* MORVETH GLOBAL SERVER PROFILE */
(() => {
  'use strict';
  if (window.__MORVETH_SERVER_PROFILE__) return;
  window.__MORVETH_SERVER_PROFILE__ = true;

  const inviteUrl = 'https://discord.com/oauth2/authorize?client_id=1587556059688472636&permissions=8&integration_type=0&scope=bot+applications.commands';
  const supportUrl = 'https://discord.gg/UtMTwwHa5g';
  const avatarUrl = 'assets/morveth-server.webp';

  const root = document.createElement('aside');
  root.className = 'mv-server-profile';
  root.setAttribute('aria-label', 'Morveth sunucu profili');

  const trigger = document.createElement('button');
  trigger.className = 'mv-profile-trigger';
  trigger.type = 'button';
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-controls', 'mvServerProfilePanel');

  const triggerImage = document.createElement('img');
  triggerImage.src = avatarUrl;
  triggerImage.alt = '';
  triggerImage.width = 42;
  triggerImage.height = 42;
  const triggerCopy = document.createElement('span');
  triggerCopy.className = 'mv-profile-trigger-copy';
  const triggerName = document.createElement('strong');
  triggerName.textContent = 'MORVETH';
  const triggerHint = document.createElement('small');
  triggerHint.textContent = 'SUNUCU PROFİLİ';
  triggerCopy.append(triggerName, triggerHint);
  const chevron = document.createElement('span');
  chevron.className = 'mv-profile-trigger-chevron';
  chevron.setAttribute('aria-hidden', 'true');
  chevron.textContent = '⌃';
  trigger.append(triggerImage, triggerCopy, chevron);

  const panel = document.createElement('section');
  panel.className = 'mv-profile-panel';
  panel.id = 'mvServerProfilePanel';
  panel.hidden = true;

  const cover = document.createElement('div');
  cover.className = 'mv-profile-cover';
  const coverLabel = document.createElement('span');
  coverLabel.className = 'mv-profile-cover-label';
  coverLabel.textContent = 'MORVETH / SERVER IDENTITY';
  cover.append(coverLabel);

  const close = document.createElement('button');
  close.className = 'mv-profile-close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Profili kapat');
  close.textContent = '×';

  const main = document.createElement('div');
  main.className = 'mv-profile-main';
  const avatar = document.createElement('div');
  avatar.className = 'mv-profile-avatar';
  const avatarImage = document.createElement('img');
  avatarImage.src = avatarUrl;
  avatarImage.alt = 'Morveth logosu';
  avatarImage.width = 72;
  avatarImage.height = 72;
  avatar.append(avatarImage);

  const titleRow = document.createElement('div');
  titleRow.className = 'mv-profile-title-row';
  const title = document.createElement('h2');
  title.className = 'mv-profile-title';
  title.textContent = 'Morveth';
  const label = document.createElement('span');
  label.className = 'mv-profile-label';
  label.textContent = 'DISCORD BOT';
  titleRow.append(title, label);

  const description = document.createElement('p');
  description.className = 'mv-profile-description';
  description.textContent = 'Güvenlik, moderasyon, topluluk yönetimi ve yapay zekâ araçlarını tek merkezde birleştiren çok yönlü Discord botu.';

  const tags = document.createElement('div');
  tags.className = 'mv-profile-tags';
  ['SECURITY', 'COMMUNITY', 'AI TOOLS'].forEach(text => {
    const tag = document.createElement('span');
    tag.textContent = text;
    tags.append(tag);
  });

  const divider = document.createElement('div');
  divider.className = 'mv-profile-divider';
  const actions = document.createElement('div');
  actions.className = 'mv-profile-actions';

  const invite = document.createElement('a');
  invite.href = inviteUrl;
  invite.target = '_blank';
  invite.rel = 'noopener noreferrer';
  invite.innerHTML = 'BOTU EKLE <span aria-hidden="true">↗</span>';

  const support = document.createElement('a');
  support.href = supportUrl;
  support.target = '_blank';
  support.rel = 'noopener noreferrer';
  support.innerHTML = 'DESTEK SUNUCUSU <span aria-hidden="true">↗</span>';
  actions.append(invite, support);

  const foot = document.createElement('div');
  foot.className = 'mv-profile-foot';
  const footLeft = document.createElement('span');
  footLeft.textContent = 'MORVETH SYSTEMS';
  const footRight = document.createElement('span');
  footRight.textContent = 'YOUR SERVER. YOUR RULES.';
  foot.append(footLeft, footRight);

  main.append(avatar, titleRow, description, tags, divider, actions, foot);
  panel.append(cover, close, main);
  root.append(trigger, panel);
  document.body.append(root);

  const setOpen = open => {
    trigger.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (open) close.focus();
  };

  trigger.addEventListener('click', () => {
    setOpen(trigger.getAttribute('aria-expanded') !== 'true');
  });
  close.addEventListener('click', () => {
    setOpen(false);
    trigger.focus();
  });
  document.addEventListener('click', event => {
    if (!root.contains(event.target) && trigger.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      trigger.focus();
    }
  });
})();