// src/app/admin/promo-cards/[id]/edit/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { PromoCard, PromoCardType } from '@/lib/types';
import ImageUpload from '@/components/admin/ImageUpload';
import Link from 'next/link';

export default function EditPromoCardPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [card, setCard] = useState<PromoCard | null>(null);

  useEffect(() => {
    const fetchCard = async () => {
      try {
        const res = await fetch('/api/admin/promo-cards');
        const data: PromoCard[] = await res.json();
        const found = data.find(c => c.id === id);
        if (found) {
          setCard(found);
        } else {
          alert('Không tìm thấy thẻ');
          router.push('/admin/promo-cards');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCard();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!card) return;
    setSaving(true);

    try {
      const res = await fetch('/api/admin/promo-cards', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(card),
      });

      if (res.ok) {
        router.push('/admin/promo-cards');
      } else {
        alert('Lỗi khi cập nhật thẻ');
      }
    } catch (error) {
      alert('Lỗi kết nối server');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !card) return <div className="p-10 text-center">Đang tải...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <header className="header">
        <div>
          <h1 className="pageTitle">Sửa thẻ quảng cáo</h1>
          <p className="pageDescription">Cập nhật nội dung thẻ ID: {id}</p>
        </div>
        <Link href="/admin/promo-cards" className="btn btnOutline">Hủy</Link>
      </header>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Loại thẻ</label>
          <select 
            className="input"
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
          <label className="label">Tiêu đề</label>
          <input
            type="text"
            className="input"
            value={card.title || ''}
            onChange={(e) => setCard({ ...card, title: e.target.value })}
          />
        </div>

        {card.type === 'zalo_group' && (
          <div>
            <label className="label">Tên nhóm / Subtitle</label>
            <input
              type="text"
              className="input"
              value={card.subtitle || ''}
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
          <label className="label">Đường dẫn (Link)</label>
          <input
            type="text"
            className="input"
            value={card.link || ''}
            onChange={(e) => setCard({ ...card, link: e.target.value })}
            placeholder="https://..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Thứ tự</label>
            <input
              type="number"
              className="input"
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
            <label htmlFor="isActive" className="ml-2 label mb-0">Hoạt động</label>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={saving}
            className="btn btnPrimary w-full"
          >
            {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
        </div>
      </form>
    </div>
  );
}
