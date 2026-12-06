import {
  Check,
  ExternalLink,
  Image as ImageIcon,
  RefreshCw,
  Save,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNewspaper } from '../contexts/NewspaperContext';

export const OFFICIAL_BRAND_LOGO_URL = '/assets/aistudio/IMG-20261205-WA0015_b066a101.jpg';
export const OFFICIAL_BRAND_FAVICON_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-03_at_6.50.36_PM__1__8510fbb0.jpeg';

interface BrandIdentityModalProps {
  open: boolean;
  onClose: () => void;
  onOpenAppearanceTab?: () => void;
}

export function BrandIdentityModal({
  open,
  onClose,
  onOpenAppearanceTab,
}: BrandIdentityModalProps) {
  const {
    siteSettings,
    mediaAssets,
    saveSiteSettings,
    uploadMediaFile,
    getLastUploadError,
    openCmsWorkspace,
    permissions,
  } = useNewspaper();

  const [siteName, setSiteName] = useState(siteSettings.siteName || 'iconpostbd');
  const [tagline, setTagline] = useState(siteSettings.tagline || '');
  const [frontSlogan, setFrontSlogan] = useState(siteSettings.frontSlogan || '');
  const [brandMarkText, setBrandMarkText] = useState(siteSettings.brandMarkText || 'i');
  const [siteIconUrl, setSiteIconUrl] = useState(
    siteSettings.siteIconUrl || OFFICIAL_BRAND_LOGO_URL
  );
  const [faviconUrl, setFaviconUrl] = useState(
    siteSettings.faviconUrl || OFFICIAL_BRAND_FAVICON_URL
  );
  const [primaryColor, setPrimaryColor] = useState(siteSettings.primaryColor || '#E1262D');
  const [secondaryColor, setSecondaryColor] = useState(siteSettings.secondaryColor || '#0D47FF');
  const [headerBgColor, setHeaderBgColor] = useState(siteSettings.headerBgColor || '');
  const [headerTextColor, setHeaderTextColor] = useState(siteSettings.headerTextColor || '');
  const [pickerTarget, setPickerTarget] = useState<'siteIcon' | 'favicon' | null>(null);
  const [uploadingTarget, setUploadingTarget] = useState<'siteIcon' | 'favicon' | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    if (!open) return;
    setSiteName(siteSettings.siteName || 'iconpostbd');
    setTagline(siteSettings.tagline || '');
    setFrontSlogan(siteSettings.frontSlogan || '');
    setBrandMarkText(siteSettings.brandMarkText || 'i');
    setSiteIconUrl(siteSettings.siteIconUrl || OFFICIAL_BRAND_LOGO_URL);
    setFaviconUrl(siteSettings.faviconUrl || OFFICIAL_BRAND_FAVICON_URL);
    setPrimaryColor(siteSettings.primaryColor || '#E1262D');
    setSecondaryColor(siteSettings.secondaryColor || '#0D47FF');
    setHeaderBgColor(siteSettings.headerBgColor || '');
    setHeaderTextColor(siteSettings.headerTextColor || '');
    setPickerTarget(null);
    setStatusBanner(null);
  }, [open, siteSettings]);

  if (!open || (!permissions.canCustomizeSite && !permissions.canConfigureSettings)) {
    return null;
  }

  const imageAssets = mediaAssets.filter((m) => (m.mediaType || 'image') === 'image' && m.url);

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'siteIcon' | 'favicon'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingTarget(target);
    setStatusBanner(null);
    try {
      const asset = await uploadMediaFile(file, {
        title: target === 'siteIcon' ? 'Site Brand Logo' : 'Browser Tab Favicon',
        altText: `${siteName || 'iconpostbd'} ${target === 'siteIcon' ? 'Logo' : 'Favicon'}`,
        aspectRatio: target === 'favicon' ? '1:1' : '4:3',
      });
      if (!asset) {
        setStatusBanner({
          ok: false,
          msg:
            getLastUploadError() ||
            `Could not upload ${target === 'siteIcon' ? 'logo' : 'favicon'}. Please try PNG, JPG, WebP, GIF, or ICO.`,
        });
        return;
      }
      const nextIcon = target === 'siteIcon' ? asset.url : siteIconUrl;
      const nextFav = target === 'favicon' ? asset.url : faviconUrl;
      if (target === 'siteIcon') setSiteIconUrl(asset.url);
      else setFaviconUrl(asset.url);

      const res = await saveSiteSettings({
        siteIconUrl: nextIcon,
        faviconUrl: nextFav,
      });
      if (res?.ok === false) {
        setStatusBanner({ ok: false, msg: res.error || 'Uploaded file, but could not apply live.' });
      } else {
        setStatusBanner({
          ok: true,
          msg: `${target === 'siteIcon' ? 'Brand logo' : 'Tab favicon'} uploaded and applied live everywhere.`,
        });
      }
    } finally {
      setUploadingTarget(null);
    }
  };

  const handleApplyAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusBanner(null);
    try {
      const res = await saveSiteSettings({
        siteName: siteName.trim() || 'iconpostbd',
        tagline: tagline.trim(),
        frontSlogan: frontSlogan.trim(),
        brandMarkText: brandMarkText.trim() || 'i',
        siteIconUrl: siteIconUrl.trim(),
        faviconUrl: faviconUrl.trim(),
        primaryColor: primaryColor || '#E1262D',
        secondaryColor: secondaryColor || '#0D47FF',
        headerBgColor: headerBgColor.trim(),
        headerTextColor: headerTextColor.trim(),
      });
      if (res?.ok === false) {
        setStatusBanner({ ok: false, msg: res.error || 'Failed to save brand identity settings.' });
      } else {
        setStatusBanner({
          ok: true,
          msg: 'Logo, icon, favicon, and site branding updated live.',
        });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Live Brand Logo, Icon & Favicon Manager"
    >
      <div className="w-full max-w-2xl bg-white dark:bg-[#111622] border border-[#ECEFF5] dark:border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-auto">
        <div className="px-5 py-4 border-b border-[#F1F5F9] dark:border-neutral-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#E1262D] text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white truncate">
                Live Logo, Icon &amp; Favicon Studio
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400 truncate">
                Changes apply immediately across Header, Footer, Browser Tab, Admin Portal &amp; PWA Manifest.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Brand Studio"
            className="w-9 h-9 rounded-xl bg-[#F5F6FA] dark:bg-neutral-800 text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleApplyAll} className="p-5 space-y-4 text-xs max-h-[80vh] overflow-y-auto">
          {statusBanner && (
            <div
              className={`px-3.5 py-2.5 rounded-xl border font-semibold ${
                statusBanner.ok
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
              }`}
            >
              {statusBanner.msg}
            </div>
          )}

          {/* Brand Identity Text, Front Slogan & Theme Colors */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-5">
              <label className="block font-semibold mb-1 text-slate-700 dark:text-neutral-200">
                Site Name
              </label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700"
              />
            </div>
            <div className="sm:col-span-5">
              <label className="block font-semibold mb-1 text-slate-700 dark:text-neutral-200">
                Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold mb-1 text-slate-700 dark:text-neutral-200">
                Mark / Accent
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  maxLength={3}
                  value={brandMarkText}
                  onChange={(e) => setBrandMarkText(e.target.value)}
                  className="w-11 min-h-[38px] px-2 text-center rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 font-bold"
                />
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  title="Primary Brand Color"
                  className="w-9 h-[38px] rounded cursor-pointer border border-neutral-200 dark:border-neutral-700 bg-transparent"
                />
              </div>
            </div>
            <div className="sm:col-span-12">
              <label className="block font-semibold mb-1 text-slate-700 dark:text-neutral-200">
                Frontpage Slogan (Displayed on Live Frontpage Banner)
              </label>
              <input
                type="text"
                value={frontSlogan}
                onChange={(e) => setFrontSlogan(e.target.value)}
                placeholder="সবার আগে, সঠিক সংবাদ · বাংলাদেশ ও আন্তর্জাতিক নিরপেক্ষ সংস্করণ"
                className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700"
              />
            </div>
            <div className="sm:col-span-12 grid grid-cols-3 gap-2.5">
              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-neutral-200">
                  Secondary Accent
                </label>
                <input
                  type="color"
                  value={secondaryColor || '#0D47FF'}
                  onChange={(e) => setSecondaryColor(e.target.value)}
                  className="w-full h-9 rounded cursor-pointer border border-neutral-200 dark:border-neutral-700 bg-transparent"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-neutral-200">
                  Header Background
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={headerBgColor || '#FFFFFF'}
                    onChange={(e) => setHeaderBgColor(e.target.value)}
                    className="w-full h-9 rounded cursor-pointer border border-neutral-200 dark:border-neutral-700 bg-transparent"
                  />
                  {headerBgColor && (
                    <button
                      type="button"
                      onClick={() => setHeaderBgColor('')}
                      className="text-[10px] text-slate-500 hover:text-rose-600 cursor-pointer shrink-0"
                    >
                      Auto
                    </button>
                  )}
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-neutral-200">
                  Header Text
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={headerTextColor || '#171717'}
                    onChange={(e) => setHeaderTextColor(e.target.value)}
                    className="w-full h-9 rounded cursor-pointer border border-neutral-200 dark:border-neutral-700 bg-transparent"
                  />
                  {headerTextColor && (
                    <button
                      type="button"
                      onClick={() => setHeaderTextColor('')}
                      className="text-[10px] text-slate-500 hover:text-rose-600 cursor-pointer shrink-0"
                    >
                      Auto
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Site Brand Logo & Icon */}
          <div className="p-3.5 rounded-xl bg-[#F8F9FD] dark:bg-neutral-950/70 border border-[#ECEFF5] dark:border-neutral-800 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white">
                Brand Logo &amp; Site Icon (Header, Footer, Admin, App Icon)
              </span>
              <button
                type="button"
                onClick={() => setSiteIconUrl(OFFICIAL_BRAND_LOGO_URL)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7C3AED] hover:underline cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Default Logo</span>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-24 h-14 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white flex items-center justify-center overflow-hidden shrink-0 p-1">
                {siteIconUrl ? (
                  <img
                    src={siteIconUrl}
                    alt="Brand Logo preview"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span
                    className="w-9 h-9 rounded flex items-center justify-center text-white font-display font-black text-base"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {brandMarkText || 'i'}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <input
                  type="text"
                  value={siteIconUrl}
                  onChange={(e) => setSiteIconUrl(e.target.value)}
                  placeholder="/assets/aistudio/IMG-20261205-WA0015_b066a101.jpg or https://..."
                  className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 font-mono text-[11px]"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-[#7C3AED] font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#7C3AED]" />
                    <span>
                      {uploadingTarget === 'siteIcon' ? 'Uploading...' : 'Upload New Logo'}
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif,image/x-icon,image/vnd.microsoft.icon,.jfif,.ico"
                      className="hidden"
                      onChange={(e) => void handleUpload(e, 'siteIcon')}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setPickerTarget((prev) => (prev === 'siteIcon' ? null : 'siteIcon'))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-[#0D47FF] font-semibold cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#0D47FF]" />
                    <span>Pick from Library</span>
                  </button>
                  {siteIconUrl && (
                    <button
                      type="button"
                      onClick={() => setFaviconUrl(siteIconUrl)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 font-semibold text-slate-700 dark:text-neutral-200 cursor-pointer"
                    >
                      <span>Use as Favicon too</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Browser Tab Favicon */}
          <div className="p-3.5 rounded-xl bg-[#F8F9FD] dark:bg-neutral-950/70 border border-[#ECEFF5] dark:border-neutral-800 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white">
                Browser Tab Favicon (.ico / .png / .jpg / .webp)
              </span>
              <button
                type="button"
                onClick={() => setFaviconUrl(OFFICIAL_BRAND_FAVICON_URL)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7C3AED] hover:underline cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Default Favicon</span>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white flex items-center justify-center overflow-hidden shrink-0 p-1.5">
                <img
                  src={faviconUrl || OFFICIAL_BRAND_FAVICON_URL}
                  alt="Browser Favicon preview"
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <input
                  type="text"
                  value={faviconUrl}
                  onChange={(e) => setFaviconUrl(e.target.value)}
                  placeholder="/assets/aistudio/WhatsApp_Image_2026-12-03_at_6.50.36_PM__1__8510fbb0.jpeg or /uploads/..."
                  className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 font-mono text-[11px]"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-[#7C3AED] font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#7C3AED]" />
                    <span>
                      {uploadingTarget === 'favicon' ? 'Uploading...' : 'Upload New Favicon'}
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/x-icon,image/vnd.microsoft.icon,image/webp,image/gif,.jfif,.ico"
                      className="hidden"
                      onChange={(e) => void handleUpload(e, 'favicon')}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setPickerTarget((prev) => (prev === 'favicon' ? null : 'favicon'))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-[#0D47FF] font-semibold cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#0D47FF]" />
                    <span>Pick from Library</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Media Library Visual Picker Drawer */}
          {pickerTarget && (
            <div className="p-3 rounded-xl border border-[#7C3AED]/40 bg-violet-50/40 dark:bg-violet-950/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white">
                  Select {pickerTarget === 'siteIcon' ? 'Brand Logo / Icon' : 'Tab Favicon'} from Media Library ({imageAssets.length})
                </span>
                <button
                  type="button"
                  onClick={() => setPickerTarget(null)}
                  className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Close Picker
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-40 overflow-y-auto pr-1">
                {imageAssets.map((item) => {
                  const selected =
                    pickerTarget === 'siteIcon'
                      ? siteIconUrl === item.url
                      : faviconUrl === item.url;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (pickerTarget === 'siteIcon') setSiteIconUrl(item.url);
                        else setFaviconUrl(item.url);
                        setPickerTarget(null);
                      }}
                      title={item.title || item.url}
                      className={`group relative rounded-lg border p-1 bg-white dark:bg-neutral-900 overflow-hidden cursor-pointer text-left ${
                        selected
                          ? 'border-[#7C3AED] ring-2 ring-[#7C3AED]/30'
                          : 'border-neutral-200 dark:border-neutral-700 hover:border-[#7C3AED]'
                      }`}
                    >
                      <img
                        src={item.url}
                        alt={item.title}
                        className="w-full h-12 object-contain rounded bg-white"
                      />
                      <div className="mt-1 truncate text-[10px] font-medium text-slate-700 dark:text-neutral-300">
                        {item.title}
                      </div>
                      {selected && (
                        <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#7C3AED] text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-2 border-t border-[#F1F5F9] dark:border-neutral-800 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                if (onOpenAppearanceTab) {
                  onOpenAppearanceTab();
                } else {
                  openCmsWorkspace('appearance', { area: 'header' });
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 font-semibold text-slate-700 dark:text-neutral-200 hover:border-[#7C3AED] cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Full Appearance Studio</span>
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 font-semibold text-slate-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 cursor-pointer"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#E1262D] hover:opacity-95 text-white font-bold shadow-xs cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Applying Live...' : 'Save & Apply Live'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
