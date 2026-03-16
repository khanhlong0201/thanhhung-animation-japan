// src/app/admin/categories/new/page.tsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Category } from '@/lib/types';
import Link from 'next/link';

export default function NewCategoryPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  
  const [category, setCategory] = useState<Partial<Category>>({
    name: '',
    slug: '',
    order: 0,
    isActive: true
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(category),
      });

      if (res.ok) {
        router.push('/admin/categories');
      } else {
        alert('Lỗi khi tạo danh mục');
      }
    } catch (error) {
      alert('Lỗi kết nối server');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <header className="header">
        <div>
          <h1 className="pageTitle">Thêm danh mục mới</h1>
          <p className="pageDescription">Tạo phân loại mới cho sản phẩm của bạn.</p>
        </div>
        <Link href="/admin/categories" className="btn btnOutline">Hủy</Link>
      </header>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="formGroup">
            <label className="label">Tên danh mục</label>
            <input
              type="text"
              required
              className="input"
              value={category.name}
              onChange={(e) => setCategory({ ...category, name: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-') })}
              placeholder="Ví dụ: Mô hình Marvel, Figure Anime..."
            />
          </div>

          <div className="formGroup">
            <label className="label">Slug (Đường dẫn)</label>
            <input
              type="text"
              required
              className="input"
              value={category.slug}
              onChange={(e) => setCategory({ ...category, slug: e.target.value })}
              placeholder="mo-hinh-marvel"
            />
          </div>

          <div className="formGroup">
            <label className="label">Thứ tự hiển thị</label>
            <input
              type="number"
              className="input"
              value={category.order}
              onChange={(e) => setCategory({ ...category, order: parseInt(e.target.value) })}
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isActive"
              className="w-4 h-4"
              checked={category.isActive}
              onChange={(e) => setCategory({ ...category, isActive: e.target.checked })}
            />
            <label htmlFor="isActive" className="label mb-0">
              Kích hoạt hiển thị
            </label>
          </div>

          <div className="pt-6">
            <button
              type="submit"
              disabled={saving}
              className="btn btnPrimary w-full"
            >
              {saving ? 'Đang tạo mới...' : 'Thêm danh mục'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
