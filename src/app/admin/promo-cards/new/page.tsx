// src/app/admin/promo-cards/new/page.tsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PromoCard, PromoCardType } from '@/lib/types';
import ImageUpload from '@/components/admin/ImageUpload';

export default function NewPromoCardPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  
  const [card, setCard] = useState<Partial<PromoCard>>({
    type: 'banner',
    title: '',
    subtitle: '',
    description: '',
    image: '',
    link: '',
    qrCode: '',
    order: 0,
    isActive: true
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!card.image) return alert('Vui lòng tải ảnh lên');
    setSaving(true);

    try {
      const res = await fetch('/api/admin/promo-cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(card),
      });

      if (res.ok) {
        router.push('/admin/promo-cards');
      } else {
        alert('Lỗi khi lưu thẻ');
      }
    } catch (error) {
      alert('Lỗi kết nối server');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h1 className="text-2xl font-bold mb-6">Thêm thẻ quảng cáo mới</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Loại thẻ</label>
          <select 
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            value={card.type}
            onChange={(e) => setCard({ ...card, type: e.target.value as PromoCardType })}
          >
            <option value="zalo_group">Nhóm Zalo (Có QR)</option>
            <option value="branding">Thương hiệu (Logo + Tên)</option>
            <option value="banner">Banner (Hình ảnh + Link)</option>
            <option value="voucher">Hướng dẫn Voucher</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
          <input
            type="text"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            value={card.title}
            onChange={(e) => setCard({ ...card, title: e.target.value })}
          />
        </div>

        {card.type === 'zalo_group' && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Tên nhóm / Subtitle</label>
            <input
              type="text"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
              value={card.subtitle}
              onChange={(e) => setCard({ ...card, subtitle: e.target.value })}
            />
          </div>
        )}

        <ImageUpload 
          label="Hình ảnh chính (Banner/Logo)" 
          currentImage={card.image}
          onUploadSuccess={(url) => setCard({ ...card, image: url })} 
        />

        {card.type === 'zalo_group' && (
          <ImageUpload 
            label="Mã QR Zalo" 
            currentImage={card.qrCode || ''}
            onUploadSuccess={(url) => setCard({ ...card, qrCode: url })} 
          />
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700">Đường dẫn (Link)</label>
          <input
            type="text"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            value={card.link}
            onChange={(e) => setCard({ ...card, link: e.target.value })}
            placeholder="https://..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Thứ tự</label>
            <input
              type="number"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
              value={card.order}
              onChange={(e) => setCard({ ...card, order: parseInt(e.target.value) })}
            />
          </div>
          <div className="flex items-center mt-6">
            <input
              type="checkbox"
              id="isActive"
              checked={card.isActive}
              onChange={(e) => setCard({ ...card, isActive: e.target.checked })}
              className="h-4 w-4 border-gray-300 rounded"
            />
            <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">Hoạt động</label>
          </div>
        </div>

        <div className="pt-4 flex space-x-3">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Đang lưu...' : 'Thêm mới'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}
