// src/app/admin/promo-cards/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PromoCard } from '@/lib/types';

export default function PromoCardsAdmin() {
  const [cards, setCards] = useState<PromoCard[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCards = async () => {
    try {
      const res = await fetch('/api/admin/promo-cards');
      const data = await res.json();
      setCards(data);
    } catch (error) {
      console.error('Failed to fetch promo cards:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa thẻ này?')) return;
    try {
      const res = await fetch(`/api/admin/promo-cards?id=${id}`, { method: 'DELETE' });
      if (res.ok) fetchCards();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="p-10 text-center">Đang tải...</div>;

  return (
    <div className="space-y-8">
      <header className="header">
        <div>
          <h1 className="pageTitle">Thẻ quảng cáo (Footer)</h1>
          <p className="pageDescription">Tùy chỉnh các nội dung quảng bá ở chân trang chủ.</p>
        </div>
        <Link href="/admin/promo-cards/new" className="btn btnPrimary">
          + Thêm thẻ mới
        </Link>
      </header>

      <div className="tableWrapper">
        <table className="table">
          <thead>
            <tr>
              <th className="colThumb">Preview</th>
              <th>Tiêu đề / Loại</th>
              <th className="colCenter" style={{ width: '100px' }}>Thứ tự</th>
              <th className="colCenter" style={{ width: '120px' }}>Trạng thái</th>
              <th className="colActions">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card) => (
              <tr key={card.id}>
                <td className="colThumb">
                  <img 
                    src={card.image} 
                    alt="" 
                    className="tableThumb" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/100x100/f1f5f9/94a3b8?text=Card`;
                    }}
                  />
                </td>
                <td className="font-semibold">
                  <div>{card.title || '(Không tiêu đề)'}</div>
                  <div className="text-xs text-gray-400 capitalize font-normal">{card.type.replace('_', ' ')}</div>
                </td>
                <td className="colCenter font-mono">{card.order}</td>
                <td className="colCenter">
                  <span className={`badge ${card.isActive ? 'badgeSuccess' : 'badgeWarning'}`}>
                    {card.isActive ? 'Đang hiện' : 'Đã ẩn'}
                  </span>
                </td>
                <td className="colActions">
                  <div className="actionLinks justify-end">
                    <Link 
                      href={`/admin/promo-cards/${card.id}/edit`} 
                      className="editLink"
                    >
                      <span>✏️</span> Sửa
                    </Link>
                    <button 
                      onClick={() => handleDelete(card.id)} 
                      className="deleteBtn"
                    >
                      <span>🗑️</span> Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
