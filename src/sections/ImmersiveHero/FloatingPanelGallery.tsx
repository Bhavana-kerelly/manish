import { useImperativeHandle, useRef, type Ref } from 'react';
import {
  CreativeWorldPanel,
  type CreativeWorldPanelHandle,
} from './CreativeWorldPanel';
import { CREATIVE_WORLDS } from './immersiveHeroData';

export interface FloatingPanelGalleryHandle {
  getCenterLabel: () => HTMLDivElement | null;
  getPanels: () => CreativeWorldPanelHandle[];
  getGalleryRoot: () => HTMLDivElement | null;
}

interface FloatingPanelGalleryProps {
  onSelectWorld: (targetSectionId: string) => void;
  ref?: Ref<FloatingPanelGalleryHandle>;
}

/**
 * Layer 3 container holding the "THREE CREATIVE WORLDS" divider label
 * and the three 3D-suspended photographic world panels.
 */
export function FloatingPanelGallery({ onSelectWorld, ref }: FloatingPanelGalleryProps) {
  const galleryRootRef = useRef<HTMLDivElement>(null);
  const centerLabelRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(CreativeWorldPanelHandle | null)[]>([]);

  useImperativeHandle(ref, () => ({
    getGalleryRoot: () => galleryRootRef.current,
    getCenterLabel: () => centerLabelRef.current,
    getPanels: () =>
      panelRefs.current.filter((handle): handle is CreativeWorldPanelHandle => handle !== null),
  }));

  return (
    <div ref={galleryRootRef} className="immersive-worlds-layer">
      <div ref={centerLabelRef} className="immersive-worlds-heading">
        <span className="immersive-worlds-rule" aria-hidden="true" />
        <span className="immersive-worlds-title">THREE CREATIVE WORLDS</span>
        <span className="immersive-worlds-rule" aria-hidden="true" />
      </div>

      <div className="immersive-panels-row" role="list" aria-label="Three creative worlds">
        {CREATIVE_WORLDS.map((world, index) => (
          <div key={world.id} role="listitem" className={`immersive-panel-slot immersive-panel-slot--${world.position}`}>
            <CreativeWorldPanel
              ref={(handle) => {
                panelRefs.current[index] = handle;
              }}
              item={world}
              onSelect={onSelectWorld}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
