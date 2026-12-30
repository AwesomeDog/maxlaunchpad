import { app, BrowserWindow, screen } from 'electron';
import fs from 'fs';
import path from 'path';

import { APP_NAME } from '../shared/constants';
import { IPC_CHANNELS } from '../shared/ipcChannels';
import { loadSettings } from './configStore';
import { APP_CONFIG_DIR, ensureDir } from './paths';

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;

let mainWindow: BrowserWindow | null = null;
let isLockWindowCenter = false;
let isDragDropMode = false;
let isAutoHideOnBlur = true;

// Cache for screen position calculation optimization
let lastDisplayId: number | null = null;
let lastPosition: { x: number; y: number } | null = null;

// Machine-local state, kept separate from user-editable settings.yaml
const LOCAL_STATE_PATH = path.join(APP_CONFIG_DIR, 'local-state.json');
type LocalState = { window?: { x: number; y: number } };
let savedPosition: { x: number; y: number } | null = null;

function loadLocalState(): LocalState {
  try {
    const state: unknown = JSON.parse(fs.readFileSync(LOCAL_STATE_PATH, 'utf8'));
    return typeof state === 'object' && state !== null ? (state as LocalState) : {};
  } catch {
    return {};
  }
}

function saveWindowPosition(win: BrowserWindow): void {
  try {
    const [x, y] = win.getPosition();
    const state = loadLocalState();
    state.window = { x, y };
    ensureDir(APP_CONFIG_DIR);
    fs.writeFileSync(LOCAL_STATE_PATH, JSON.stringify(state));
    savedPosition = { x, y };
  } catch {
    /* ignore write failures */
  }
}

function isPositionVisible(pos: { x: number; y: number }, width: number, height: number): boolean {
  if (!Number.isFinite(pos.x) || !Number.isFinite(pos.y)) return false;
  const displays = screen.getAllDisplays();
  return displays.some(
    ({ workArea }) =>
      pos.x < workArea.x + workArea.width &&
      pos.x + width > workArea.x &&
      pos.y < workArea.y + workArea.height &&
      pos.y + height > workArea.y,
  );
}

export function createMainWindow(): BrowserWindow {
  if (mainWindow && !mainWindow.isDestroyed()) {
    return mainWindow;
  }

  // Initialize screen listeners on first window creation (after app is ready)
  initScreenListeners();

  // Load saved window size from settings
  const settings = loadSettings();
  const { width, height } = settings.windowSize;
  savedPosition = settings.lockWindowCenter ? null : (loadLocalState().window ?? null);
  const position =
    savedPosition && isPositionVisible(savedPosition, width, height) ? savedPosition : undefined;

  mainWindow = new BrowserWindow({
    width,
    height,
    x: position?.x,
    y: position?.y,
    resizable: true,
    frame: true,
    alwaysOnTop: true,
    show: false,
    title: APP_NAME,
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false, // Disable background throttling for faster hotkey response
    },
  });

  // macOS: show on current virtual desktop when invoked via hotkey
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });

  void mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);

  mainWindow.on('blur', () => {
    if (mainWindow && !mainWindow.isDestroyed()) saveWindowPosition(mainWindow);
    if (isAutoHideOnBlur && !isDragDropMode && mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.hide();
    }
  });

  mainWindow.on('close', (event) => {
    event.preventDefault();
    mainWindow?.hide();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Notify renderer when window is resized (saving handled by useConfigSync with debounce)
  mainWindow.on('resize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      const [width, height] = mainWindow.getSize();
      mainWindow.webContents.send(IPC_CHANNELS.WINDOW_RESIZED, width, height);
    }
  });

  return mainWindow;
}

export function getMainWindow(): BrowserWindow | null {
  if (mainWindow && !mainWindow.isDestroyed()) {
    return mainWindow;
  }
  return null;
}

function placeWindowOnCursorDisplay(win: BrowserWindow): void {
  const cursorPoint = screen.getCursorScreenPoint();
  const currentDisplay = screen.getDisplayNearestPoint(cursorPoint);

  if (lastDisplayId === currentDisplay.id && lastPosition) {
    win.setPosition(lastPosition.x, lastPosition.y);
    return;
  }

  const { x, y, width, height } = currentDisplay.workArea;
  const windowBounds = win.getBounds();
  const newX = Math.round(x + (width - windowBounds.width) / 2);
  const newY = Math.round(y + (height - windowBounds.height) / 2);

  lastDisplayId = currentDisplay.id;
  lastPosition = { x: newX, y: newY };

  win.setPosition(newX, newY);
}

let screenListenersInitialized = false;

function initScreenListeners(): void {
  if (screenListenersInitialized) return;
  screenListenersInitialized = true;

  screen.on('display-added', () => {
    lastDisplayId = null;
    lastPosition = null;
    savedPosition = null;
  });
  screen.on('display-removed', () => {
    lastDisplayId = null;
    lastPosition = null;
    savedPosition = null;
  });
  screen.on('display-metrics-changed', () => {
    lastDisplayId = null;
    lastPosition = null;
    savedPosition = null;
  });
}

export function showMainWindow(): void {
  const win = getMainWindow() ?? createMainWindow();

  const [width, height] = win.getSize();
  if (!isLockWindowCenter && savedPosition && isPositionVisible(savedPosition, width, height)) {
    win.setPosition(savedPosition.x, savedPosition.y);
  } else {
    placeWindowOnCursorDisplay(win);
  }

  // In drag-drop mode, use app.focus to force switch to the window's desktop (macOS only)
  if (isDragDropMode) {
    app.focus({ steal: true });
  }

  win.show();
  win.focus();

  // Notify renderer that window is shown (for activeTabOnShow feature)
  win.webContents.send(IPC_CHANNELS.WINDOW_SHOWN);
}

export function hideMainWindow(): void {
  const win = getMainWindow();
  if (win) {
    win.hide();
  }
}

export function setAutoHideOnBlur(enabled: boolean): void {
  isAutoHideOnBlur = enabled;
}

export function setLockWindowCenter(enabled: boolean): void {
  isLockWindowCenter = enabled;
  const win = getMainWindow();
  if (win) {
    if (enabled) {
      placeWindowOnCursorDisplay(win);
    }
    // Window is movable if drag-drop mode is on OR lock-center is off
    win.setMovable(isDragDropMode || !enabled);
  }
}

export function setDragDropMode(enabled: boolean): void {
  isDragDropMode = enabled;
  const win = getMainWindow();
  if (win) {
    win.setMovable(enabled || !isLockWindowCenter);
    win.setAlwaysOnTop(!enabled);
    // In drag-drop mode, show window only on current workspace to prevent it from following when switching desktops
    win.setVisibleOnAllWorkspaces(!enabled, { visibleOnFullScreen: !enabled });
  }
}
