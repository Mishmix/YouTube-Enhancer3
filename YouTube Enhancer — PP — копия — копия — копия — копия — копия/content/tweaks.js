/**
 * YouTube Enhancer Tweaks Configuration - VISUAL REMASTER v1.2.5
 */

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

if (typeof window !== 'undefined') {
  window.YTETweaks = { GROUPS, TWEAKS };
}