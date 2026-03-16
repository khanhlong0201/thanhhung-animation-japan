'use client';
import { useState, useEffect } from 'react';
import { SiteConfig, SocialLink } from '@/lib/types';
import ImageUpload from '@/components/admin/ImageUpload';
import { useRouter } from 'next/navigation';

export default function Settings() {
  const router = useRouter();
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(res => res.json())
      .then(data => setConfig(data));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;

    setIsSaving(true);
    setMessage({ text: '', type: '' });

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });

      if (res.ok) {
        setMessage({ text: 'Lưu cài đặt thành công!', type: 'success' });
        router.refresh();
      } else {
        const errorData = await res.json().catch(() => ({}));
        setMessage({ text: `Lỗi: ${errorData.error || 'Không thể lưu cài đặt'}`, type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Lỗi kết nối server', type: 'error' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSocialChange = (index: number, field: keyof SocialLink, value: string) => {
    if (!config) return;
    const newLinks = [...config.socialLinks];
    newLinks[index] = { ...newLinks[index], [field]: value };
    setConfig({ ...config, socialLinks: newLinks });
  };

  const addSocialLink = () => {
    if (!config) return;
    setConfig({
      ...config,
      socialLinks: [...config.socialLinks, { platform: 'other', url: '', label: '' }]
    });
  };

  const removeSocialLink = (index: number) => {
    if (!config) return;
    const newLinks = config.socialLinks.filter((_, i) => i !== index);
    setConfig({ ...config, socialLinks: newLinks });
  };

  if (!config) return <div className="p-8">Đang tải cài đặt...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <header className="header mb-8">
        <div>
          <h1 className="pageTitle">Cài đặt hệ thống</h1>
          <p className="pageDescription">Quản lý thông tin chung, màu sắc và liên kết của cửa hàng.</p>
        </div>
      </header>

      {message.text && (
        <div className={`p-4 mb-6 rounded-lg font-medium ${message.type === 'success' ? 'bg-green-100 text-green-800 border-l-4 border-green-500' : 'bg-red-100 text-red-800 border-l-4 border-red-500'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Cột trái: Thông tin cơ bản & Avatar */}
          <div className="md:col-span-2 space-y-6">
            <div className="card">
              <h3 className="text-lg font-bold mb-4 text-[#1f2937]">Thông tin cửa hàng</h3>
              <div className="space-y-4">
                <div className="formGroup">
                  <label className="label">Tên cửa hàng</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={config.shopName} 
                    onChange={e => setConfig({...config, shopName: e.target.value})} 
                    required 
                  />
                </div>
                <div className="formGroup">
                  <label className="label">Giới thiệu ngắn (Bio)</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={config.bio} 
                    onChange={e => setConfig({...config, bio: e.target.value})} 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="formGroup">
                    <label className="label">Số điện thoại (Zalo)</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={config.zaloNumber} 
                      onChange={e => setConfig({...config, zaloNumber: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="formGroup">
                    <label className="label">Địa chỉ</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={config.location} 
                      onChange={e => setConfig({...config, location: e.target.value})} 
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-[#1f2937]">Liên kết mạng xã hội</h3>
                <button type="button" onClick={addSocialLink} className="btn btnOutline text-xs py-1 px-3">
                  + Thêm liên kết
                </button>
              </div>
              <div className="space-y-4">
                {config.socialLinks.map((link, index) => (
                  <div key={index} className="flex gap-3 items-start bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex-1 space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <select 
                          className="input !py-2" 
                          value={link.platform}
                          onChange={(e) => handleSocialChange(index, 'platform', e.target.value)}
                        >
                          <option value="facebook">Facebook</option>
                          <option value="instagram">Instagram</option>
                          <option value="tiktok">Tiktok</option>
                          <option value="youtube">Youtube</option>
                          <option value="zalo">Zalo</option>
                          <option value="other">Khác</option>
                        </select>
                        <input 
                          type="text" 
                          placeholder="Tiêu đề hiển thị (Vd: Khám phá Tiktok)" 
                          className="input !py-2" 
                          value={link.label}
                          onChange={(e) => handleSocialChange(index, 'label', e.target.value)}
                        />
                      </div>
                      <input 
                        type="url" 
                        placeholder="Đường dẫn URL (https://...)" 
                        className="input !py-2" 
                        value={link.url}
                        onChange={(e) => handleSocialChange(index, 'url', e.target.value)}
                        required
                      />
                    </div>
                    <button type="button" onClick={() => removeSocialLink(index)} className="deleteBtn p-2 hover:bg-red-50 rounded-md mt-1" title="Xóa">
                      🗑️
                    </button>
                  </div>
                ))}
                {config.socialLinks.length === 0 && (
                  <p className="text-gray-500 italic text-sm text-center py-4">Chưa có liên kết nào được thêm.</p>
                )}
              </div>
            </div>
          </div>

          {/* Cột phải: Avatar & Màu sắc */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-bold mb-4 text-[#1f2937]">Ảnh đại diện (Logo)</h3>
              <ImageUpload
                label="Cập nhật Logo"
                currentImage={config.avatar}
                onUploadSuccess={(url) => setConfig({ ...config, avatar: url })}
              />
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-4 text-[#1f2937]">Màu sắc giao diện</h3>
              <div className="space-y-4">
                <div className="formGroup">
                  <label className="label">Màu nền chính (Theme Color)</label>
                  <div className="flex gap-3">
                    <input 
                      type="color" 
                      className="h-10 w-16 p-1 cursor-pointer rounded-md border border-gray-300" 
                      value={config.themeColor} 
                      onChange={e => setConfig({...config, themeColor: e.target.value})} 
                    />
                    <input 
                      type="text" 
                      className="input flex-1 font-mono text-sm" 
                      value={config.themeColor} 
                      onChange={e => setConfig({...config, themeColor: e.target.value})} 
                    />
                  </div>
                </div>
                <div className="formGroup">
                  <label className="label">Màu nhấn chủ đạo (Accent Color)</label>
                  <div className="flex gap-3">
                    <input 
                      type="color" 
                      className="h-10 w-16 p-1 cursor-pointer rounded-md border border-gray-300" 
                      value={config.accentColor} 
                      onChange={e => setConfig({...config, accentColor: e.target.value})} 
                    />
                    <input 
                      type="text" 
                      className="input flex-1 font-mono text-sm" 
                      value={config.accentColor} 
                      onChange={e => setConfig({...config, accentColor: e.target.value})} 
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="sticky top-6">
              <button 
                type="submit" 
                disabled={isSaving} 
                className="btn btnPrimary w-full py-3 text-base shadow-lg hover:shadow-xl transition-all"
              >
                {isSaving ? '⏳ Đang lưu thay đổi...' : '💾 Lưu Cài Đặt'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
