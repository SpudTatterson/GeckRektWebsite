const copyButton = document.getElementById('copy-description');
if (navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    try {
      await navigator.clipboard.writeText(document.getElementById('short-description').textContent);
      status.textContent = 'Description copied.';
      trackPressEvent('press_copy_description', { copy_result: 'success' });
    } catch (_) {
      status.textContent = 'Select the description above to copy it.';
      trackPressEvent('press_copy_description', { copy_result: 'failed' });
    }
  });
}

function trackPressEvent(name, details) {
  if (window.geckrektAnalytics) {
    window.geckrektAnalytics.event('event', name, Object.assign({
      page_path: '/press/',
      transport_type: 'beacon'
    }, details));
  }
}

document.addEventListener('click', (event) => {
  const link = event.target.closest && event.target.closest('a');
  if (!link || link.closest('#consent-banner')) return;
  const href = link.getAttribute('href') || '';
  if (!href) return;
  const section = link.closest('section[id], header, footer');
  const image = link.querySelector('img');
  const url = new URL(href, location.href);
  let name = 'press_link_click';
  if (href.startsWith('#')) name = 'press_section_click';
  else if (link.hasAttribute('download')) name = 'press_download_click';
  else if (url.hostname === 'drive.google.com') name = 'press_asset_click';
  else if (url.pathname.startsWith('/press/assets/')) name = 'press_preview_click';
  else if (url.protocol === 'mailto:') name = 'press_contact_click';
  trackPressEvent(name, {
    link_text: (link.textContent.trim() || (image && image.alt) || url.pathname).replace(/\s+/g, ' ').slice(0, 100),
    link_url: url.protocol === 'mailto:' ? 'mailto:' : url.origin + url.pathname + url.hash,
    section: section ? section.id || section.tagName.toLowerCase() : 'hero'
  });
});

document.querySelectorAll('video').forEach((video) => {
  const milestones = new Set();
  function trackVideo(name, details) {
    const source = video.querySelector('source');
    trackPressEvent(name, Object.assign({
      video_title: video.getAttribute('aria-label'),
      video_url: source ? source.getAttribute('src') : '',
      video_current_time: Math.round(video.currentTime)
    }, details));
  }
  video.addEventListener('play', () => trackVideo('press_video_play'));
  video.addEventListener('pause', () => {
    if (!video.ended) trackVideo('press_video_pause');
  });
  video.addEventListener('ended', () => trackVideo('press_video_complete'));
  video.addEventListener('timeupdate', () => {
    if (!window.__geckAnalyticsLoaded || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const percent = video.currentTime / video.duration * 100;
    [25, 50, 75].forEach((milestone) => {
      if (percent >= milestone && !milestones.has(milestone)) {
        milestones.add(milestone);
        trackVideo('press_video_progress', { video_percent: milestone });
      }
    });
  });
});
