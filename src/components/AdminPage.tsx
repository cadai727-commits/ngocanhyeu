import { useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  Eye,
  Heart,
  Lock,
  Pencil,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { BirthdayWish, PhotoMemory, SiteProfile } from '../types';
import {
  compressImageFile,
  DEFAULT_ADJUSTMENTS,
  formatVietnameseDate,
  getPresetById,
} from '../lib/photoEffects';
import { HERO_IMAGE_PATH } from '../lib/storage';
import { FilteredPhoto } from './FilteredPhoto';

type AdminTab = 'letter' | 'photos' | 'wishes' | 'backup';

const PIN_STORAGE_KEY = 'birthday_admin_pin_v1';

const WISH_LABELS = [
  'Ước nguyện sinh nhật',
  'Lời hứa nhỏ',
  'Điều anh biết ơn',
  'Gửi từ trái tim',
];

interface AdminPageProps {
  profile: SiteProfile;
  photos: PhotoMemory[];
  wishes: BirthdayWish[];
  onGoToViewer: () => void;
  onSaveProfile: (updated: SiteProfile) => void;
  onAddPhotoClick: () => void;
  onEditPhotoEffects: (photo: PhotoMemory) => void;
  onToggleFavorite: (id: string) => void;
  onDeletePhoto: (id: string) => void;
  onAddWish: (wish: Omit<BirthdayWish, 'id' | 'createdAt'>) => void;
  onUpdateWish: (wish: BirthdayWish) => void;
  onDeleteWish: (id: string) => void;
  onImportBackup: (data: {
    profile: SiteProfile;
    photos: PhotoMemory[];
    wishes: BirthdayWish[];
  }) => void;
  onResetDefaults: () => void;
}

export function AdminPage({
  profile,
  photos,
  wishes,
  onGoToViewer,
  onSaveProfile,
  onAddPhotoClick,
  onEditPhotoEffects,
  onToggleFavorite,
  onDeletePhoto,
  onAddWish,
  onUpdateWish,
  onDeleteWish,
  onImportBackup,
  onResetDefaults,
}: AdminPageProps) {
  const [savedPin, setSavedPin] = useState<string>(() => {
    try {
      return window.localStorage.getItem(PIN_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [unlocked, setUnlocked] = useState<boolean>(() => !savedPin);
  const [pinAttempt, setPinAttempt] = useState('');
  const [pinError, setPinError] = useState('');

  const [tab, setTab] = useState<AdminTab>('letter');

  // Letter & Profile draft state
  const [form, setForm] = useState<SiteProfile>(profile);
  const [heroProcessing, setHeroProcessing] = useState(false);
  const heroFileRef = useRef<HTMLInputElement | null>(null);

  // Wish composer state
  const [wishAuthor, setWishAuthor] = useState(profile.senderName);
  const [wishLabel, setWishLabel] = useState(WISH_LABELS[0]);
  const [wishMessage, setWishMessage] = useState('');
  const [editingWishId, setEditingWishId] = useState<string | null>(null);
  const [editWishAuthor, setEditWishAuthor] = useState('');
  const [editWishMessage, setEditWishMessage] = useState('');

  // Confirm delete photo state
  const [confirmDeletePhotoId, setConfirmDeletePhotoId] = useState<string | null>(null);

  // Backup & security state
  const [newPin, setNewPin] = useState('');
  const [copiedKey, setCopiedKey] = useState<'viewer' | 'admin' | null>(null);
  const [backupNotice, setBackupNotice] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const importFileRef = useRef<HTMLInputElement | null>(null);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinAttempt.trim() === savedPin) {
      setUnlocked(true);
      setPinError('');
      setPinAttempt('');
    } else {
      setPinError('Mã PIN chưa đúng. Vui lòng thử lại.');
    }
  };

  if (savedPin && !unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F7] px-6 py-12">
        <div className="w-full max-w-sm rounded-2xl border border-[#E7E4DE] bg-white p-8 shadow-[0_12px_36px_-22px_rgba(28,25,23,0.22)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF1F2] text-[#9F1239]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-center font-serif text-3xl font-normal text-[#1C1917]">
            Trang quản trị riêng
          </h1>
          <p className="mt-2 text-center text-sm text-[#57534E]">
            Nhập mã PIN để mở phần chỉnh sửa nội dung bức thư và album ảnh.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pinAttempt}
              onChange={(e) => {
                setPinAttempt(e.target.value);
                setPinError('');
              }}
              placeholder="Nhập mã PIN..."
              className="w-full rounded-lg border border-[#E7E4DE] bg-[#FAF9F7] px-4 py-3 text-center text-lg tracking-widest outline-none focus:border-[#9F1239] focus:bg-white"
            />
            {pinError && (
              <p role="alert" className="text-center text-xs font-medium text-[#9F1239]">
                {pinError}
              </p>
            )}
            <button
              type="submit"
              className="min-h-[44px] w-full rounded-lg bg-[#9F1239] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#881337]"
            >
              Mở trang chỉnh sửa
            </button>
          </form>

          <button
            type="button"
            onClick={onGoToViewer}
            className="mt-5 block w-full text-center text-xs font-medium text-[#78716C] underline decoration-[#D6D3CD] underline-offset-4 hover:text-[#1C1917]"
          >
            Quay lại trang xem thư
          </button>
        </div>
      </div>
    );
  }

  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '';
  const viewerUrl = baseUrl;
  const adminUrl = `${baseUrl}#/quan-tri`;

  const copyLink = async (type: 'viewer' | 'admin') => {
    const text = type === 'viewer' ? viewerUrl : adminUrl;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(type);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setBackupNotice(`Hãy sao chép thủ công: ${text}`);
    }
  };

  const handleHeroFile = async (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    setHeroProcessing(true);
    try {
      const { dataUrl } = await compressImageFile(file);
      const updated = { ...form, heroImage: dataUrl };
      setForm(updated);
      onSaveProfile(updated);
    } finally {
      setHeroProcessing(false);
    }
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...form,
      brandTitle: form.brandTitle.trim() || 'Ngày Của Em',
      recipientName: form.recipientName.trim() || 'Em yêu',
      senderName: form.senderName.trim() || 'Anh',
      heroTitle: form.heroTitle.trim() || 'Chúc mừng sinh nhật em',
    });
  };

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishMessage.trim()) return;
    onAddWish({
      author: wishAuthor.trim() || profile.senderName,
      label: wishLabel,
      message: wishMessage.trim(),
      date: new Date().toISOString().slice(0, 10),
      pinned: false,
    });
    setWishMessage('');
  };

  const handleSavePin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newPin.trim();
    if (!trimmed) return;
    try {
      window.localStorage.setItem(PIN_STORAGE_KEY, trimmed);
    } catch {
      // ignore
    }
    setSavedPin(trimmed);
    setNewPin('');
    setBackupNotice('Đã bật mã PIN bảo vệ trang chỉnh sửa.');
  };

  const handleRemovePin = () => {
    try {
      window.localStorage.removeItem(PIN_STORAGE_KEY);
    } catch {
      // ignore
    }
    setSavedPin('');
    setBackupNotice('Đã tắt mã PIN bảo vệ.');
  };

  const handleExportJson = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      profile,
      photos,
      wishes,
    };
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thiep-sinh-nhat-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice('Đã tải tệp sao lưu .json về máy.');
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as {
        profile?: SiteProfile;
        photos?: PhotoMemory[];
        wishes?: BirthdayWish[];
      };
      if (!parsed.profile || !Array.isArray(parsed.photos) || !Array.isArray(parsed.wishes)) {
        setBackupNotice('Tệp sao lưu không hợp lệ.');
        return;
      }
      onImportBackup({
        profile: parsed.profile,
        photos: parsed.photos,
        wishes: parsed.wishes,
      });
      setForm(parsed.profile);
      setBackupNotice('Đã khôi phục toàn bộ thư, ảnh và lời chúc từ tệp sao lưu.');
    } catch {
      setBackupNotice('Không thể đọc tệp sao lưu đã chọn.');
    }
  };

  const TABS: { id: AdminTab; label: string }[] = [
    { id: 'letter', label: 'Nội dung & Thư' },
    { id: 'photos', label: 'Album ảnh' },
    { id: 'wishes', label: 'Lời chúc' },
    { id: 'backup', label: 'Chia sẻ & Sao lưu' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#1C1917]">
      {/* Strict 3-zone Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#E7E4DE] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          <span className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0">
            Quản trị thiệp
          </span>

          <nav
            aria-label="Mục chỉnh sửa"
            className="hidden items-center gap-6 text-sm font-medium md:flex"
          >
            {TABS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`relative whitespace-nowrap shrink-0 py-1 transition-colors ${
                    active
                      ? 'text-[#9F1239]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#9F1239]" />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onGoToViewer}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#9F1239] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#881337]"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>Xem trang thư</span>
          </button>
        </div>

        {/* Mobile Tabs */}
        <div className="flex gap-1 overflow-x-auto border-t border-[#F0EDE8] px-4 py-2 md:hidden">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                tab === item.id
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#57534E] hover:bg-[#F3F1ED]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-12">
        {/* Quiet context line */}
        <div className="mb-8 flex flex-col gap-2 border-b border-[#E7E4DE] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#57534E]">
            Trang này chỉ dành cho bạn chỉnh sửa. Người nhận khi mở trang chính sẽ chỉ xem được bức thư, thổi nến và ngắm album ảnh.
          </p>
          <p className="text-xs text-[#78716C] tabular-nums shrink-0">
            <span>{photos.length} ảnh</span>
            <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
              ·
            </span>
            <span>{wishes.length} lời chúc</span>
          </p>
        </div>

        {/* TAB 1: LETTER & HERO PROFILE */}
        {tab === 'letter' && (
          <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="adm-brand" className="block text-xs font-medium text-[#57534E]">
                    Tên trang (góc trên bên trái)
                  </label>
                  <input
                    id="adm-brand"
                    type="text"
                    value={form.brandTitle}
                    onChange={(e) => setForm({ ...form, brandTitle: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239]"
                  />
                </div>
                <div>
                  <label htmlFor="adm-recipient" className="block text-xs font-medium text-[#57534E]">
                    Tên người yêu
                  </label>
                  <input
                    id="adm-recipient"
                    type="text"
                    value={form.recipientName}
                    onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="adm-sender" className="block text-xs font-medium text-[#57534E]">
                    Tên người gửi
                  </label>
                  <input
                    id="adm-sender"
                    type="text"
                    value={form.senderName}
                    onChange={(e) => setForm({ ...form, senderName: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239]"
                  />
                </div>
                <div>
                  <label htmlFor="adm-bday" className="block text-xs font-medium text-[#57534E]">
                    Ngày sinh nhật
                  </label>
                  <input
                    id="adm-bday"
                    type="date"
                    value={form.birthdayDate}
                    onChange={(e) => setForm({ ...form, birthdayDate: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239]"
                  />
                </div>
                <div>
                  <label htmlFor="adm-anniv" className="block text-xs font-medium text-[#57534E]">
                    Ngày bắt đầu yêu
                  </label>
                  <input
                    id="adm-anniv"
                    type="date"
                    value={form.anniversaryDate}
                    onChange={(e) => setForm({ ...form, anniversaryDate: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adm-hero-title" className="block text-xs font-medium text-[#57534E]">
                  Tiêu đề lớn trang mở đầu
                </label>
                <input
                  id="adm-hero-title"
                  type="text"
                  value={form.heroTitle}
                  onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239]"
                />
              </div>

              <div>
                <label htmlFor="adm-hero-lead" className="block text-xs font-medium text-[#57534E]">
                  Đoạn mở đầu ngắn
                </label>
                <textarea
                  id="adm-hero-lead"
                  rows={2}
                  value={form.heroLead}
                  onChange={(e) => setForm({ ...form, heroLead: e.target.value })}
                  className="mt-1.5 w-full resize-none rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm leading-relaxed outline-none focus:border-[#9F1239]"
                />
              </div>

              <div className="border-t border-[#E7E4DE] pt-6">
                <label htmlFor="adm-letter-title" className="block text-xs font-medium text-[#57534E]">
                  Tiêu đề bức thư sinh nhật
                </label>
                <input
                  id="adm-letter-title"
                  type="text"
                  value={form.letterTitle}
                  onChange={(e) => setForm({ ...form, letterTitle: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239]"
                />
              </div>

              <div>
                <label htmlFor="adm-letter-body" className="block text-xs font-medium text-[#57534E]">
                  Nội dung bức thư (xuống dòng để tách đoạn)
                </label>
                <textarea
                  id="adm-letter-body"
                  rows={7}
                  value={form.letterBody}
                  onChange={(e) => setForm({ ...form, letterBody: e.target.value })}
                  className="mt-1.5 w-full resize-y rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm leading-relaxed outline-none focus:border-[#9F1239]"
                />
              </div>

              <div>
                <label htmlFor="adm-letter-closing" className="block text-xs font-medium text-[#57534E]">
                  Câu kết thư
                </label>
                <input
                  id="adm-letter-closing"
                  type="text"
                  value={form.letterClosing}
                  onChange={(e) => setForm({ ...form, letterClosing: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-[#9F1239] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#881337]"
                >
                  Lưu thay đổi bức thư
                </button>
                <button
                  type="button"
                  onClick={onGoToViewer}
                  className="min-h-[44px] rounded-lg border border-[#E7E4DE] bg-white px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F3F1ED]"
                >
                  Xem thử trang thư
                </button>
              </div>
            </div>

            {/* Right: Hero Cover Photo Manager */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E7E4DE] bg-white p-6">
                <p className="text-sm font-medium text-[#1C1917]">Ảnh bìa trang mở đầu</p>
                <p className="mt-1 text-xs text-[#78716C]">
                  Tải ảnh đôi của bạn lên để thay cho ảnh bìa mặc định.
                </p>

                <div className="mt-4 overflow-hidden rounded-xl bg-[#ECE8E1]">
                  <FilteredPhoto
                    src={form.heroImage}
                    alt="Ảnh bìa xem trước"
                    adjustments={DEFAULT_ADJUSTMENTS}
                    className="aspect-[4/3] w-full"
                  />
                </div>

                <input
                  ref={heroFileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => void handleHeroFile(e.target.files?.[0])}
                />

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={heroProcessing}
                    onClick={() => heroFileRef.current?.click()}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1C1917] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#292524] disabled:opacity-50"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{heroProcessing ? 'Đang tải...' : 'Đổi ảnh bìa'}</span>
                  </button>

                  {form.heroImage !== HERO_IMAGE_PATH && (
                    <button
                      type="button"
                      onClick={() => {
                        const updated = { ...form, heroImage: HERO_IMAGE_PATH };
                        setForm(updated);
                        onSaveProfile(updated);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E7E4DE] px-3.5 py-2 text-xs font-medium text-[#57534E] hover:bg-[#F3F1ED]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Dùng lại ảnh mẫu</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </form>
        )}

        {/* TAB 2: PHOTO MANAGER */}
        {tab === 'photos' && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl font-normal text-[#1C1917]">
                  Quản lý album ảnh & hiệu ứng
                </h2>
                <p className="mt-1 text-sm text-[#57534E]">
                  Thêm ảnh mới, viết lời chúc cho từng tấm hoặc mở trình chỉnh hiệu ứng màu nâng cao.
                </p>
              </div>
              <button
                type="button"
                onClick={onAddPhotoClick}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#9F1239] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#881337]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Thêm ảnh mới</span>
              </button>
            </div>

            {photos.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-[#E7E4DE] bg-white px-6 py-16 text-center">
                <p className="font-serif text-2xl text-[#1C1917]">Album đang trống</p>
                <button
                  type="button"
                  onClick={onAddPhotoClick}
                  className="mt-5 min-h-[42px] rounded-lg bg-[#9F1239] px-5 py-2 text-sm font-medium text-white hover:bg-[#881337]"
                >
                  Thêm tấm ảnh đầu tiên
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {photos.map((photo) => {
                  const preset = getPresetById(photo.filter);
                  const isConfirming = confirmDeletePhotoId === photo.id;
                  return (
                    <article
                      key={photo.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-[#E7E4DE] bg-white"
                    >
                      <div className="relative">
                        <FilteredPhoto
                          src={photo.src}
                          alt={photo.title}
                          adjustments={photo.adjustments}
                          tintOverlay={preset.tintOverlay}
                          grain={photo.effects.grain}
                          className="aspect-[16/10] w-full"
                        />
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(photo.id)}
                          aria-label={photo.favorite ? 'Bỏ yêu thích' : 'Đánh dấu yêu thích'}
                          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition-colors ${
                            photo.favorite
                              ? 'bg-[#9F1239] text-white'
                              : 'bg-black/40 text-white hover:bg-black/65'
                          }`}
                        >
                          <Heart
                            className={`h-4 w-4 ${photo.favorite ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <p className="text-xs text-[#78716C]">
                            <span>{formatVietnameseDate(photo.date)}</span>
                            <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
                              ·
                            </span>
                            <span>{preset.name}</span>
                            <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
                              ·
                            </span>
                            <span>
                              {photo.effects.frame === 'polaroid'
                                ? 'Polaroid'
                                : photo.effects.frame === 'filmstrip'
                                ? 'Khung phim'
                                : 'Tạp chí'}
                            </span>
                          </p>
                          <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#1C1917]">
                            {photo.title}
                          </h3>
                          {photo.wish && (
                            <p className="mt-1.5 line-clamp-2 text-sm text-[#57534E]">
                              {photo.wish}
                            </p>
                          )}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0EDE8] pt-4">
                          <button
                            type="button"
                            onClick={() => onEditPhotoEffects(photo)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1C1917] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#292524]"
                          >
                            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Chỉnh hiệu ứng & lời chúc</span>
                          </button>

                          {!isConfirming ? (
                            <button
                              type="button"
                              onClick={() => setConfirmDeletePhotoId(photo.id)}
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#78716C] transition-colors hover:bg-[#FFF1F2] hover:text-[#9F1239]"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Xóa</span>
                            </button>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  onDeletePhoto(photo.id);
                                  setConfirmDeletePhotoId(null);
                                }}
                                className="rounded-md bg-[#9F1239] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#881337]"
                              >
                                Xác nhận
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeletePhotoId(null)}
                                className="rounded-md border border-[#E7E4DE] px-2.5 py-1.5 text-xs text-[#57534E]"
                              >
                                Hủy
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: WISHES MANAGER */}
        {tab === 'wishes' && (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E7E4DE] bg-white p-6">
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  Thêm lời chúc mới
                </h2>
                <form onSubmit={handleWishSubmit} className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="adm-w-author" className="block text-xs font-medium text-[#57534E]">
                      Người gửi
                    </label>
                    <input
                      id="adm-w-author"
                      type="text"
                      value={wishAuthor}
                      onChange={(e) => setWishAuthor(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-[#FAF9F7] px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="adm-w-label" className="block text-xs font-medium text-[#57534E]">
                      Chủ đề
                    </label>
                    <select
                      id="adm-w-label"
                      value={wishLabel}
                      onChange={(e) => setWishLabel(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#E7E4DE] bg-[#FAF9F7] px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239] focus:bg-white"
                    >
                      {WISH_LABELS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="adm-w-msg" className="block text-xs font-medium text-[#57534E]">
                      Nội dung lời chúc
                    </label>
                    <textarea
                      id="adm-w-msg"
                      rows={4}
                      required
                      value={wishMessage}
                      onChange={(e) => setWishMessage(e.target.value)}
                      placeholder="Viết điều muốn gửi tặng..."
                      className="mt-1.5 w-full resize-none rounded-lg border border-[#E7E4DE] bg-[#FAF9F7] px-3.5 py-2.5 text-sm leading-relaxed outline-none focus:border-[#9F1239] focus:bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#9F1239] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#881337]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Lưu lời chúc</span>
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#E7E4DE] border-y border-[#E7E4DE]">
                {wishes.map((wish) => {
                  const isEditing = editingWishId === wish.id;
                  return (
                    <article key={wish.id} className="py-6">
                      {isEditing ? (
                        <div className="space-y-3">
                          <input
                            type="text"
                            value={editWishAuthor}
                            onChange={(e) => setEditWishAuthor(e.target.value)}
                            className="w-full rounded-lg border border-[#E7E4DE] bg-white px-3 py-2 text-sm outline-none focus:border-[#9F1239]"
                          />
                          <textarea
                            rows={3}
                            value={editWishMessage}
                            onChange={(e) => setEditWishMessage(e.target.value)}
                            className="w-full resize-none rounded-lg border border-[#E7E4DE] bg-white px-3 py-2 text-sm outline-none focus:border-[#9F1239]"
                          />
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (!editWishMessage.trim()) return;
                                onUpdateWish({
                                  ...wish,
                                  author: editWishAuthor.trim() || wish.author,
                                  message: editWishMessage.trim(),
                                });
                                setEditingWishId(null);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#9F1239] px-3.5 py-1.5 text-xs font-medium text-white"
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Lưu</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingWishId(null)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E4DE] bg-white px-3 py-1.5 text-xs text-[#57534E]"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Hủy</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center justify-between gap-4">
                            <p className="text-xs text-[#78716C]">
                              <span className="font-medium text-[#1C1917]">{wish.author}</span>
                              <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
                                ·
                              </span>
                              <span>{wish.label}</span>
                              {wish.pinned && (
                                <>
                                  <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
                                    ·
                                  </span>
                                  <span className="text-[#9F1239]">Đã ghim</span>
                                </>
                              )}
                            </p>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => onUpdateWish({ ...wish, pinned: !wish.pinned })}
                                aria-label={wish.pinned ? 'Bỏ ghim' : 'Ghim lời chúc'}
                                className={`flex h-8 w-8 items-center justify-center rounded-md ${
                                  wish.pinned
                                    ? 'text-[#9F1239] hover:bg-[#FFF1F2]'
                                    : 'text-[#78716C] hover:bg-[#EFECE6]'
                                }`}
                              >
                                <Bookmark
                                  className={`h-3.5 w-3.5 ${wish.pinned ? 'fill-current' : ''}`}
                                  aria-hidden="true"
                                />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingWishId(wish.id);
                                  setEditWishAuthor(wish.author);
                                  setEditWishMessage(wish.message);
                                }}
                                aria-label="Sửa lời chúc"
                                className="flex h-8 w-8 items-center justify-center rounded-md text-[#78716C] hover:bg-[#EFECE6]"
                              >
                                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteWish(wish.id)}
                                aria-label="Xóa lời chúc"
                                className="flex h-8 w-8 items-center justify-center rounded-md text-[#78716C] hover:bg-[#FFF1F2] hover:text-[#9F1239]"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                          <p className="mt-2.5 font-serif text-xl leading-relaxed text-[#1C1917]">
                            “{wish.message}”
                          </p>
                        </>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LINKS, PIN & BACKUP */}
        {tab === 'backup' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Shareable route links */}
            <div className="rounded-2xl border border-[#E7E4DE] bg-white p-6">
              <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                Đường dẫn hai trang riêng biệt
              </h2>
              <p className="mt-1.5 text-sm text-[#57534E]">
                Lưu lại đường dẫn quản trị cho riêng bạn để chỉnh sửa bất cứ lúc nào.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#57534E]">
                    Trang người nhận (chỉ xem thư & album)
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={viewerUrl}
                      className="flex-1 rounded-lg border border-[#E7E4DE] bg-[#FAF9F7] px-3 py-2 text-xs text-[#44403C]"
                    />
                    <button
                      type="button"
                      onClick={() => void copyLink('viewer')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] whitespace-nowrap hover:bg-[#F3F1ED]"
                    >
                      {copiedKey === 'viewer' ? (
                        <Check className="h-3.5 w-3.5 text-[#9F1239]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedKey === 'viewer' ? 'Đã chép' : 'Sao chép'}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#57534E]">
                    Trang chỉnh sửa riêng (quản trị)
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={adminUrl}
                      className="flex-1 rounded-lg border border-[#E7E4DE] bg-[#FAF9F7] px-3 py-2 text-xs text-[#44403C]"
                    />
                    <button
                      type="button"
                      onClick={() => void copyLink('admin')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E7E4DE] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] whitespace-nowrap hover:bg-[#F3F1ED]"
                    >
                      {copiedKey === 'admin' ? (
                        <Check className="h-3.5 w-3.5 text-[#9F1239]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedKey === 'admin' ? 'Đã chép' : 'Sao chép'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Optional PIN lock */}
            <div className="rounded-2xl border border-[#E7E4DE] bg-white p-6">
              <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                Khóa trang chỉnh sửa bằng mã PIN
              </h2>
              <p className="mt-1.5 text-sm text-[#57534E]">
                Đặt mã PIN tùy chọn để người khác không vô tình mở vào trang chỉnh sửa.
              </p>

              <form onSubmit={handleSavePin} className="mt-6 flex items-center gap-2">
                <input
                  type="password"
                  inputMode="numeric"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder={savedPin ? 'Đổi mã PIN mới...' : 'Ví dụ: 1403'}
                  className="flex-1 rounded-lg border border-[#E7E4DE] bg-[#FAF9F7] px-3.5 py-2.5 text-sm outline-none focus:border-[#9F1239] focus:bg-white"
                />
                <button
                  type="submit"
                  className="min-h-[42px] rounded-lg bg-[#1C1917] px-4 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-[#292524]"
                >
                  {savedPin ? 'Cập nhật PIN' : 'Bật mã PIN'}
                </button>
              </form>

              {savedPin && (
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-[#57534E]">Trạng thái: Đang bật khóa PIN</span>
                  <button
                    type="button"
                    onClick={handleRemovePin}
                    className="font-medium text-[#9F1239] hover:underline"
                  >
                    Tắt mã PIN
                  </button>
                </div>
              )}
            </div>

            {/* Export / Import Backup */}
            <div className="rounded-2xl border border-[#E7E4DE] bg-white p-6 lg:col-span-2">
              <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                Sao lưu & khôi phục dữ liệu
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#57534E]">
                Hiện tại toàn bộ bức thư, ảnh và lời chúc được lưu trực tiếp trên trình duyệt này. Bạn có thể xuất tệp sao lưu để cất giữ hoặc nạp sang thiết bị khác.
              </p>

              <input
                ref={importFileRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => void handleImportJson(e.target.files?.[0])}
              />

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#9F1239] px-4 py-2 text-sm font-medium text-white hover:bg-[#881337]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Xuất bản sao lưu (.json)</span>
                </button>

                <button
                  type="button"
                  onClick={() => importFileRef.current?.click()}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E7E4DE] bg-white px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#F3F1ED]"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>Nhập bản sao lưu (.json)</span>
                </button>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[#78716C] hover:bg-[#FFF1F2] hover:text-[#9F1239]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Khôi phục mẫu mặc định</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefaults();
                        setConfirmReset(false);
                        setBackupNotice('Đã khôi phục nội dung mẫu mặc định.');
                      }}
                      className="rounded-lg bg-[#9F1239] px-3.5 py-2 text-xs font-medium text-white"
                    >
                      Xác nhận khôi phục
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-lg border border-[#E7E4DE] px-3 py-2 text-xs text-[#57534E]"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>

              {backupNotice && (
                <p role="status" className="mt-4 text-xs font-medium text-[#9F1239]">
                  {backupNotice}
                </p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
