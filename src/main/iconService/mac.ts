import { app, NativeImage, nativeImage } from 'electron';

import type { KeyConfig } from '../../shared/types';
import { isDirectory } from './common';

export async function extractIcon(keyConfig: KeyConfig): Promise<NativeImage | null> {
  const targetPath = keyConfig.iconPath || keyConfig.filePath;

  // App bundles and directories: QuickLook returns the Finder icon at 256px
  if (isDirectory(targetPath)) {
    try {
      return await nativeImage.createThumbnailFromPath(targetPath, { width: 256, height: 256 });
    } catch {
      return app.getFileIcon(targetPath, { size: 'normal' });
    }
  }

  // Other files
  return app.getFileIcon(targetPath, { size: 'normal' });
}
