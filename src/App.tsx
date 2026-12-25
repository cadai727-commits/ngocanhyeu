import { useCallback, useEffect, useState } from 'react';
import type {
  BirthdayWish,
  FilterPresetId,
  FrameStyle,
  PhotoAdjustments,
  PhotoMemory,
  PhotoOverlayId,
  SiteProfile,
} from './types';
import {
  DEFAULT_PROFILE,
  deletePhotoById,
  deleteWishById,
  loadAllData,
  savePhoto,
  saveProfile,
  saveWish,
  STARTER_PHOTOS,
  STARTER_WISHES,
} from './lib/storage';
import { AmbientCanvas } from './components/AmbientCanvas';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { FloatingPhotoMoments } from './components/FloatingPhotoMoments';
import { WishesSection } from './components/WishesSection';
import { AddPhotoModal } from './components/AddPhotoModal';
import { PhotoStudioModal } from './components/PhotoStudioModal';
import { PhotoLightboxModal } from './components/PhotoLightboxModal';
import { AdminPage } from './components/AdminPage';

function isAdminLocation(): boolean {
  if (typeof window === 'undefined') return false;
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  const query = new URLSearchParams(window.location.search).get('trang');
  return (
    hash === '#/quan-tri' ||
    hash === '#quan-tri' ||
    path === '/quan-tri' ||
    query === 'quan-tri'
  );
}

export default function App() {
  const [route, setRoute] = useState<'viewer' | 'admin'>(() =>
    isAdminLocation() ? 'admin' : 'viewer'
  );
  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_PROFILE);
  const [photos, setPhotos] = useState<PhotoMemory[]>(STARTER_PHOTOS);
  const [wishes, setWishes] = useState<BirthdayWish[]>(STARTER_WISHES);
  const [burstKey, setBurstKey] = useState(0);

  // Viewer modals
  const [viewingPhotoId, setViewingPhotoId] = useState<string | null>(null);

  // Admin modals
  const [showAddPhoto, setShowAddPhoto] = useState(false);
  const [editingPhotoId, setEditingPhotoId] = useState<string | null>(null);

  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Listen to hash / popstate changes between viewer & admin pages
  useEffect(() => {
    const syncRoute = () => {
      setRoute(isAdminLocation() ? 'admin' : 'viewer');
      setViewingPhotoId(null);
      setEditingPhotoId(null);
      setShowAddPhoto(false);
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigateTo = useCallback((target: 'viewer' | 'admin') => {
    if (target === 'admin') {
      window.location.hash = '#/quan-tri';
      setRoute('admin');
      window.scrollTo({ top: 0 });
    } else {
      if (window.location.pathname === '/quan-tri') {
        window.history.pushState({}, '', '/');
      } else {
        window.location.hash = '';
      }
      setRoute('viewer');
      window.scrollTo({ top: 0 });
    }
  }, []);

  // Load persisted data from IndexedDB on mount
  useEffect(() => {
    let cancelled = false;
    void loadAllData().then((data) => {
      if (cancelled) return;
      setProfile(data.profile);
      setPhotos(data.photos);
      setWishes(data.wishes);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const triggerBurst = useCallback(() => {
    setBurstKey((k) => k + 1);
  }, []);

  const handleSaveProfile = useCallback(
    (updated: SiteProfile) => {
      setProfile(updated);
      void saveProfile(updated);
      showToast('Đã lưu thay đổi bức thư & trang mở đầu');
    },
    [showToast]
  );

  const handleAddPhoto = useCallback(
    (photo: PhotoMemory) => {
      setPhotos((prev) => [photo, ...prev]);
      void savePhoto(photo);
      showToast('Đã thêm ảnh mới vào album');
    },
    [showToast]
  );

  const handleSavePhoto = useCallback((updated: PhotoMemory) => {
    setPhotos((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    void savePhoto(updated);
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    setPhotos((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const next = { ...p, favorite: !p.favorite };
        void savePhoto(next);
        return next;
      })
    );
  }, []);

  const handleApplyToAll = useCallback(
    (
      filter: FilterPresetId,
      adjustments: PhotoAdjustments,
      grain: boolean,
      frame: FrameStyle,
      overlay: PhotoOverlayId
    ) => {
      setPhotos((prev) =>
        prev.map((p) => {
          const updated: PhotoMemory = {
            ...p,
            filter,
            adjustments: { ...adjustments },
            effects: { ...p.effects, grain, frame, overlay },
          };
          void savePhoto(updated);
          return updated;
        })
      );
      showToast('Đã áp dụng hiệu ứng cho toàn bộ album');
    },
    [showToast]
  );

  const handleDeletePhoto = useCallback(
    (id: string) => {
      setPhotos((prev) => prev.filter((p) => p.id !== id));
      setEditingPhotoId(null);
      void deletePhotoById(id);
      showToast('Đã xóa tấm ảnh khỏi album');
    },
    [showToast]
  );

  const handleAddWish = useCallback(
    (input: Omit<BirthdayWish, 'id' | 'createdAt'>) => {
      const newWish: BirthdayWish = {
        ...input,
        id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
      };
      setWishes((prev) =>
        [newWish, ...prev].sort(
          (a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt - a.createdAt
        )
      );
      void saveWish(newWish);
      showToast('Đã lưu lời chúc mới');
    },
    [showToast]
  );

  const handleUpdateWish = useCallback((updated: BirthdayWish) => {
    setWishes((prev) =>
      prev
        .map((w) => (w.id === updated.id ? updated : w))
        .sort(
          (a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt - a.createdAt
        )
    );
    void saveWish(updated);
  }, []);

  const handleDeleteWish = useCallback(
    (id: string) => {
      setWishes((prev) => prev.filter((w) => w.id !== id));
      void deleteWishById(id);
      showToast('Đã xóa lời chúc');
    },
    [showToast]
  );

  const handleImportBackup = useCallback(
    (data: { profile: SiteProfile; photos: PhotoMemory[]; wishes: BirthdayWish[] }) => {
      const oldPhotoIds = photos.map((p) => p.id);
      const oldWishIds = wishes.map((w) => w.id);
      oldPhotoIds.forEach((id) => void deletePhotoById(id));
      oldWishIds.forEach((id) => void deleteWishById(id));

      setProfile(data.profile);
      setPhotos(data.photos);
      setWishes(data.wishes);
      void saveProfile(data.profile);
      data.photos.forEach((p) => void savePhoto(p));
      data.wishes.forEach((w) => void saveWish(w));
      showToast('Đã khôi phục toàn bộ dữ liệu từ bản sao lưu');
    },
    [photos, wishes, showToast]
  );

  const handleResetDefaults = useCallback(() => {
    photos.forEach((p) => void deletePhotoById(p.id));
    wishes.forEach((w) => void deleteWishById(w.id));
    setProfile(DEFAULT_PROFILE);
    setPhotos([...STARTER_PHOTOS]);
    setWishes([...STARTER_WISHES]);
    void saveProfile(DEFAULT_PROFILE);
    STARTER_PHOTOS.forEach((p) => void savePhoto(p));
    STARTER_WISHES.forEach((w) => void saveWish(w));
    showToast('Đã khôi phục mẫu mặc định');
  }, [photos, wishes, showToast]);

  // SEPARATE ADMIN / EDITOR PAGE
  if (route === 'admin') {
    const editingIndex = photos.findIndex((p) => p.id === editingPhotoId);
    const editingPhoto = editingIndex >= 0 ? photos[editingIndex] : null;

    return (
      <>
        <AdminPage
          profile={profile}
          photos={photos}
          wishes={wishes}
          onGoToViewer={() => navigateTo('viewer')}
          onSaveProfile={handleSaveProfile}
          onAddPhotoClick={() => setShowAddPhoto(true)}
          onEditPhotoEffects={(photo) => setEditingPhotoId(photo.id)}
          onToggleFavorite={handleToggleFavorite}
          onDeletePhoto={handleDeletePhoto}
          onAddWish={handleAddWish}
          onUpdateWish={handleUpdateWish}
          onDeleteWish={handleDeleteWish}
          onImportBackup={handleImportBackup}
          onResetDefaults={handleResetDefaults}
        />

        {showAddPhoto && (
          <AddPhotoModal
            onClose={() => setShowAddPhoto(false)}
            onSave={handleAddPhoto}
          />
        )}

        {editingPhoto && (
          <PhotoStudioModal
            photo={editingPhoto}
            totalCount={photos.length}
            currentIndex={editingIndex}
            onClose={() => setEditingPhotoId(null)}
            onPrev={() => {
              const prevIdx = (editingIndex - 1 + photos.length) % photos.length;
              setEditingPhotoId(photos[prevIdx].id);
            }}
            onNext={() => {
              const nextIdx = (editingIndex + 1) % photos.length;
              setEditingPhotoId(photos[nextIdx].id);
            }}
            onSave={handleSavePhoto}
            onApplyToAll={handleApplyToAll}
            onDelete={handleDeletePhoto}
          />
        )}

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-[#1C1917] px-4 py-2.5 text-xs font-medium text-[#FAF9F7] shadow-lg"
          >
            {toast}
          </div>
        )}
      </>
    );
  }

  // PUBLIC READ-ONLY VIEWER PAGE (for the recipient)
  const viewingIndex = photos.findIndex((p) => p.id === viewingPhotoId);
  const viewingPhoto = viewingIndex >= 0 ? photos[viewingIndex] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#1C1917]">
      <AmbientCanvas mode="petals" burstKey={burstKey} />
      <FloatingPhotoMoments
        photos={photos}
        onSelectPhoto={(photo) => setViewingPhotoId(photo.id)}
      />

      <Header brandTitle={profile.brandTitle} />

      <main>
        <HeroSection profile={profile} />

        <LoveLetterSection
          profile={profile}
          onCelebrationBurst={triggerBurst}
        />

        <WishesSection
          wishes={wishes}
          recipientName={profile.recipientName}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E7E4DE] bg-[#FAF9F7]">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-6 py-10 text-xs text-[#78716C] lg:px-8">
          <p className="font-serif text-base text-[#1C1917]">
            {profile.brandTitle} · Gửi tặng {profile.recipientName}
          </p>
        </div>
      </footer>

      {/* Read-only Lightbox */}
      {viewingPhoto && (
        <PhotoLightboxModal
          photo={viewingPhoto}
          totalCount={photos.length}
          currentIndex={viewingIndex}
          onClose={() => setViewingPhotoId(null)}
          onPrev={() => {
            const prevIdx = (viewingIndex - 1 + photos.length) % photos.length;
            setViewingPhotoId(photos[prevIdx].id);
          }}
          onNext={() => {
            const nextIdx = (viewingIndex + 1) % photos.length;
            setViewingPhotoId(photos[nextIdx].id);
          }}
        />
      )}
    </div>
  );
}
