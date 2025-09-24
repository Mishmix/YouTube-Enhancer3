/**
 * YouTube Enhancer Options Page - VIBRANT VISUAL REMASTER v1.2.5 🎨
 * @fileoverview Options with multiple themes, animations, and modern UI
 */

(() => {
  'use strict';

  let currentFlags = {};
  let searchTimeout = null;
  let isAllEnabled = false;
  let currentTheme = 'default';

  // Group icons mapping 🎨
  const GROUP_ICONS = {
    primaryMenu: '🏠',
    personalNav: '👤', 
    contentFiltering: '🎵',
    interfaceElements: '🎨',
    moreFromYT: '📺',
    systemLinks: '⚙️'
  };

  /**
   * Initialize theme system
   */
  function initThemes() {
    // Load saved theme
    const savedTheme = localStorage.getItem('yte-theme') || 'default';
    applyTheme(savedTheme);

    // Setup theme selector
    const themeOptions = document.querySelectorAll('.theme-option');
    themeOptions.forEach(option => {
      option.addEventListener('click', () => {
        const theme = option.getAttribute('data-theme');
        applyTheme(theme);
        localStorage.setItem('yte-theme', theme);
      });
    });
  }

  /**
   * Apply theme
   */
  function applyTheme(theme) {
    currentTheme = theme;
    document.body.setAttribute('data-theme', theme);

    // Update active theme indicator
    document.querySelectorAll('.theme-option').forEach(option => {
      option.classList.remove('active');
    });

    const activeOption = document.querySelector(`[data-theme="${theme}"]`);
    if (activeOption) {
      activeOption.classList.add('active');
    }

    console.log(`🎨 Applied theme: ${theme}`);
  }

  /**
   * Initialize i18n
   */
  function initI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const message = chrome.i18n.getMessage(key);
      if (message) {
        el.textContent = message;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const message = chrome.i18n.getMessage(key);
      if (message) {
        el.placeholder = message;
      }
    });
  }

  /**
   * Load settings from storage
   */
  async function loadSettings() {
    try {
      let result = await chrome.storage.sync.get(null);
      if (!result || Object.keys(result).length === 0) {
        result = await chrome.storage.local.get(null);
      }

      currentFlags = {};
      Object.keys(TWEAKS).forEach(tweakId => {
        currentFlags[tweakId] = result[tweakId] ?? TWEAKS[tweakId].defaultEnabled;
      });

      isAllEnabled = Object.keys(TWEAKS).every(tweakId => currentFlags[tweakId]);
      updateEnableAllButton();

      return currentFlags;
    } catch (error) {
      console.warn('Error loading settings:', error);
      currentFlags = {};
      Object.keys(TWEAKS).forEach(tweakId => {
        currentFlags[tweakId] = TWEAKS[tweakId].defaultEnabled;
      });
      return currentFlags;
    }
  }

  /**
   * Save settings to storage
   */
  async function saveSettings(flags) {
    try {
      await chrome.storage.sync.set(flags);
      currentFlags = { ...flags };

      isAllEnabled = Object.keys(TWEAKS).every(tweakId => currentFlags[tweakId]);
      updateEnableAllButton();
    } catch (error) {
      console.warn('Sync storage failed, using local:', error);
      await chrome.storage.local.set(flags);
      currentFlags = { ...flags };

      isAllEnabled = Object.keys(TWEAKS).every(tweakId => currentFlags[tweakId]);
      updateEnableAllButton();
    }
  }

  /**
   * Show animated toast notification
   */
  function showToast(messageKey = 'savedToast') {
    const toast = document.getElementById('toast');
    const message = chrome.i18n.getMessage(messageKey) || 'Настройки сохранены!';
    toast.querySelector('[data-i18n="savedToast"]').textContent = message;
    toast.hidden = false;

    // Add celebration animation
    setTimeout(() => {
      toast.style.animation = 'toastSlide 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    }, 10);

    setTimeout(() => {
      toast.hidden = true;
      toast.style.animation = '';
    }, 2500);
  }

  /**
   * Debounced save function with visual feedback
   */
  const debouncedSave = (() => {
    let timeout = null;
    return function(flags) {
      clearTimeout(timeout);

      // Add subtle loading animation
      document.body.style.cursor = 'wait';

      timeout = setTimeout(async () => {
        await saveSettings(flags);
        showToast();
        document.body.style.cursor = '';
      }, 250);
    };
  })();

  /**
   * Update Magic Button with liquid animations
   */
  function updateEnableAllButton() {
    const btn = document.getElementById('enableAll');
    const textEl = btn.querySelector('.btn-text');

    if (isAllEnabled) {
      textEl.textContent = '🔥 Отключить всё';
      btn.classList.add('btn-enabled');
      btn.classList.add('disable-mode');
      btn.classList.remove('btn-disabled');
    } else {
      textEl.textContent = '✨ Включить всё';
      btn.classList.add('btn-disabled');
      btn.classList.remove('btn-enabled', 'disable-mode');
    }

    // Trigger sparkle animation
    const sparkle = btn.querySelector('.btn-sparkle');
    if (sparkle) {
      sparkle.style.animation = 'none';
      setTimeout(() => {
        sparkle.style.animation = 'sparkleRotate 2s linear infinite';
      }, 10);
    }
  }

  /**
   * Create modern group toggle element
   */
  function createGroupToggle(groupId) {
    const toggle = document.createElement('div');
    const groupEnabled = isGroupEnabled(groupId);

    toggle.className = `group-toggle ${groupEnabled ? 'active' : ''}`;
    toggle.setAttribute('role', 'switch');
    toggle.setAttribute('aria-checked', groupEnabled);
    toggle.setAttribute('tabindex', '0');

    toggle.addEventListener('click', () => toggleGroupCheckboxes(groupId));
    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleGroupCheckboxes(groupId);
      }
    });

    return toggle;
  }

  /**
   * Create modern tweak card with animations
   */
  function createTweakCard(tweak, enabled) {
    const card = document.createElement('div');
    card.className = 'tweak-card';
    card.setAttribute('data-tweak-id', tweak.id);

    const title = chrome.i18n.getMessage(tweak.titleKey) || tweak.titleKey;
    const description = chrome.i18n.getMessage(tweak.descKey) || tweak.descKey;

    card.innerHTML = `
      <div class="tweak-content">
        <div class="tweak-header">
          <div class="tweak-checkbox-container">
            <input type="checkbox" id="tweak-${tweak.id}" class="tweak-checkbox" ${enabled ? 'checked' : ''}>
            <label for="tweak-${tweak.id}" class="tweak-checkbox-label"></label>
          </div>
          <div class="tweak-info">
            <div class="tweak-title">${title}</div>
            <div class="tweak-description">${description}</div>
          </div>
        </div>
      </div>
    `;

    const checkbox = card.querySelector('.tweak-checkbox');
    checkbox.addEventListener('change', (e) => {
      currentFlags[tweak.id] = e.target.checked;
      const groupId = findGroupForTweak(tweak.id);

      // Animate checkbox change
      const label = card.querySelector('.tweak-checkbox-label');
      label.style.transform = 'scale(0.8)';
      setTimeout(() => {
        label.style.transform = '';
      }, 150);

      updateGroupToggle(groupId);
      updateGroupCount(groupId);

      isAllEnabled = Object.keys(TWEAKS).every(tweakId => currentFlags[tweakId]);
      updateEnableAllButton();

      debouncedSave(currentFlags);
    });

    return card;
  }

  /**
   * Find which group a tweak belongs to
   */
  function findGroupForTweak(tweakId) {
    for (const [groupId, group] of Object.entries(GROUPS)) {
      if (group.tweaks.includes(tweakId)) {
        return groupId;
      }
    }
    return null;
  }

  /**
   * Create modern group element with icon
   */
  function createGroup(group) {
    const groupEl = document.createElement('div');
    groupEl.className = 'group expanded';
    groupEl.setAttribute('data-group-id', group.id);

    const groupTitle = chrome.i18n.getMessage(group.titleKey) || group.titleKey;
    const groupIcon = GROUP_ICONS[group.id] || '📁';

    groupEl.innerHTML = `
      <div class="group-header" tabindex="0" role="button" aria-expanded="true">
        <div class="group-header-content">
          <div class="group-title-section">
            <div class="group-icon">${groupIcon}</div>
            <div>
              <h3 class="group-title">${groupTitle}</h3>
              <span class="group-count">0 / ${group.tweaks.length}</span>
            </div>
          </div>
          <div class="group-controls">
            <div class="expand-indicator">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 10l5 5 5-5z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div class="group-content">
        <div class="group-toggle-section">
          <span class="group-toggle-label">🎛️ Переключить все в группе</span>
        </div>
        <div class="tweaks-grid"></div>
      </div>
    `;

    // Add group toggle
    const toggleSection = groupEl.querySelector('.group-toggle-section');
    const toggle = createGroupToggle(group.id);
    toggleSection.appendChild(toggle);

    // Add tweaks
    const tweaksGrid = groupEl.querySelector('.tweaks-grid');
    group.tweaks.forEach(tweakId => {
      const tweak = TWEAKS[tweakId];
      if (tweak) {
        const tweakCard = createTweakCard(tweak, currentFlags[tweakId]);
        tweaksGrid.appendChild(tweakCard);
      }
    });

    updateGroupCount(group.id);

    // Add expand/collapse with animation
    const header = groupEl.querySelector('.group-header');
    header.addEventListener('click', (e) => {
      if (!e.target.closest('.group-toggle')) {
        toggleGroupExpanded(groupEl);
      }
    });

    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!e.target.closest('.group-toggle')) {
          toggleGroupExpanded(groupEl);
        }
      }
    });

    return groupEl;
  }

  /**
   * Check if all tweaks in group are enabled
   */
  function isGroupEnabled(groupId) {
    const group = GROUPS[groupId];
    return group.tweaks.every(tweakId => currentFlags[tweakId]);
  }

  /**
   * Toggle all checkboxes in a group with animation
   */
  function toggleGroupCheckboxes(groupId) {
    const group = GROUPS[groupId];
    const shouldEnable = !isGroupEnabled(groupId);

    group.tweaks.forEach(tweakId => {
      currentFlags[tweakId] = shouldEnable;
    });

    updateGroupUI(groupId);

    isAllEnabled = Object.keys(TWEAKS).every(tweakId => currentFlags[tweakId]);
    updateEnableAllButton();

    debouncedSave(currentFlags);
  }

  /**
   * Update group count with animation
   */
  function updateGroupCount(groupId) {
    const groupEl = document.querySelector(`[data-group-id="${groupId}"]`);
    if (!groupEl) return;

    const group = GROUPS[groupId];
    const enabledCount = group.tweaks.filter(tweakId => currentFlags[tweakId]).length;
    const totalCount = group.tweaks.length;

    const countEl = groupEl.querySelector('.group-count');
    countEl.textContent = `${enabledCount} / ${totalCount}`;

    // Animate count change
    countEl.style.transform = 'scale(1.1)';
    setTimeout(() => {
      countEl.style.transform = '';
    }, 200);

    if (enabledCount === 0) {
      countEl.className = 'group-count count-none';
    } else if (enabledCount === totalCount) {
      countEl.className = 'group-count count-all';
    } else {
      countEl.className = 'group-count count-partial';
    }
  }

  /**
   * Update group toggle state
   */
  function updateGroupToggle(groupId) {
    const groupEl = document.querySelector(`[data-group-id="${groupId}"]`);
    if (!groupEl) return;

    const groupEnabled = isGroupEnabled(groupId);
    const toggle = groupEl.querySelector('.group-toggle');

    toggle.className = `group-toggle ${groupEnabled ? 'active' : ''}`;
    toggle.setAttribute('aria-checked', groupEnabled);

    updateGroupCount(groupId);
  }

  /**
   * Toggle group expanded/collapsed with smooth animation
   */
  function toggleGroupExpanded(groupEl) {
    const isExpanded = groupEl.classList.contains('expanded');
    const header = groupEl.querySelector('.group-header');
    const content = groupEl.querySelector('.group-content');

    if (isExpanded) {
      // Collapse
      content.style.maxHeight = content.scrollHeight + 'px';
      setTimeout(() => {
        content.style.maxHeight = '0';
      }, 10);
      groupEl.classList.remove('expanded');
      header.setAttribute('aria-expanded', 'false');
    } else {
      // Expand
      groupEl.classList.add('expanded');
      content.style.maxHeight = content.scrollHeight + 'px';
      header.setAttribute('aria-expanded', 'true');

      // Reset max-height after animation
      setTimeout(() => {
        content.style.maxHeight = '';
      }, 600);
    }
  }

  /**
   * Update group UI after changes
   */
  function updateGroupUI(groupId) {
    const groupEl = document.querySelector(`[data-group-id="${groupId}"]`);
    if (!groupEl) return;

    const group = GROUPS[groupId];

    group.tweaks.forEach(tweakId => {
      const checkbox = groupEl.querySelector(`#tweak-${tweakId}`);
      if (checkbox) {
        checkbox.checked = currentFlags[tweakId];
      }
    });

    updateGroupToggle(groupId);
    updateGroupCount(groupId);
  }

  /**
   * Toggle all tweaks with magical animation
   */
  function toggleAllTweaks() {
    isAllEnabled = !isAllEnabled;

    Object.keys(TWEAKS).forEach(tweakId => {
      currentFlags[tweakId] = isAllEnabled;
    });

    // Animate all groups
    Object.keys(GROUPS).forEach(groupId => {
      updateGroupUI(groupId);
    });

    updateEnableAllButton();
    debouncedSave(currentFlags);

    // Trigger celebration effect
    if (isAllEnabled) {
      createCelebrationEffect();
    }
  }

  /**
   * Create celebration effect when all tweaks are enabled
   */
  function createCelebrationEffect() {
    const particles = document.querySelector('.bg-particles');
    if (particles) {
      particles.style.animation = 'none';
      particles.offsetHeight; // Trigger reflow
      particles.style.animation = 'celebration 2s ease-out';
    }
  }

  /**
   * Export settings with version v1.2.5
   */
  function exportSettings() {
    const data = {
      version: '1.2.5-VISUAL-REMASTER',
      theme: currentTheme,
      settings: currentFlags,
      timestamp: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `youtube-enhancer-settings-v1.2.5-${currentTheme}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  /**
   * Import settings
   */
  function importSettings() {
    document.getElementById('importFile').click();
  }

  /**
   * Handle file import with theme support
   */
  function handleImport(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);

        if (data.settings && typeof data.settings === 'object') {
          const validSettings = {};
          Object.keys(TWEAKS).forEach(tweakId => {
            validSettings[tweakId] = Boolean(data.settings[tweakId]);
          });

          currentFlags = validSettings;

          // Import theme if available
          if (data.theme) {
            applyTheme(data.theme);
            localStorage.setItem('yte-theme', data.theme);
          }

          Object.keys(GROUPS).forEach(groupId => {
            updateGroupUI(groupId);
          });

          debouncedSave(currentFlags);
          showToast('🎉 Настройки и тема импортированы!');
        } else {
          alert('Неверный формат файла');
        }
      } catch (error) {
        alert('Неверный формат файла');
      }
    };
    reader.readAsText(file);

    event.target.value = '';
  }

  /**
   * Enhanced search with smooth animations
   */
  function handleSearch(query) {
    const groups = document.querySelectorAll('.group');
    const noResults = document.getElementById('noResults');
    let hasResults = false;

    if (!query.trim()) {
      groups.forEach(group => {
        group.hidden = false;
        group.style.animation = 'fadeIn 0.3s ease';
        const tweaks = group.querySelectorAll('.tweak-card');
        tweaks.forEach(tweak => {
          tweak.hidden = false;
          tweak.style.animation = 'fadeIn 0.3s ease';
          tweak.querySelectorAll('.highlight').forEach(el => {
            el.classList.remove('highlight');
          });
        });
      });
      noResults.hidden = true;
      return;
    }

    const searchLower = query.toLowerCase();

    groups.forEach((group, groupIndex) => {
      let groupHasResults = false;
      const tweaks = group.querySelectorAll('.tweak-card');

      tweaks.forEach((tweak, tweakIndex) => {
        const title = tweak.querySelector('.tweak-title');
        const desc = tweak.querySelector('.tweak-description');
        const titleText = title.textContent.toLowerCase();
        const descText = desc.textContent.toLowerCase();

        title.classList.remove('highlight');
        desc.classList.remove('highlight');

        if (titleText.includes(searchLower) || descText.includes(searchLower)) {
          tweak.hidden = false;
          tweak.style.animation = `fadeIn 0.3s ease ${tweakIndex * 0.1}s`;
          groupHasResults = true;
          hasResults = true;

          if (titleText.includes(searchLower)) {
            title.classList.add('highlight');
          }
          if (descText.includes(searchLower)) {
            desc.classList.add('highlight');
          }
        } else {
          tweak.hidden = true;
        }
      });

      if (groupHasResults) {
        group.hidden = false;
        group.style.animation = `slideInUp 0.4s ease ${groupIndex * 0.1}s`;
        if (!group.classList.contains('expanded')) {
          group.classList.add('expanded');
          group.querySelector('.group-header').setAttribute('aria-expanded', 'true');
        }
      } else {
        group.hidden = true;
      }
    });

    noResults.hidden = hasResults;
    if (!hasResults) {
      noResults.style.animation = 'bounceIn 0.5s ease';
    }
  }

  /**
   * Initialize the options page with themes and animations
   */
  async function init() {
    console.log('🎨 Initializing Visual Remaster v1.2.5...');

    initI18n();
    initThemes();
    await loadSettings();

    // Create groups with staggered animation
    const container = document.getElementById('groupsContainer');
    Object.values(GROUPS).forEach((group, index) => {
      const groupEl = createGroup(group);
      groupEl.style.animation = `slideInUp 0.5s ease ${index * 0.1}s`;
      container.appendChild(groupEl);
    });

    // Setup event listeners
    document.getElementById('enableAll').addEventListener('click', toggleAllTweaks);
    document.getElementById('export').addEventListener('click', exportSettings);
    document.getElementById('import').addEventListener('click', importSettings);
    document.getElementById('importFile').addEventListener('change', handleImport);

    // Setup enhanced search
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        handleSearch(e.target.value);
      }, 300);
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Ctrl/Cmd + K to focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
      }

      // Ctrl/Cmd + A to toggle all
      if ((e.ctrlKey || e.metaKey) && e.key === 'a' && !searchInput.matches(':focus')) {
        e.preventDefault();
        toggleAllTweaks();
      }
    });

    console.log('✨ Visual Remaster initialized successfully!');
  }

  // Add CSS animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes bounceIn {
      0% { opacity: 0; transform: scale(0.3); }
      50% { opacity: 1; transform: scale(1.05); }
      70% { transform: scale(0.9); }
      100% { opacity: 1; transform: scale(1); }
    }

    @keyframes celebration {
      0% { filter: hue-rotate(0deg) saturate(1); }
      25% { filter: hue-rotate(90deg) saturate(1.5); }
      50% { filter: hue-rotate(180deg) saturate(2); }
      75% { filter: hue-rotate(270deg) saturate(1.5); }
      100% { filter: hue-rotate(360deg) saturate(1); }
    }
  `;
  document.head.appendChild(style);

  // TWEAKS and GROUPS data v1.2.5 (same as v1.2.4)
  const GROUPS = {
    primaryMenu: {
      id: 'primaryMenu',
      titleKey: 'grpPrimaryMenu',
      tweaks: ['hideHome', 'hideYouButton', 'hideSubscriptionsMenuItem', 'hideSubscriptionsChannelsList', 'removeEmptySubscriptionsBlock', 'hideCollapseButton', 'hideShortsMenuItem', 'hideYouTubeMusicMenuItem', 'hideDownloads', 'hideYourVideos', 'hideNavigatorBlock']
    },
    personalNav: {
      id: 'personalNav', 
      titleKey: 'grpPersonalNav',
      tweaks: ['hideHistory', 'hidePlaylists', 'hideWatchLater', 'hideLiked', 'hideYourClips']
    },
    contentFiltering: {
      id: 'contentFiltering',
      titleKey: 'grpContentFiltering',
      tweaks: ['hideJams', 'hideAutoDubInfo']
    },
    interfaceElements: {
      id: 'interfaceElements',
      titleKey: 'grpInterfaceElements', 
      tweaks: ['hideCreateButton', 'hideSponsorshipElements']
    },
    moreFromYT: {
      id: 'moreFromYT',
      titleKey: 'grpMoreFromYT', 
      tweaks: ['hideYouTubeStudio', 'hideYouTubeKids', 'hideMoreFromYouTubeBlockWhenEmpty']
    },
    systemLinks: {
      id: 'systemLinks',
      titleKey: 'grpSystemLinks',
      tweaks: ['hideReportHistory', 'hideHelp', 'hideSendFeedback', 'hideGuidePrimarySecondaryLinks', 'removeCopyrightNode', 'hideSettings']
    }
  };

  const TWEAKS = {
    hideHome: { id: 'hideHome', titleKey: 'hideHome_title', descKey: 'hideHome_desc', defaultEnabled: false },
    hideYouButton: { id: 'hideYouButton', titleKey: 'hideYouButton_title', descKey: 'hideYouButton_desc', defaultEnabled: false },
    hideSubscriptionsMenuItem: { id: 'hideSubscriptionsMenuItem', titleKey: 'hideSubscriptionsMenuItem_title', descKey: 'hideSubscriptionsMenuItem_desc', defaultEnabled: false },
    hideSubscriptionsChannelsList: { id: 'hideSubscriptionsChannelsList', titleKey: 'hideSubscriptionsChannelsList_title', descKey: 'hideSubscriptionsChannelsList_desc', defaultEnabled: false },
    removeEmptySubscriptionsBlock: { id: 'removeEmptySubscriptionsBlock', titleKey: 'removeEmptySubscriptionsBlock_title', descKey: 'removeEmptySubscriptionsBlock_desc', defaultEnabled: false },
    hideCollapseButton: { id: 'hideCollapseButton', titleKey: 'hideCollapseButton_title', descKey: 'hideCollapseButton_desc', defaultEnabled: false },
    hideShortsMenuItem: { id: 'hideShortsMenuItem', titleKey: 'hideShortsMenuItem_title', descKey: 'hideShortsMenuItem_desc', defaultEnabled: false },
    hideYouTubeMusicMenuItem: { id: 'hideYouTubeMusicMenuItem', titleKey: 'hideYouTubeMusicMenuItem_title', descKey: 'hideYouTubeMusicMenuItem_desc', defaultEnabled: false },
    hideDownloads: { id: 'hideDownloads', titleKey: 'hideDownloads_title', descKey: 'hideDownloads_desc', defaultEnabled: false },
    hideYourVideos: { id: 'hideYourVideos', titleKey: 'hideYourVideos_title', descKey: 'hideYourVideos_desc', defaultEnabled: false },
    hideNavigatorBlock: { id: 'hideNavigatorBlock', titleKey: 'hideNavigatorBlock_title', descKey: 'hideNavigatorBlock_desc', defaultEnabled: false },
    hideHistory: { id: 'hideHistory', titleKey: 'hideHistory_title', descKey: 'hideHistory_desc', defaultEnabled: false },
    hidePlaylists: { id: 'hidePlaylists', titleKey: 'hidePlaylists_title', descKey: 'hidePlaylists_desc', defaultEnabled: false },
    hideWatchLater: { id: 'hideWatchLater', titleKey: 'hideWatchLater_title', descKey: 'hideWatchLater_desc', defaultEnabled: false },
    hideLiked: { id: 'hideLiked', titleKey: 'hideLiked_title', descKey: 'hideLiked_desc', defaultEnabled: false },
    hideYourClips: { id: 'hideYourClips', titleKey: 'hideYourClips_title', descKey: 'hideYourClips_desc', defaultEnabled: false },
    hideJams: { id: 'hideJams', titleKey: 'hideJams_title', descKey: 'hideJams_desc', defaultEnabled: false },
    hideAutoDubInfo: { id: 'hideAutoDubInfo', titleKey: 'hideAutoDubInfo_title', descKey: 'hideAutoDubInfo_desc', defaultEnabled: false },
    hideCreateButton: { id: 'hideCreateButton', titleKey: 'hideCreateButton_title', descKey: 'hideCreateButton_desc', defaultEnabled: false },
    hideSponsorshipElements: { id: 'hideSponsorshipElements', titleKey: 'hideSponsorshipElements_title', descKey: 'hideSponsorshipElements_desc', defaultEnabled: false },
    hideYouTubeStudio: { id: 'hideYouTubeStudio', titleKey: 'hideYouTubeStudio_title', descKey: 'hideYouTubeStudio_desc', defaultEnabled: false },
    hideYouTubeKids: { id: 'hideYouTubeKids', titleKey: 'hideYouTubeKids_title', descKey: 'hideYouTubeKids_desc', defaultEnabled: false },
    hideMoreFromYouTubeBlockWhenEmpty: { id: 'hideMoreFromYouTubeBlockWhenEmpty', titleKey: 'hideMoreFromYouTubeBlockWhenEmpty_title', descKey: 'hideMoreFromYouTubeBlockWhenEmpty_desc', defaultEnabled: false },
    hideReportHistory: { id: 'hideReportHistory', titleKey: 'hideReportHistory_title', descKey: 'hideReportHistory_desc', defaultEnabled: false },
    hideHelp: { id: 'hideHelp', titleKey: 'hideHelp_title', descKey: 'hideHelp_desc', defaultEnabled: false },
    hideSendFeedback: { id: 'hideSendFeedback', titleKey: 'hideSendFeedback_title', descKey: 'hideSendFeedback_desc', defaultEnabled: false },
    hideGuidePrimarySecondaryLinks: { id: 'hideGuidePrimarySecondaryLinks', titleKey: 'hideGuidePrimarySecondaryLinks_title', descKey: 'hideGuidePrimarySecondaryLinks_desc', defaultEnabled: false },
    removeCopyrightNode: { id: 'removeCopyrightNode', titleKey: 'removeCopyrightNode_title', descKey: 'removeCopyrightNode_desc', defaultEnabled: false },
    hideSettings: { id: 'hideSettings', titleKey: 'hideSettings_title', descKey: 'hideSettings_desc', defaultEnabled: false }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();