/**
 * YouTube Enhancer Content Script - VISUAL REMASTER v1.2.5 (LASER-FIXED v1.2.4)
 */

(() => {
  'use strict';

  const {
    $all,
    hideEntryByHref,
    hideEntryByText,
    hideSubscriptionsChannelsList,
    removeEmptySectionIfNoVisibleEntries,
    hideSectionByTitle,
    hideEmptySections,
    hideJams,
    hideCreateButton,
    hideAutoDubInfo,
    hideSponsorshipElements,
    findSectionByAnyEndpoint,
    deferApply
  } = window.YTEHelpers;
  const { GROUPS, TWEAKS } = window.YTETweaks;

  const FLAG_CACHE_KEY = 'yte_cached_flags_v1';

  function normalizeFlags(rawFlags = {}) {
    const flags = {};
    Object.keys(TWEAKS).forEach(tweakId => {
      if (Object.prototype.hasOwnProperty.call(rawFlags, tweakId)) {
        flags[tweakId] = !!rawFlags[tweakId];
      } else {
        flags[tweakId] = TWEAKS[tweakId].defaultEnabled;
      }
    });
    return flags;
  }

  function loadCachedFlagsSync() {
    try {
      const raw = localStorage.getItem(FLAG_CACHE_KEY);
      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return normalizeFlags(parsed);
      }
    } catch (error) {
      console.warn('YTE: Failed to read cached flags, ignoring cache.', error);
    }
    return null;
  }

  function saveCachedFlagsSync(flags) {
    try {
      localStorage.setItem(FLAG_CACHE_KEY, JSON.stringify(flags));
    } catch (error) {
      console.warn('YTE: Failed to cache flags locally.', error);
    }
  }

  const cachedFlagsFromStorage = loadCachedFlagsSync();
  let cachedFlags = cachedFlagsFromStorage ? { ...cachedFlagsFromStorage } : {};
  let isApplying = false;
  let flagsReadyPromise = null;

  async function loadFlags() {
    try {
      let result = await chrome.storage.local.get(null);
      if (!result || Object.keys(result).length === 0) {
        result = await chrome.storage.sync.get(null);
      }

      const flags = normalizeFlags(result);
      saveCachedFlagsSync(flags);

      return flags;
    } catch (error) {
      console.warn('YTE: Error loading flags, using defaults:', error);
      const flags = normalizeFlags();
      saveCachedFlagsSync(flags);
      return flags;
    }
  }

  function applyFlagsToHtml(flags) {
    const html = document.documentElement;
    Object.keys(TWEAKS).forEach(tweakId => {
      const attrName = `data-yte-${tweakId.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
      html.setAttribute(attrName, flags[tweakId] ? '1' : '0');
    });
  }

  if (cachedFlagsFromStorage) {
    applyFlagsToHtml(cachedFlags);
  }

  flagsReadyPromise = loadFlags().then(flags => {
    cachedFlags = { ...flags };
    applyFlagsToHtml(flags);
    return flags;
  });

  function applyTweak(tweakId, enabled) {
    if (!enabled) return;

    try {
      console.log(`YTE v1.2.5: Applying tweak ${tweakId}...`);

      switch (tweakId) {
        case 'hideHome':
          hideEntryByHref(['/'], false, ['Главная', 'Home']);
          hideEntryByText(['Главная', 'Home'], false);
          break;

        case 'hideYouButton':
          hideEntryByHref(['/feed/you'], true, ['Вы', 'You']);
          hideEntryByText(['Вы', 'You'], true);
          break;

        case 'hideSubscriptionsMenuItem':
          hideEntryByHref(['/feed/subscriptions'], false, ['Подписки', 'Subscriptions']);
          hideEntryByText(['Подписки', 'Subscriptions'], false);
          break;

        case 'hideSubscriptionsChannelsList':
          hideSubscriptionsChannelsList(); // LASER-FIXED v1.2.4!
          break;

        case 'removeEmptySubscriptionsBlock':
          removeEmptySectionIfNoVisibleEntries('/feed/channels');
          break;

        case 'hideCollapseButton':
          hideEntryByText(['Collapse', 'Свернуть', 'Развернуть'], false);
          break;

        case 'hideShortsMenuItem':
          hideEntryByText(['Shorts'], false);
          hideEntryByHref(['/shorts'], false, ['Shorts']);
          break;

        case 'hideYouTubeMusicMenuItem':
          hideEntryByHref(['https://music.youtube.com'], false);
          hideEntryByText(['YouTube Music'], false);
          break;

        case 'hideDownloads':
          hideEntryByHref(['/feed/downloads'], false, ['Downloads', 'Загрузки']);
          hideEntryByText(['Downloads', 'Загрузки'], false);
          break;

        case 'hideYourVideos':
          hideEntryByHref(['/feed/library'], false, ['Your videos', 'Ваши видео']);
          hideEntryByText(['Your videos', 'Ваши видео'], false);
          break;

        case 'hideNavigatorBlock':
          const navigatorSection = findSectionByAnyEndpoint([
            '/feed/storefront', '/gaming', '/feed/courses_destination', '/playables'
          ]);
          if (navigatorSection) {
            navigatorSection.setAttribute('data-yte-hidden', '1');
          }
          hideSectionByTitle(['Навигатор', 'Explore', 'Browse']);
          break;

        case 'hideHistory':
          hideEntryByHref(['/feed/history'], false, ['History', 'История']);
          hideEntryByText(['History', 'История'], false);
          break;

        case 'hidePlaylists':
          hideEntryByHref(['/feed/playlists'], false, ['Playlists', 'Плейлисты']);
          hideEntryByText(['Playlists', 'Плейлисты'], false);
          break;

        case 'hideWatchLater':
          hideEntryByHref(['/playlist?list=WL'], false, ['Watch Later', 'Посмотреть позже']);
          hideEntryByText(['Watch Later', 'Посмотреть позже'], false);
          break;

        case 'hideLiked':
          hideEntryByHref(['/playlist?list=LL'], false, ['Liked videos', 'Понравившиеся']);
          hideEntryByText(['Liked videos', 'Понравившиеся'], false);
          break;

        case 'hideYourClips':
          hideEntryByHref(['/feed/clips'], false, ['Your clips', 'Ваши клипы']);
          hideEntryByText(['Your clips', 'Ваши клипы'], false);
          break;

        case 'hideYouTubeStudio':
          hideEntryByHref(['https://studio.youtube.com'], false);
          hideEntryByText(['YouTube Studio'], false);
          break;

        case 'hideYouTubeKids':
          hideEntryByHref(['https://www.youtubekids.com'], false);
          hideEntryByText(['YouTube Kids'], false);
          break;

        case 'hideMoreFromYouTubeBlockWhenEmpty':
          hideSectionByTitle(['More from YouTube', 'Другие возможности']);
          setTimeout(() => hideEmptySections(), 100);
          break;

        case 'hideReportHistory':
          hideEntryByHref(
            ['/reporthistory'],
            false,
            ['Report history', 'Complaints', 'История жалоб', 'Жалобы']
          );
          hideEntryByText(['Report history', 'Complaints', 'История жалоб', 'Жалобы'], false);
          break;

        case 'hideHelp':
          hideEntryByHref(['/help'], false, ['Help', 'Справка']);
          hideEntryByText(['Help', 'Справка'], false);
          break;

        case 'hideSendFeedback':
          hideEntryByHref(['/feedback'], false, ['Send feedback', 'Отправить отзыв']);
          hideEntryByText(['Send feedback', 'Отправить отзыв'], false);
          break;

        case 'hideGuidePrimarySecondaryLinks':
          const primaryLinks = document.querySelector('#guide-links-primary');
          const secondaryLinks = document.querySelector('#guide-links-secondary');
          if (primaryLinks) primaryLinks.setAttribute('data-yte-hidden', '1');
          if (secondaryLinks) secondaryLinks.setAttribute('data-yte-hidden', '1');
          break;

        case 'removeCopyrightNode':
          const copyright = document.querySelector('#copyright');
          if (copyright) copyright.remove();
          break;

        case 'hideSettings':
          hideEntryByHref(['/account'], false, ['Settings', 'Настройки']);
          hideEntryByText(['Settings', 'Настройки'], false);
          break;

        case 'hideJams':
          hideJams();
          break;

        case 'hideCreateButton':
          hideCreateButton();
          break;

        case 'hideAutoDubInfo':
          hideAutoDubInfo();
          break;

        case 'hideSponsorshipElements':
          hideSponsorshipElements();
          break;
      }

      console.log(`YTE v1.2.5: ✅ Applied tweak ${tweakId}`);
    } catch (error) {
      console.warn(`YTE v1.2.5: Error applying tweak ${tweakId}:`, error);
    }
  }

  async function applyAll(flags = null) {
    if (isApplying) return;
    isApplying = true;

    try {
      console.log('🎨 YTE v1.2.5 VISUAL REMASTER: Applying tweaks...');

      if (!flags) {
        if (!flagsReadyPromise) {
          flagsReadyPromise = loadFlags().then(latestFlags => {
            cachedFlags = { ...latestFlags };
            applyFlagsToHtml(latestFlags);
            return latestFlags;
          });
        }

        flags = await flagsReadyPromise;
      }

      cachedFlags = { ...flags };
      applyFlagsToHtml(flags);

      Object.keys(TWEAKS).forEach(tweakId => {
        if (flags[tweakId]) {
          applyTweak(tweakId, true);
        }
      });

      setTimeout(() => {
        hideEmptySections();
        if (flags['hideSubscriptionsChannelsList']) {
          hideEntryByText(['Collapse', 'Свернуть'], false);
        }
      }, 50);

      console.log('🎨 YTE v1.2.5: ✨ All tweaks applied with LASER precision!');
    } catch (error) {
      console.warn('YTE v1.2.5: Error in applyAll:', error);
    } finally {
      isApplying = false;
    }
  }

  function setupSPAListeners() {
    window.addEventListener('yt-navigate-finish', () => {
      deferApply(() => applyAll(cachedFlags), 'navigate', 300);
    });

    const observer = new MutationObserver(() => {
      deferApply(() => applyAll(cachedFlags), 'mutation', 200);
    });

    const ytdApp = document.querySelector('ytd-app');
    if (ytdApp) {
      observer.observe(ytdApp, { childList: true, subtree: true });
    }
  }

  function setupStorageListener() {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'sync' || areaName === 'local') {
        const hasRelevantChanges = Object.keys(changes).some(key => TWEAKS[key]);
        if (hasRelevantChanges) {
          deferApply(async () => {
            const newFlags = await loadFlags();
            flagsReadyPromise = Promise.resolve(newFlags);
            await applyAll(newFlags);
          }, 'storage', 100);
        }
      }
    });
  }

  async function init() {
    try {
      console.log('🎨 YTE v1.2.5 VISUAL REMASTER: Initializing...');

      await applyAll();
      setupSPAListeners();
      setupStorageListener();

      console.log('🎨 YTE v1.2.5: Extension initialized successfully!');
    } catch (error) {
      console.error('YTE v1.2.5: Initialization failed:', error);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
