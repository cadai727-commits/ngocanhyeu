import type { BirthdayWish, PhotoMemory, SiteProfile } from '../types';
import { getPresetById } from './photoEffects';

const DB_NAME = 'birthday_keepsake_v1';
const DB_VERSION = 1;
const STORE_PHOTOS = 'photos';
const STORE_WISHES = 'wishes';
const STORE_META = 'meta';

export const HERO_IMAGE_PATH =
  '/assets/aistudio/e330ea45-5dac-46a7-a061-1598c00c004d_c849b299.jpg';

export const DEFAULT_PROFILE: SiteProfile = {
  brandTitle: 'Ngày Của Em',
  recipientName: 'Em yêu',
  senderName: 'Anh',
  birthdayDate: '2026-12-25',
  anniversaryDate: '2024-03-14',
  heroTitle: 'Chúc mừng sinh nhật người anh thương nhất',
  heroLead:
    'Một góc nhỏ lặng yên để lưu giữ nụ cười của em, những tấm ảnh đẹp mình cùng chụp và tất cả lời chúc anh muốn gửi trọn trong ngày đặc biệt này.',
  letterTitle: 'Gửi em, nhân ngày em thêm một tuổi mới',
  letterBody:
    'Cảm ơn em đã đến và làm những ngày bình thường trở nên dịu dàng đến thế. Ở bên em, anh học được cách chậm lại một chút để ngắm ánh nắng cuối chiều, để nghe trọn một câu chuyện dài và để trân trọng từng khoảnh khắc nhỏ.\n\nBước sang tuổi mới, anh mong em luôn khỏe mạnh, bình an và giữ mãi nụ cười ấm áp như nắng sớm. Dù đường phía trước có nhiều dự định mới, mong rằng em vẫn luôn biết rằng ở đây có anh — sẵn sàng lắng nghe, đồng hành và yêu thương em mỗi ngày.',
  letterClosing: 'Yêu em nhiều hơn những gì anh kịp viết thành lời.',
  heroImage: HERO_IMAGE_PATH,
};

export const STARTER_PHOTOS: PhotoMemory[] = [
  {
    id: 'real-photo-roses-smile',
    src: '/assets/aistudio/e330ea45-5dac-46a7-a061-1598c00c004d_c849b299.jpg',
    title: 'Nụ cười rạng rỡ bên hoa hồng',
    wish: 'Mong em tuổi mới luôn cười thật tươi, rạng rỡ và dịu dàng như khoảnh khắc này bên bó hoa.',
    date: '2026-12-25',
    filter: 'sakura',
    adjustments: { ...getPresetById('sakura').adjustments },
    effects: { grain: false, kenBurns: true, frame: 'polaroid', overlay: 'sparkles' },
    favorite: true,
    aspect: 'landscape',
    createdAt: 1797786500000,
  },
  {
    id: 'real-photo-holding-hands',
    src: '/assets/aistudio/1794211957180_6711517393102118980_6711517393102118980_7ea83cf062d6bd47625b3442850bce20_d5b8c172.jpg',
    title: 'Nắm chặt tay nhau',
    wish: 'Dù đi đâu hay trải qua bao mùa sinh nhật nữa, tay em vẫn luôn là nơi anh muốn nắm thật chặt.',
    date: '2026-12-25',
    filter: 'blush',
    adjustments: { ...getPresetById('blush').adjustments },
    effects: { grain: false, kenBurns: true, frame: 'editorial', overlay: 'heartGlow' },
    favorite: true,
    aspect: 'landscape',
    createdAt: 1797786400000,
  },
  {
    id: 'real-photo-night-ride',
    src: '/assets/aistudio/c909676a-d8cb-4363-a26a-e41090aa34a0_54231a24.jpg',
    title: 'Chuyến dạo phố buổi tối',
    wish: 'Thích nhất những buổi tối gió mát hai đứa cùng vi vu và cười không ngớt thế này.',
    date: '2026-12-25',
    filter: 'midnight',
    adjustments: { ...getPresetById('midnight').adjustments },
    effects: { grain: true, kenBurns: true, frame: 'filmstrip', overlay: 'rain' },
    favorite: true,
    aspect: 'portrait',
    createdAt: 1797786300000,
  },
  {
    id: 'real-photo-brick-selfie',
    src: '/assets/aistudio/6a811645-3727-4812-a725-2affa020bd76_a77b70e1.jpg',
    title: 'Khoảnh khắc đáng yêu',
    wish: 'Lúc nào cũng nhí nhảnh và dễ thương hết phần thiên hạ.',
    date: '2026-12-25',
    filter: 'kodak',
    adjustments: { ...getPresetById('kodak').adjustments },
    effects: { grain: true, kenBurns: true, frame: 'editorial', overlay: 'prism' },
    favorite: false,
    aspect: 'portrait',
    createdAt: 1797786200000,
  },
  {
    id: 'real-photo-mirror',
    src: '/assets/aistudio/d1c33dda-73e7-44f1-b199-2d985ecfbeff_0e132694.jpg',
    title: 'Buổi đi mua sắm thật vui',
    wish: 'Chúc em tuổi mới thật nhiều niềm vui nhỏ, luôn xinh đẹp và tự tin mỗi ngày.',
    date: '2026-12-25',
    filter: 'pastel',
    adjustments: { ...getPresetById('pastel').adjustments },
    effects: { grain: false, kenBurns: true, frame: 'polaroid', overlay: 'sunbeams' },
    favorite: false,
    aspect: 'portrait',
    createdAt: 1797786100000,
  },
  {
    id: 'real-photo-candid-smile',
    src: '/assets/aistudio/image_0edc4aab.png',
    title: 'Khoảnh khắc tự nhiên',
    wish: 'Thích nhất những lúc em cười nói tự nhiên và thật thoải mái như thế này.',
    date: '2026-12-25',
    filter: 'dreamy',
    adjustments: { ...getPresetById('dreamy').adjustments },
    effects: { grain: false, kenBurns: true, frame: 'polaroid', overlay: 'snow' },
    favorite: false,
    aspect: 'portrait',
    createdAt: 1797786000000,
  },
  {
    id: 'real-photo-video-call',
    src: '/assets/aistudio/image_fddc7132.png',
    title: 'Cuộc gọi hài hước',
    wish: 'Cảm ơn những lần gọi video cười chảy nước mắt cùng em, xa mà vẫn thấy thật gần.',
    date: '2026-12-25',
    filter: 'golden',
    adjustments: { ...getPresetById('golden').adjustments },
    effects: { grain: false, kenBurns: true, frame: 'filmstrip', overlay: 'sparkles' },
    favorite: false,
    aspect: 'portrait',
    createdAt: 1797785900000,
  },
];

export const STARTER_WISHES: BirthdayWish[] = [
  {
    id: 'wish-1',
    author: 'Anh',
    label: 'Ước nguyện đầu tiên',
    message:
      'Chúc em tuổi mới bớt lo âu, ngủ thật ngon mỗi tối, ăn thật ngon mỗi bữa và luôn tự tin với những giấc mơ riêng của mình.',
    date: '2026-12-25',
    pinned: true,
    createdAt: 1797785000000,
  },
  {
    id: 'wish-2',
    author: 'Anh',
    label: 'Lời hứa nhỏ',
    message:
      'Năm nay mình lại cùng nhau đi thêm vài thành phố mới, chụp thật nhiều tấm ảnh mờ nhòe nhưng vui hết cỡ và ăn ở những quán em thích nhất.',
    date: '2026-12-25',
    pinned: false,
    createdAt: 1797784000000,
  },
  {
    id: 'wish-3',
    author: 'Từ trái tim',
    label: 'Điều anh biết ơn',
    message:
      'Cảm ơn em vì lúc nào cũng kiên nhẫn lắng nghe anh kể đủ chuyện trên trời dưới biển và luôn ở bên những khi anh cần một cái ôm.',
    date: '2026-12-25',
    pinned: false,
    createdAt: 1797783000000,
  },
];

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB không khả dụng.'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
        db.createObjectStore(STORE_PHOTOS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_WISHES)) {
        db.createObjectStore(STORE_WISHES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Không thể mở bộ nhớ.'));
  });
}

function txGetAll<T>(db: IDBDatabase, storeName: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve((req.result as T[]) ?? []);
    req.onerror = () => reject(req.error);
  });
}

function txGet<T>(db: IDBDatabase, storeName: string, key: string): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

function txPut<T>(db: IDBDatabase, storeName: string, value: T): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function txDelete(db: IDBDatabase, storeName: string, key: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadAllData(): Promise<{
  profile: SiteProfile;
  photos: PhotoMemory[];
  wishes: BirthdayWish[];
}> {
  try {
    const db = await openDatabase();
    const initialized = await txGet<{ key: string; value: boolean }>(db, STORE_META, 'seeded');

    if (!initialized) {
      await txPut(db, STORE_META, { key: 'profile', value: DEFAULT_PROFILE });
      for (const p of STARTER_PHOTOS) {
        await txPut(db, STORE_PHOTOS, p);
      }
      for (const w of STARTER_WISHES) {
        await txPut(db, STORE_WISHES, w);
      }
      await txPut(db, STORE_META, { key: 'seeded', value: true });
      await txPut(db, STORE_META, { key: 'synced_real_photos_v1', value: true });
      await txPut(db, STORE_META, { key: 'updated_birthday_2512_v1', value: true });
      await txPut(db, STORE_META, { key: 'added_two_photos_v1', value: true });
      db.close();
      return {
        profile: DEFAULT_PROFILE,
        photos: [...STARTER_PHOTOS],
        wishes: [...STARTER_WISHES],
      };
    }

    const storedProfile = await txGet<{ key: string; value: SiteProfile }>(db, STORE_META, 'profile');
    let profile = storedProfile?.value ?? DEFAULT_PROFILE;
    let photos = await txGetAll<PhotoMemory>(db, STORE_PHOTOS);
    const wishes = await txGetAll<BirthdayWish>(db, STORE_WISHES);

    // One-time sync of the 5 user-uploaded real photos and hero image
    const syncedReal = await txGet<{ key: string; value: boolean }>(
      db,
      STORE_META,
      'synced_real_photos_v1'
    );
    if (!syncedReal) {
      const legacyIds = ['starter-cake', 'starter-bouquet', 'starter-beach', 'starter-sparkler'];
      for (const id of legacyIds) {
        await txDelete(db, STORE_PHOTOS, id);
      }
      photos = photos.filter((p) => !legacyIds.includes(p.id));

      for (const p of STARTER_PHOTOS) {
        await txPut(db, STORE_PHOTOS, p);
        if (!photos.some((existing) => existing.id === p.id)) {
          photos.push(p);
        }
      }

      if (profile.heroImage.includes('hero_birthday_couple')) {
        profile = { ...profile, heroImage: HERO_IMAGE_PATH };
        await txPut(db, STORE_META, { key: 'profile', value: profile });
      }

      await txPut(db, STORE_META, { key: 'synced_real_photos_v1', value: true });
    }

    // One-time backfill of new atmospheric overlays for existing starter photos
    const syncedOverlays = await txGet<{ key: string; value: boolean }>(
      db,
      STORE_META,
      'added_photo_overlays_v1'
    );
    if (!syncedOverlays) {
      const defaultsById = new Map(STARTER_PHOTOS.map((sp) => [sp.id, sp]));
      const nextPhotos: PhotoMemory[] = [];
      for (const p of photos) {
        const starter = defaultsById.get(p.id);
        if (!starter || p.effects.overlay) {
          nextPhotos.push(p);
          continue;
        }
        const upgraded: PhotoMemory = {
          ...p,
          effects: { ...p.effects, overlay: starter.effects.overlay },
        };
        await txPut(db, STORE_PHOTOS, upgraded);
        nextPhotos.push(upgraded);
      }
      photos = nextPhotos;
      await txPut(db, STORE_META, { key: 'added_photo_overlays_v1', value: true });
    }

    // One-time update of birthday date from 20/12 to 25/12
    const syncedBirthday2512 = await txGet<{ key: string; value: boolean }>(
      db,
      STORE_META,
      'updated_birthday_2512_v1'
    );
    if (!syncedBirthday2512) {
      if (profile.birthdayDate === '2026-12-20') {
        profile = { ...profile, birthdayDate: '2026-12-25' };
        await txPut(db, STORE_META, { key: 'profile', value: profile });
      }
      for (let i = 0; i < photos.length; i += 1) {
        if (photos[i].date === '2026-12-20') {
          const updated = { ...photos[i], date: '2026-12-25' };
          photos[i] = updated;
          await txPut(db, STORE_PHOTOS, updated);
        }
      }
      for (let i = 0; i < wishes.length; i += 1) {
        if (wishes[i].date === '2026-12-20') {
          const updated = { ...wishes[i], date: '2026-12-25' };
          wishes[i] = updated;
          await txPut(db, STORE_WISHES, updated);
        }
      }
      await txPut(db, STORE_META, { key: 'updated_birthday_2512_v1', value: true });
    }

    // One-time sync for the 2 additional user-uploaded photos
    const syncedTwoPhotos = await txGet<{ key: string; value: boolean }>(
      db,
      STORE_META,
      'added_two_photos_v1'
    );
    if (!syncedTwoPhotos) {
      const extraIds = ['real-photo-candid-smile', 'real-photo-video-call'];
      for (const extraId of extraIds) {
        const photo = STARTER_PHOTOS.find((p) => p.id === extraId);
        if (!photo) continue;
        if (!photos.some((existing) => existing.id === extraId)) {
          await txPut(db, STORE_PHOTOS, photo);
          photos.push(photo);
        }
      }
      await txPut(db, STORE_META, { key: 'added_two_photos_v1', value: true });
    }

    db.close();

    photos.sort((a, b) => b.createdAt - a.createdAt);
    wishes.sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt - a.createdAt);

    return {
      profile,
      photos,
      wishes,
    };
  } catch {
    return {
      profile: DEFAULT_PROFILE,
      photos: [...STARTER_PHOTOS],
      wishes: [...STARTER_WISHES],
    };
  }
}

export async function saveProfile(profile: SiteProfile): Promise<void> {
  try {
    const db = await openDatabase();
    await txPut(db, STORE_META, { key: 'profile', value: profile });
    db.close();
  } catch {
    // Graceful no-op in restricted browser contexts
  }
}

export async function savePhoto(photo: PhotoMemory): Promise<void> {
  try {
    const db = await openDatabase();
    await txPut(db, STORE_PHOTOS, photo);
    db.close();
  } catch {
    // Graceful no-op
  }
}

export async function deletePhotoById(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    await txDelete(db, STORE_PHOTOS, id);
    db.close();
  } catch {
    // Graceful no-op
  }
}

export async function saveWish(wish: BirthdayWish): Promise<void> {
  try {
    const db = await openDatabase();
    await txPut(db, STORE_WISHES, wish);
    db.close();
  } catch {
    // Graceful no-op
  }
}

export async function deleteWishById(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    await txDelete(db, STORE_WISHES, id);
    db.close();
  } catch {
    // Graceful no-op
  }
}
