/**
 * YouTube Enhancer DOM Helper Functions - LASER-FIXED v1.2.4 (FOR v1.2.5 VISUAL REMASTER)
 */

function $all(selector, root = document) {
  return root.querySelectorAll(selector);
}

function closestEntry(el) {
  return el.closest('ytd-guide-entry-renderer, ytd-guide-collapsible-section-entry-renderer, tp-yt-paper-item');
}

function hideEntryByHref(patterns, allowHeaders = false, textMatches = []) {
  patterns.forEach(pattern => {
    const links = $all(`a.yt-simple-endpoint[href^="${pattern}"], a.yt-simple-endpoint[href="${pattern}"]`);
    links.forEach(link => {
      const entry = link.closest('ytd-guide-entry-renderer');
      if (entry) {
        const isCorrectEntry = textMatches.length === 0 || textMatches.some(text => {
          const titleElement = entry.querySelector('yt-formatted-string.title');
          return titleElement && titleElement.textContent.trim() === text;
        });

        if (isCorrectEntry && (allowHeaders || !entry.hasAttribute('is-header'))) {
          entry.setAttribute('data-yte-hidden', '1');
          console.log(`YTE: Hidden entry with href="${pattern}"`);
        }
      }
    });
  });
}

function hideEntryByText(texts, allowHeaders = false) {
  texts.forEach(text => {
    const textElements = $all('yt-formatted-string.title');
    textElements.forEach(el => {
      if (el.textContent.trim() === text) {
        const entry = el.closest('ytd-guide-entry-renderer');
        if (entry) {
          if (allowHeaders || !entry.hasAttribute('is-header')) {
            entry.setAttribute('data-yte-hidden', '1');
            console.log(`YTE: Hidden entry with text="${text}"`);
          }
        }
      }
    });
  });
}

/**
 * LASER-FIXED v1.2.4: Hide subscriptions channels list ONLY
 */
function hideSubscriptionsChannelsList() {
  console.log('YTE v1.2.4: LASER precision subscriptions targeting...');

  const subscriptionHeaders = $all('ytd-guide-entry-renderer[is-header] a[href="/feed/channels"]');

  subscriptionHeaders.forEach(headerLink => {
    const headerEntry = headerLink.closest('ytd-guide-entry-renderer[is-header]');
    if (!headerEntry) return;

    const parentSection = headerEntry.closest('ytd-guide-section-renderer');
    if (!parentSection) return;

    const allEntriesInSection = parentSection.querySelectorAll('ytd-guide-entry-renderer:not([is-header])');

    allEntriesInSection.forEach(entry => {
      const link = entry.querySelector('a.yt-simple-endpoint');
      if (!link || !link.href) return;

      const isChannel = link.href.includes('/@') || link.href.includes('/channel/');

      const isPersonalNav = 
        link.href.includes('/feed/history') ||
        link.href.includes('/feed/library') ||
        link.href.includes('/feed/playlists') ||
        link.href.includes('/playlist?list=') ||
        link.href.includes('/feed/clips') ||
        link.href.includes('/feed/subscriptions') ||
        link.href.includes('/feed/you');

      const isSystemLink =
        link.href.includes('/account') ||
        link.href.includes('/help') ||
        link.href.includes('/feedback') ||
        link.href.includes('/reporthistory');

      if (isChannel && !isPersonalNav && !isSystemLink) {
        entry.setAttribute('data-yte-hidden', '1');
        console.log(`YTE v1.2.4: ✅ HIDDEN channel: ${link.href}`);
      } else if (isPersonalNav) {
        console.log(`YTE v1.2.4: 🛡️ PROTECTED personal nav: ${link.href}`);
      }
    });
  });

  console.log('YTE v1.2.4: ✨ LASER precision complete!');
}

function removeEmptySectionIfNoVisibleEntries(sectionHeaderHref) {
  const headerLink = document.querySelector(`a[href="${sectionHeaderHref}"]`);
  if (headerLink) {
    const section = headerLink.closest('ytd-guide-collapsible-section-entry-renderer');
    if (section) {
      const visibleEntries = section.querySelectorAll('#section-items ytd-guide-entry-renderer:not([data-yte-hidden="1"])');
      if (visibleEntries.length === 0) {
        section.setAttribute('data-yte-hidden', '1');
        console.log('YTE: Hidden empty subscription section');
      }
    }
  }
}

function hideSectionByTitle(sectionTitles) {
  sectionTitles.forEach(title => {
    const sectionHeaders = $all('ytd-guide-section-renderer h3 yt-formatted-string');
    sectionHeaders.forEach(header => {
      if (header.textContent.trim() === title || header.textContent.includes(title)) {
        const section = header.closest('ytd-guide-section-renderer');
        if (section) {
          section.setAttribute('data-yte-hidden', '1');
          console.log(`YTE: Hidden section with title="${title}"`);
        }
      }
    });
  });
}

function hideEmptySections() {
  const sections = $all('ytd-guide-section-renderer');
  sections.forEach(section => {
    const entries = section.querySelectorAll('ytd-guide-entry-renderer');
    const visibleEntries = section.querySelectorAll('ytd-guide-entry-renderer:not([data-yte-hidden="1"])');

    if (entries.length > 0 && visibleEntries.length === 0) {
      section.setAttribute('data-yte-hidden', '1');
    }
  });
}

function hideJams() {
  console.log('YTE: Looking for Jams with surgical precision...');

  const badges = $all('.yt-badge-shape__text');
  badges.forEach(badge => {
    const badgeText = badge.textContent.trim();
    if (badgeText === 'Джем' || badgeText === 'Jam') {
      const richItem = badge.closest('ytd-rich-item-renderer');
      if (richItem) {
        richItem.setAttribute('data-yte-hidden', '1');
        console.log(`YTE: Hidden jam with badge "${badgeText}"`);
      }
    }
  });
}

function hideCreateButton() {
  const createButtons = $all('button[aria-label*="Создать"], button[aria-label*="Create"]');
  createButtons.forEach(button => {
    button.setAttribute('data-yte-hidden', '1');
    console.log('YTE: Hidden Create button');
  });
}

function hideAutoDubInfo() {
  if (!window.location.pathname.includes('/watch')) return;

  const autoDubSections = $all('how-this-was-made-section-view-model');
  autoDubSections.forEach(section => {
    const text = section.textContent;
    if (text.includes('Автодубляж') || text.includes('Auto-dub')) {
      section.setAttribute('data-yte-hidden', '1');
      console.log('YTE: Hidden auto-dub info');
    }
  });
}

function hideSponsorshipElements() {
  const sponsorButtons = $all('button[aria-label*="спонсор"], button[aria-label*="sponsor"]');
  sponsorButtons.forEach(button => {
    button.setAttribute('data-yte-hidden', '1');
  });
}

function findSectionByAnyEndpoint(endpoints) {
  for (const endpoint of endpoints) {
    const link = document.querySelector(`a[href^="${endpoint}"], a[href="${endpoint}"]`);
    if (link) {
      const section = link.closest('ytd-guide-section-renderer');
      if (section) return section;
    }
  }
  return null;
}

const deferApply = (() => {
  const timeouts = new Map();

  return function(fn, key, delay = 200) {
    if (timeouts.has(key)) {
      clearTimeout(timeouts.get(key));
    }

    timeouts.set(key, setTimeout(() => {
      fn();
      timeouts.delete(key);
    }, delay));
  };
})();

if (typeof window !== 'undefined') {
  window.YTEHelpers = {
    $all,
    closestEntry,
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
  };
}