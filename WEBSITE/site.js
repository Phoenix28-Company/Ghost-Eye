(() => {
  const root = document.documentElement;
  const readTheme = () => {
    try {
      const theme = localStorage.getItem('ge-theme');
      return theme === 'light' || theme === 'dark' ? theme : null;
    } catch (error) {
      console.warn('Ghost Eye could not read the saved theme.', error);
      return null;
    }
  };
  const applyTheme = (theme) => {
    if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
    else delete root.dataset.theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'light' ? '#eef1f8' : '#04050b';
    document.querySelectorAll('#th use, #thMobile use').forEach((icon) => {
      icon.setAttribute('href', theme === 'light' ? '#moon' : '#sun');
    });
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
      button.innerHTML = theme === 'light'
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>';
    });
  };
  applyTheme(readTheme());

  const guidePage = document.querySelector('main.page-layout');
  if (guidePage) {
    const iconPaths = {
      alert: '<path d="M12 3 2.8 19a1.5 1.5 0 0 0 1.3 2.2h15.8a1.5 1.5 0 0 0 1.3-2.2L12 3z"/><path d="M12 9v4m0 3h.01"/>',
      document: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>',
      download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
      folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 10h18"/>',
      key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3m-6 0 3 3"/>',
      lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
      monitor: '<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
      restore: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5m4-1v5l4 2"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
      shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/>',
      settings: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
      sparkle: '<path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
      star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
      up: '<path d="M12 19V5m-7 7 7-7 7 7"/>'
    };
    const pageIcons = {
      privacy: 'lock',
      license: 'key',
      security: 'shield',
      disclaimer: 'alert',
      installation: 'monitor',
      'download-verification': 'download',
      'restore-backup': 'restore',
      'what-changes': 'settings'
    };
    const createGuideIcon = (name, className) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('aria-hidden', 'true');
      svg.classList.add(className);
      svg.innerHTML = iconPaths[name] || iconPaths.document;
      return svg;
    };
    const footerLinkIcons = {
      '../#features': 'sparkle',
      '../#screenshots': 'monitor',
      '../#tools': 'settings',
      '../#workspace': 'folder',
      '../#download': 'download',
      '../#plans': 'star',
      '../#license': 'key',
      '../installation/': 'monitor',
      '../what-changes/': 'settings',
      '../restore-backup/': 'restore',
      '../download-verification/': 'download',
      '../#faq': 'search',
      '../#roadmap': 'clock',
      '../#contact': 'mail',
      '../#developer': 'users',
      '../privacy/': 'lock',
      '../license/': 'key',
      '../security/': 'shield',
      '../disclaimer/': 'alert',
      '../#home': 'up'
    };
    document.querySelectorAll('footer.site-footer .site-footer-link, footer.site-footer .site-footer-button').forEach((link) => {
      const iconName = footerLinkIcons[link.getAttribute('href')];
      if (!iconName || link.querySelector('svg')) return;
      link.prepend(createGuideIcon(iconName, 'site-footer-link-icon'));
    });
    const pageSlug = location.pathname.split('/').filter(Boolean).pop() || '';
    const hero = guidePage.querySelector('.hero');
    const heroIcon = pageIcons[pageSlug];
    if (hero && heroIcon) {
      const badge = document.createElement('span');
      badge.className = 'page-hero-icon';
      badge.append(createGuideIcon(heroIcon, 'page-icon-svg'));
      hero.insertBefore(badge, hero.firstElementChild);
    }

    const chooseSectionIcon = (title) => {
      const text = title.toLowerCase();
      if (/restore|rollback|backup|recovery/.test(text)) return 'restore';
      if (/license|refund|purchase|terms/.test(text)) return 'key';
      if (/privacy|website|retention|personal data/.test(text)) return 'lock';
      if (/safety|security|disclosure|boundary|authenticode|antivirus|warning/.test(text)) return 'shield';
      if (/download|source|signature|file/.test(text)) return 'download';
      if (/install|requirement|runtime|permission|uninstall/.test(text)) return 'monitor';
      if (/cleanup|network|firewall|registry|maintenance|memory|action|system/.test(text)) return 'settings';
      if (/guarantee|promise|responsibility/.test(text)) return 'alert';
      return 'document';
    };
    guidePage.querySelectorAll('.panel h2').forEach((heading) => {
      const icon = createGuideIcon(chooseSectionIcon(heading.textContent || ''), 'page-section-icon');
      icon.classList.add('page-icon-svg');
      heading.prepend(icon);
      heading.classList.add('has-page-icon');
    });
  }

  const accents = [
    ['Crimson', '#ff2d6f', '#00d4ff', '#a855f7'],
    ['Aurora', '#14d6a0', '#38bdf8', '#818cf8'],
    ['Solar', '#ff9f1c', '#ff4d6d', '#c77dff'],
    ['Ice', '#7dd3fc', '#a5b4fc', '#f0abfc'],
    ['Emerald', '#16a34a', '#22c55e', '#84cc16'],
    ['Ocean', '#2563eb', '#06b6d4', '#14b8a6'],
    ['Violet', '#7c3aed', '#a855f7', '#ec4899'],
    ['Amber', '#d97706', '#f59e0b', '#ef4444']
  ];
  const accentPicker = document.querySelector('#sw');
  if (accentPicker) {
    const setAccent = (index, announce) => {
      const accent = accents[index];
      ['--ac', '--ac2', '--ac3'].forEach((property, colorIndex) => {
        if (index === 0) root.style.removeProperty(property);
        else root.style.setProperty(property, accent[colorIndex + 1]);
      });
      accentPicker.querySelectorAll('button').forEach((button, buttonIndex) => {
        button.setAttribute('aria-pressed', String(buttonIndex === index));
      });
      try {
        localStorage.setItem('ge-acc', String(index));
      } catch (error) {
        console.warn('Ghost Eye could not save the selected accent.', error);
      }
      if (announce) root.dispatchEvent(new CustomEvent('ghost-eye-accent-change', { detail: { name: accent[0] } }));
    };
    accentPicker.replaceChildren(...accents.map(([name, first, second, third]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'footer-accent-swatch';
      button.setAttribute('aria-label', `${name} accent`);
      button.title = `${name} accent`;
      button.style.setProperty('--swatch-a', first);
      button.style.setProperty('--swatch-b', second);
      button.style.setProperty('--swatch-c', third);
      return button;
    }));
    accentPicker.addEventListener('click', (event) => {
      const button = event.target.closest('.footer-accent-swatch');
      if (!button || !accentPicker.contains(button)) return;
      setAccent(Array.from(accentPicker.children).indexOf(button), true);
    });
    let savedAccent = 0;
    try {
      const storedAccent = Number.parseInt(localStorage.getItem('ge-acc') || '0', 10);
      if (Number.isInteger(storedAccent) && storedAccent >= 0 && storedAccent < accents.length) {
        savedAccent = storedAccent;
      }
    } catch (error) {
      console.warn('Ghost Eye could not read the saved accent.', error);
    }
    setAccent(savedAccent);
  }

  const pageHeader = document.querySelector('.topbar');
  if (pageHeader && !document.querySelector('#main-content')) {
    const icon = (path, extraClass = '') => `<svg class="i ${extraClass}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
    const icons = {
      eye: '<image href="../icons/favicon-32x32.png" width="24" height="24" preserveAspectRatio="xMidYMid meet"/>',
      sparkle: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
      wrench: '<path d="M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.5-6.5a4 4 0 0 0 5-5l-3 3-2.5-.5-.5-2.5z"/>',
      folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 10h18"/>',
      key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',
      download: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'
    };
    const makeLink = (nav, id, label, path, classes = 'nv') => {
      const link = document.createElement('a');
      link.className = classes;
      link.href = `../#${id}`;
      link.dataset.s = id;
      link.innerHTML = `${path ? icon(path, id === 'workspace' ? '!w-4 !h-4' : 'md:hidden') : ''}<span>${label}</span>`;
      nav.append(link);
      return link;
    };

    pageHeader.className = 'mobile-header';
    pageHeader.innerHTML = `
      <a href="../#home" class="mobile-brand"><img src="../icons/favicon-32x32.png" alt="" width="32" height="32"><span class="vector-wordmark">Ghost Eye</span></a>
      <button id="thMobile" class="mobile-theme" data-theme-toggle type="button" aria-label="Toggle theme"></button>`;

    const desktopNav = document.createElement('nav');
    desktopNav.className = 'site-nav g fixed';
    desktopNav.dataset.liquid = '';
    desktopNav.setAttribute('aria-label', 'Main');
    desktopNav.innerHTML = '<span class="nav-liquid" aria-hidden="true"></span>';
    desktopNav.insertAdjacentHTML('beforeend', `
      <a href="../#home" class="nav-brand"><img src="../icons/favicon-32x32.png" alt="" width="28" height="28"><span class="vector-wordmark">Ghost Eye</span></a>`);
    makeLink(desktopNav, 'home', 'Home', icons.eye);
    makeLink(desktopNav, 'features', 'Features', icons.sparkle);
    makeLink(desktopNav, 'tools', 'Tools', icons.wrench);
    makeLink(desktopNav, 'workspace', 'Workspace', icons.folder);
    makeLink(desktopNav, 'plans', 'Plans', icons.key);
    makeLink(desktopNav, 'faq', 'FAQ', '');
    makeLink(desktopNav, 'developer', 'Developer', '');

    const searchButton = document.createElement('button');
    searchButton.id = 'kb';
    searchButton.className = 'nav-search';
    searchButton.type = 'button';
    searchButton.setAttribute('aria-label', 'Open command palette');
    searchButton.innerHTML = `${icon(icons.search, '!w-4 !h-4')}<span>Search</span><kbd>Ctrl K</kbd>`;
    desktopNav.append(searchButton);

    const downloadLink = document.createElement('a');
    downloadLink.className = 'nav-download btn pri';
    downloadLink.href = '../#download';
    downloadLink.innerHTML = `${icon(icons.download)}<span>Get</span>`;
    desktopNav.append(downloadLink);

    const desktopTheme = document.createElement('button');
    desktopTheme.id = 'th';
    desktopTheme.className = 'desktop-theme';
    desktopTheme.dataset.themeToggle = '';
    desktopTheme.type = 'button';
    desktopTheme.setAttribute('aria-label', 'Toggle theme');
    desktopNav.append(desktopTheme);
    pageHeader.before(desktopNav);

    const mobileDock = document.createElement('nav');
    mobileDock.className = 'mobile-dock';
    mobileDock.dataset.liquid = '';
    mobileDock.setAttribute('aria-label', 'Mobile navigation');
    mobileDock.innerHTML = '<span class="nav-liquid" aria-hidden="true"></span>';
    const dockHome = makeLink(mobileDock, 'home', 'Home', '');
    dockHome.className = 'dock-link';
    dockHome.dataset.defaultActive = 'true';
    dockHome.insertAdjacentHTML('afterbegin', '<img class="dock-home-icon" src="../icons/favicon-32x32.png" width="20" height="20" alt="" aria-hidden="true">');
    [
      ['features', 'Features', icons.sparkle],
      ['tools', 'Tools', icons.wrench],
      ['plans', 'Plans', icons.key],
      ['download', 'Get', icons.download]
    ].forEach(([id, label, path]) => {
      const link = makeLink(mobileDock, id, label, path);
      link.className = 'dock-link';
      link.querySelector('svg').classList.remove('md:hidden');
    });
    document.body.append(mobileDock);

    const commandItems = [
      ['Home', 'home'], ['Features', 'features'], ['Tools', 'tools'],
      ['Workspace', 'workspace'], ['Plans', 'plans'], ['FAQ', 'faq'],
      ['Developer', 'developer'], ['Download Ghost Eye', 'download']
    ];
    const commandDialog = document.createElement('dialog');
    commandDialog.className = 'page-command-dialog';
    commandDialog.innerHTML = `
      <div class="page-command-surface g">
        <label for="page-command-input">Search Ghost Eye</label>
        <input id="page-command-input" type="search" autocomplete="off" placeholder="Search pages and sections">
        <div class="page-command-results" role="listbox"></div>
      </div>`;
    document.body.append(commandDialog);
    const commandInput = commandDialog.querySelector('#page-command-input');
    const commandResults = commandDialog.querySelector('.page-command-results');
    const renderCommandResults = () => {
      const query = commandInput.value.trim().toLowerCase();
      const matches = commandItems.filter(([label]) => label.toLowerCase().includes(query));
      commandResults.replaceChildren(...matches.map(([label, id]) => {
        const result = document.createElement('a');
        result.href = `../#${id}`;
        result.setAttribute('role', 'option');
        result.textContent = label;
        return result;
      }));
    };
    const openCommandPalette = () => {
      renderCommandResults();
      if (!commandDialog.open) commandDialog.showModal();
      commandInput.focus();
    };
    searchButton.addEventListener('click', openCommandPalette);
    commandInput.addEventListener('input', renderCommandResults);
    commandDialog.addEventListener('click', (event) => {
      if (event.target === commandDialog) commandDialog.close();
    });
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openCommandPalette();
      }
    });

    const hoverTargets = new WeakMap();
    const clickTargets = new WeakMap();
    const positionLiquid = (nav, target) => {
      const indicator = nav.querySelector('.nav-liquid');
      if (!target) {
        indicator.classList.remove('is-visible');
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      nav.style.setProperty('--liquid-x', `${targetRect.left - navRect.left}px`);
      nav.style.setProperty('--liquid-y', `${targetRect.top - navRect.top}px`);
      nav.style.setProperty('--liquid-w', `${targetRect.width}px`);
      nav.style.setProperty('--liquid-h', `${targetRect.height}px`);
      indicator.classList.add('is-visible');
    };
    const syncLiquids = () => document.querySelectorAll('nav[data-liquid]').forEach((nav) => {
      positionLiquid(nav, hoverTargets.get(nav) || clickTargets.get(nav));
    });
    document.querySelectorAll('nav[data-liquid]').forEach((nav) => {
      nav.querySelectorAll('[data-s]').forEach((link) => {
        link.addEventListener('pointerenter', () => {
          hoverTargets.set(nav, link);
          syncLiquids();
        });
        link.addEventListener('click', () => {
          clickTargets.set(nav, link);
          syncLiquids();
        });
      });
      nav.addEventListener('pointerleave', () => {
        hoverTargets.delete(nav);
        syncLiquids();
      });
    });
    addEventListener('resize', syncLiquids, { passive: true });
    addEventListener('scroll', syncLiquids, { passive: true });
    clickTargets.set(mobileDock, dockHome);
    syncLiquids();
    applyTheme(readTheme());
  }

  const currentUrl = new URL(location.href);
  currentUrl.hash = '';
  currentUrl.search = '';
  if (/\/index\.html$/i.test(currentUrl.pathname)) {
    currentUrl.pathname = currentUrl.pathname.replace(/index\.html$/i, '');
  }
  document.querySelectorAll('link[rel="canonical"],meta[property="og:url"]').forEach((element) => {
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      if (element.tagName === 'LINK') element.href = currentUrl.href;
      else element.content = currentUrl.href;
    }
  });
  const schema = document.querySelector('#softwareSchema');
  if (schema && (location.protocol === 'http:' || location.protocol === 'https:')) {
    try {
      const data = JSON.parse(schema.textContent);
      data.url = currentUrl.href;
      schema.textContent = JSON.stringify(data);
    } catch (error) {
      console.error('Ghost Eye software structured data could not be updated.', error);
    }
  }

  const setSavedTheme = (theme) => {
    applyTheme(theme);
    try {
      localStorage.setItem('ge-theme', theme);
    } catch (error) {
      console.warn('Ghost Eye could not save the selected theme.', error);
    }
  };
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-theme-toggle]');
    if (button) {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      setSavedTheme(next);
      button.setAttribute('aria-label', `Switch to ${next === 'light' ? 'dark' : 'light'} mode`);
      button.setAttribute('aria-pressed', String(next === 'light'));
    }
  });
  addEventListener('storage', (event) => {
    if (event.key === 'ge-theme') applyTheme(event.newValue);
  });

  const dismissNotice = (notice) => {
    if (!notice.classList.contains('install-notice')) {
      notice.remove();
      return;
    }
    if (!notice.isConnected || notice.classList.contains('is-shattering')) return;
    notice.classList.add('is-shattering');
    setTimeout(() => notice.remove(), 660);
  };

  const addNotice = (message, actionLabel, action, dismissible, noticeClass) => {
    let region = document.querySelector('.site-notices');
    if (!region) {
      region = document.createElement('div');
      region.className = 'site-notices';
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-relevant', 'additions');
      document.body.append(region);
    }
    const notice = document.createElement('div');
    notice.className = 'site-notice';
    if (noticeClass) notice.classList.add(noticeClass);
    const text = document.createElement('p');
    text.textContent = message;
    notice.append(text);
    if (actionLabel && action) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = actionLabel;
      button.addEventListener('click', async () => {
        try {
          await action();
          dismissNotice(notice);
        } catch (error) {
          console.error('Ghost Eye could not complete the requested install or update action.', error);
          text.textContent = 'The action did not complete. Please try again or reload the page manually.';
        }
      });
      notice.append(button);
    }
    if (dismissible) {
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'dismiss';
      close.setAttribute('aria-label', 'Dismiss');
      close.textContent = '×';
      close.addEventListener('click', () => {
        if (noticeClass === 'install-notice') {
          try {
            localStorage.setItem('ge-install-dismissed', '1');
          } catch (error) {
            console.warn('Ghost Eye could not save install-prompt preferences.', error);
          }
        }
        dismissNotice(notice);
      });
      notice.append(close);
    }
    if (noticeClass === 'install-notice') {
      for (let index = 1; index <= 8; index += 1) {
        const shard = document.createElement('span');
        shard.className = 'install-shard';
        shard.dataset.shard = String(index);
        shard.setAttribute('aria-hidden', 'true');
        notice.append(shard);
      }
    }
    region.append(notice);
    return notice;
  };

  const showUpdateDialog = (worker) => {
    if (document.querySelector('.site-update-dialog')) return;
    const dialog = document.createElement('dialog');
    dialog.className = 'site-update-dialog';
    dialog.setAttribute('aria-labelledby', 'siteUpdateTitle');
    dialog.setAttribute('aria-describedby', 'siteUpdateDescription');
    dialog.innerHTML = `
      <div class="site-update-dialog__content">
        <div class="site-update-dialog__head">
          <span class="site-update-dialog__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M20 7v5h-5"/><path d="M4.9 9a7.5 7.5 0 0 1 12.6-2L20 12M4 17v-5h5"/><path d="M19.1 15a7.5 7.5 0 0 1-12.6 2L4 12"/></svg>
          </span>
          <span class="site-update-dialog__kicker">GHOST EYE / SITE UPDATE</span>
          <button class="site-update-dialog__close" type="button" aria-label="Close update dialog">&times;</button>
        </div>
        <h2 id="siteUpdateTitle">A refreshed site is ready</h2>
        <p id="siteUpdateDescription">The latest Ghost Eye website update has downloaded and is ready to apply.</p>
        <div class="site-update-dialog__info">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>
          <div><strong>What happens when you reload?</strong><span>The page refreshes to apply the update. This only updates the website, not the Ghost Eye Windows app. Your saved site preferences stay intact.</span></div>
        </div>
        <div class="site-update-dialog__actions">
          <button class="site-update-dialog__later" type="button">Not now</button>
          <button class="site-update-dialog__reload" type="button" autofocus>
            <span>Reload site</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
          </button>
        </div>
        <p class="site-update-dialog__status" role="status" aria-live="polite"></p>
      </div>`;
    document.body.append(dialog);

    const closeDialog = () => dialog.close();
    const reloadButton = dialog.querySelector('.site-update-dialog__reload');
    const status = dialog.querySelector('.site-update-dialog__status');
    dialog.querySelector('.site-update-dialog__close').addEventListener('click', closeDialog);
    dialog.querySelector('.site-update-dialog__later').addEventListener('click', closeDialog);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    reloadButton.addEventListener('click', () => {
      reloadButton.disabled = true;
      status.textContent = 'Applying the update and reloading the page...';
      const reloadOnControllerChange = () => location.reload();
      navigator.serviceWorker.addEventListener('controllerchange', reloadOnControllerChange, { once: true });
      try {
        worker.postMessage({ type: 'SKIP_WAITING' });
      } catch (error) {
        navigator.serviceWorker.removeEventListener('controllerchange', reloadOnControllerChange);
        reloadButton.disabled = false;
        status.textContent = 'The update could not be applied. Please try again or reload manually.';
        console.error('Ghost Eye could not apply the site update.', error);
      }
    });
    dialog.showModal();
    reloadButton.focus();
  };

  const showInstallNotice = (promptEvent) => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem('ge-install-dismissed') === '1';
    } catch (error) {
      console.warn('Ghost Eye could not read install-prompt preferences.', error);
    }
    if (dismissed || matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
    const notice = addNotice('Install Ghost Eye for quick access and offline guidance.', 'Install', async () => {
      promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice.outcome === 'dismissed') {
        try {
          localStorage.setItem('ge-install-dismissed', '1');
        } catch (error) {
          console.warn('Ghost Eye could not save install-prompt preferences.', error);
        }
      }
    }, true, 'install-notice');
    setTimeout(() => dismissNotice(notice), 3000);
  };
  addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    showInstallNotice(event);
  });
  addEventListener('appinstalled', () => {
    document.querySelectorAll('.install-notice').forEach(dismissNotice);
  });

  const appRoot = new URL(document.documentElement.dataset.appRoot || './', location.href);
  const offlinePageUrl = new URL('404.html', appRoot);
  offlinePageUrl.searchParams.set('offline', '1');
  const redirectToOfflinePage = () => {
    if (location.pathname !== offlinePageUrl.pathname) location.replace(offlinePageUrl.href);
  };
  if (!navigator.onLine) redirectToOfflinePage();
  addEventListener('offline', redirectToOfflinePage);

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register(new URL('service-worker.js', appRoot), { scope: appRoot.pathname }).then((registration) => {
      const offerUpdate = (worker) => {
        if (!worker || !navigator.serviceWorker.controller) return;
        showUpdateDialog(worker);
      };
      if (registration.waiting) offerUpdate(registration.waiting);
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' && registration.waiting) offerUpdate(registration.waiting);
        });
      });
      registration.update().catch((error) => console.warn('Ghost Eye could not check for site updates.', error));
    }).catch((error) => console.error('Ghost Eye offline support could not be registered.', error));
  }

  document.querySelectorAll('[data-year]').forEach((element) => { element.textContent = String(new Date().getFullYear()); });
  addEventListener('online', () => document.querySelectorAll('.offline-notice').forEach((notice) => notice.remove()));
})();
