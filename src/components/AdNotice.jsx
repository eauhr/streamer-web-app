import { useState } from 'react';

const STORAGE_KEY = 'teev_ad_notice_seen';
const FIREFOX_ADDON_URL = 'https://addons.mozilla.org/en-US/firefox/addon/ublock-origin/';
const CHROME_EXTENSION_URL = 'https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh';

function readNoticeState() {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

export default function AdNotice() {
  const [open, setOpen] = useState(readNoticeState);
  if (!open) return null;

  const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isFirefox = /firefox/i.test(userAgent);
  const isMobile = /android|iphone|ipad|ipod/i.test(userAgent);
  const extensionUrl = isFirefox ? FIREFOX_ADDON_URL : CHROME_EXTENSION_URL;
  const extensionName = isFirefox ? 'uBlock Origin' : 'uBlock Origin Lite';

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // The notice still closes for this visit if storage is unavailable.
    }
    setOpen(false);
  };

  return (
    <aside
      aria-label="Third-party player ad notice"
      className="fixed right-4 top-20 z-50 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-white/10 bg-[#151515] p-4 text-sm text-white shadow-2xl"
    >
      <p className="font-semibold">Third-party players may show ads</p>
      <p className="mt-1 leading-relaxed text-[#A1A1AA]">
        TeeV doesn’t control their ads or pop-ups. An ad blocker can reduce them, but it can’t guarantee removing every ad.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          href={extensionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teev-lime underline decoration-teev-lime/50 underline-offset-4 hover:decoration-teev-lime"
        >
          Get {extensionName}
        </a>
        <button type="button" onClick={dismiss} className="text-[#A1A1AA] hover:text-white">
          Got it
        </button>
      </div>
      {isMobile && !isFirefox && (
        <p className="mt-2 text-xs text-[#777]">Chrome extensions are available on desktop Chrome; mobile browser support varies.</p>
      )}
    </aside>
  );
}
