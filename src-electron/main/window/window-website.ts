import type { JwSiteParams, NavigateWebsiteAction } from 'src/types';

import {
  type BrowserWindow,
  systemPreferences,
  type Video,
  type WebContents,
} from 'electron';
import { HD_RESOLUTION, PLATFORM } from 'src-electron/constants';
import {
  captureElectronError,
  isTrustedNavigationTarget,
} from 'src-electron/main/utils';
import {
  createWindow,
  logToWindow,
  sendToWindow,
} from 'src-electron/main/window/window-base';
import { mainWindowInfo } from 'src-electron/main/window/window-main';
import {
  CHROMIUM_NETWORK_ERROR_CODES,
  isChromiumNetworkError,
  isLoadReplaced,
  isLoadWithoutPage,
} from 'src/shared/network-errors';
import { log } from 'src/shared/vanilla';

export const websiteWindowInfo = {
  websiteWindow: null as BrowserWindow | null,
};

/**
 * Creates the website window
 */
export function createWebsiteWindow(websiteParams?: JwSiteParams) {
  // If the window is already open, just focus it
  if (
    websiteWindowInfo.websiteWindow &&
    !websiteWindowInfo.websiteWindow.isDestroyed()
  ) {
    websiteWindowInfo.websiteWindow.show();
    return;
  }

  void askForMediaAccess();

  // Create the browser window
  websiteWindowInfo.websiteWindow = createWindow(
    'website',
    {
      alwaysOnTop: true,
      height: HD_RESOLUTION[1],
      show: true,
      title: 'Website Stream',
      useContentSize: PLATFORM !== 'darwin',
      width: HD_RESOLUTION[0],
    },
    websiteParams,
  );

  websiteWindowInfo.websiteWindow?.center();

  // A page the website window couldn't load for want of a network (no
  // internet, a DNS that doesn't answer: MMM-V2-3P7) leaves it blank, on the
  // first load as on a link or a refresh: the main window says so.
  websiteWindowInfo.websiteWindow?.webContents.on(
    'did-fail-load',
    (_event, _errorCode, errorDescription, validatedURL, isMainFrame) => {
      if (!isMainFrame || !CHROMIUM_NETWORK_ERROR_CODES.has(errorDescription))
        return;
      log(
        `[createWebsiteWindow] ${validatedURL} couldn't load: ${errorDescription}`,
        'electronWindow',
        'warn',
      );
      sendToWindow(mainWindowInfo.mainWindow, 'websiteLoadFailed');
    },
  );

  websiteWindowInfo.websiteWindow?.webContents.on('did-finish-load', () => {
    const isJwStream = websiteParams?.site === 'stream';
    if (isJwStream) return;

    const webContents = websiteWindowInfo.websiteWindow?.webContents;
    if (!webContents) return;
    void injectCursorIndicator(webContents);
  });

  websiteWindowInfo.websiteWindow?.webContents
    .setVisualZoomLevelLimits(1, 5)
    .catch((error: unknown) => {
      captureElectronError(error, {
        contexts: {
          fn: { name: 'createWebsiteWindow.setVisualZoomLevelLimits' },
        },
      });
    });
  websiteWindowInfo.websiteWindow?.webContents.on(
    'enter-html-full-screen',
    () => {
      websiteWindowInfo.websiteWindow?.setFullScreen(true);
    },
  );
  websiteWindowInfo.websiteWindow?.webContents.on(
    'leave-html-full-screen',
    () => {
      websiteWindowInfo.websiteWindow?.setFullScreen(false);
    },
  );
  websiteWindowInfo.websiteWindow?.webContents.on(
    'zoom-changed',
    (_, direction) => {
      zoomWebsiteWindow(direction);
    },
  );

  // Prevent popups from opening new windows; only navigate the existing
  // website window for popups targeting a trusted domain, since this
  // handler overrides the app-wide trust check registered in security.ts.
  websiteWindowInfo.websiteWindow?.webContents.setWindowOpenHandler(
    (details) => {
      if (isTrustedNavigationTarget(details.url)) {
        websiteWindowInfo.websiteWindow
          ?.loadURL(details.url)
          .catch((error: unknown) => {
            // did-fail-load above tells the user.
            if (isChromiumNetworkError(error)) return;
            // The site's login link sends the window on to another page
            // before it has loaded itself (MMM-V2-3QM).
            if (isLoadReplaced(error)) return;
            // The link was a file, like a publication to download: the page
            // stays as it was and Electron downloads the file, but loadURL
            // calls it a failure (MMM-V2-3PV).
            if (isLoadWithoutPage(error)) {
              log(
                "[createWebsiteWindow] The link didn't open a page, most likely a download",
                'electronWindow',
                'log',
                details.url,
              );
              return;
            }
            captureElectronError(error, {
              contexts: {
                fn: { name: 'createWebsiteWindow.setWindowOpenHandler' },
              },
            });
          });
      } else {
        logToWindow(
          mainWindowInfo.mainWindow,
          'Blocked website window popup to:',
          details.url,
          'warn',
        );
      }
      return { action: 'deny' };
    },
  );

  if (PLATFORM === 'darwin') {
    const websiteWindowSize = websiteWindowInfo.websiteWindow?.getSize();
    const websiteWindowContentSize =
      websiteWindowInfo.websiteWindow?.getContentSize();
    if (!websiteWindowSize || !websiteWindowContentSize) return;
    const websiteWindowHeight = websiteWindowSize[1] ?? 0;
    const websiteWindowContentHeight = websiteWindowContentSize[1] ?? 0;
    websiteWindowInfo.websiteWindow?.setAspectRatio(16 / 9, {
      height: websiteWindowHeight - websiteWindowContentHeight,
      width: 0,
    });
  } else {
    setAspectRatio();
    websiteWindowInfo.websiteWindow?.on('resize', setAspectRatio);
  }

  const video: Video = {
    id: websiteWindowInfo.websiteWindow?.getMediaSourceId(),
    name: websiteWindowInfo.websiteWindow?.getTitle(),
  };

  mainWindowInfo.mainWindow?.webContents.session.setDisplayMediaRequestHandler(
    (_, callback) => {
      callback({ video });
    },
  );

  websiteWindowInfo.websiteWindow?.on('close', () => {
    websiteWindowInfo.websiteWindow?.webContents.setZoomFactor(1);
    sendToWindow(mainWindowInfo.mainWindow, 'websiteWindowClosed');
  });
  websiteWindowInfo.websiteWindow?.on('closed', () => {
    websiteWindowInfo.websiteWindow = null;
  });
}

const cursorIndicatorCss = `
        html, body {
          cursor: none !important;
        }

        .cursor {
          position: fixed;
          border-radius: 50%;
          pointer-events: none;
          left: -100px;
          top: 50%;
          background-color: transparent;
          z-index: 10000;
          border: 10px solid rgba(0, 123, 255, 0.8);
          height: 100px;
          width: 100px;
          box-sizing: border-box;
          opacity: 1;
          transition: transform 0.2s ease-out, background-color 0.2s ease-out, border-color 0.2s ease-out, opacity 0.35s ease-out;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: bold;
          color: white;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }
        .cursor-hidden {
          opacity: 0;
        }
        .cursor-left {
          border-color: rgba(40, 167, 69, 0.8);
          background-color: rgba(40, 167, 69, 0.3);
        }
        .cursor-right {
          border-color: rgba(255, 165, 0, 0.8);
          background-color: rgba(255, 165, 0, 0.3);
        }
        .cursor-double {
          border-color: rgba(128, 0, 128, 0.8);
          background-color: rgba(128, 0, 128, 0.3);
        }
        .cursor-clicked {
          transform: scale(1.2);
        }
        .cursor-pulse {
          animation: pulse 1s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }`;

const cursorIndicatorScript = `
        if (!document.querySelector('.cursor')) {
        const cursor = document.createElement('div');
        cursor.className = 'cursor cursor-pulse';
        document.body.appendChild(cursor);
        
        let clickTimeout;
        let inactivityTimeout;
        const INACTIVITY_TIMEOUT = 3000;
        
        const showCursor = () => {
          cursor.classList.remove('cursor-hidden');
          clearTimeout(inactivityTimeout);
          inactivityTimeout = setTimeout(() => {
            cursor.classList.add('cursor-hidden');
          }, INACTIVITY_TIMEOUT);
        };
        
        const onMouseMove = (e) => {
          cursor.style.left = (e.clientX - 50) + 'px';
          cursor.style.top = (e.clientY - 50) + 'px';
          showCursor();
        };
        
        const clearClick = () => {
          cursor.classList.remove('cursor-left', 'cursor-right', 'cursor-double', 'cursor-clicked');
          cursor.innerHTML = '';
          clearTimeout(clickTimeout);
        };
        
        const onMouseDown = (e) => {
          clearClick();
          showCursor();
          cursor.classList.add('cursor-clicked');
          if (e.button === 0) {
            cursor.classList.add('cursor-left');
          } else if (e.button === 2) {
            cursor.classList.add('cursor-right');
          }
        };
        
        const onMouseUp = () => {
          clickTimeout = setTimeout(clearClick, 500);
        };
        
        const onDblClick = () => {
          clearClick();
          showCursor();
          cursor.classList.add('cursor-clicked', 'cursor-double');
          clickTimeout = setTimeout(clearClick, 1000);
        };
        
        document.body.addEventListener('mousemove', onMouseMove, { passive: true });
        document.body.addEventListener('mousedown', onMouseDown, { passive: true });
        document.body.addEventListener('mouseup', onMouseUp, { passive: true });
        document.body.addEventListener('dblclick', onDblClick, { passive: true });
        document.body.addEventListener('contextmenu', (e) => e.preventDefault());
        showCursor();
        }`;

export const injectCursorIndicator = async (webContents: WebContents) => {
  try {
    await webContents.insertCSS(cursorIndicatorCss);
    await webContents.executeJavaScript(cursorIndicatorScript);
  } catch (e) {
    captureElectronError(e, {
      contexts: { fn: { name: 'injectCursorIndicator' } },
    });
  }
};

/**
 * Asks for media access for the camera and microphone
 */
export const askForMediaAccess = async () => {
  if (PLATFORM !== 'darwin') return;
  const types = ['camera', 'microphone'] as const;

  for (const type of types) {
    try {
      const access = systemPreferences.getMediaAccessStatus(type);
      if (access !== 'granted') {
        logToWindow(
          mainWindowInfo.mainWindow,
          `No ${type} access`,
          access,
          'error',
        );
        const result = await systemPreferences.askForMediaAccess(type); // NOSONAR: sequential - one OS permission prompt at a time
        logToWindow(
          mainWindowInfo.mainWindow,
          `${type} result:`,
          result,
          'debug',
        );
      }
    } catch (e) {
      captureElectronError(e, {
        contexts: { fn: { name: 'askForMediaAccess' } },
      });
    }
  }
};

export const zoomWebsiteWindow = (direction: 'in' | 'out') => {
  if (!websiteWindowInfo.websiteWindow) return;
  try {
    const currentZoom =
      websiteWindowInfo.websiteWindow.webContents.getZoomFactor();
    if (direction === 'in') {
      websiteWindowInfo.websiteWindow.webContents.setZoomFactor(
        Math.min(currentZoom + 0.2, 5),
      );
    } else if (direction === 'out') {
      websiteWindowInfo.websiteWindow.webContents.zoomFactor = Math.max(
        0.1,
        currentZoom - 0.2,
      );
    }
  } catch (e) {
    captureElectronError(e, {
      contexts: { fn: { name: 'zoomWebsiteWindow' } },
    });
  }
};

export const navigateWebsiteWindow = (action: NavigateWebsiteAction) => {
  if (!websiteWindowInfo.websiteWindow) return;
  if (action === 'back') {
    websiteWindowInfo.websiteWindow.webContents.navigationHistory.goBack();
  } else if (action === 'forward') {
    websiteWindowInfo.websiteWindow.webContents.navigationHistory.goForward();
  } else if (action === 'refresh') {
    websiteWindowInfo.websiteWindow.webContents.reload();
  }
};

const setAspectRatio = () => {
  if (!websiteWindowInfo.websiteWindow) return;

  // Compute the new aspect ratio that, when the frame is removed, results in a 16:9 aspect ratio for the content
  const size = websiteWindowInfo.websiteWindow.getSize();
  const sizeWidth = size[0] ?? 0;
  const sizeHeight = size[1] ?? 0;
  if (!sizeWidth || !sizeHeight) return;
  const contentSize = websiteWindowInfo.websiteWindow.getContentSize();
  const contentSizeWidth = contentSize[0] ?? 0;
  const contentSizeHeight = contentSize[1] ?? 0;
  if (!contentSizeWidth) return;
  const frameSize = [
    sizeWidth - contentSizeWidth,
    sizeHeight - contentSizeHeight,
  ];
  const frameSizeWidth = frameSize[0] ?? 0;
  const frameSizeHeight = frameSize[1] ?? 0;
  if (!frameSizeWidth || !frameSizeHeight) return;
  const aspectRatio = 16 / 9;
  const newAspectRatio =
    (contentSizeWidth + frameSizeWidth) /
    (contentSizeWidth / aspectRatio + frameSizeHeight);
  websiteWindowInfo.websiteWindow?.setAspectRatio(newAspectRatio);
};
