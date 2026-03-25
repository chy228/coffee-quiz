import { useEffect } from 'react';
import { preloadBossAvatars } from '../bossAvatars';

export function usePreloadBosses(): void {
  useEffect(() => {
    preloadBossAvatars();
  }, []);
}
