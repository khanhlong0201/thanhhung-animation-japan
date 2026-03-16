// src/app/admin/categories/[id]/edit/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Category } from '@/lib/types';
import Link from 'next/link';

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [category, setCategory] = useState<Partial<Category>>({
    name: '',
    slug: '',
    order: 0,
    isActive: true
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch('/api/admin/categories');
        const data: Category[] = await res.json();
        const found = data.find(c => c.id === id);
        if (found) {
          setCategory(found);
        } else {
          alert('Không tìm thấy danh mục');
          router.push('/admin/categories');
        }
      } catch (error) {
        console.error('Failed to fetch category:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch('/api/admin/categories', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(category),
      });

      if (res.ok) {
        router.push('/admin/categories');
      } else {
        alert('Lỗi khi lưu danh mục');
      }
    } catch (error) {
      alert('Lỗi kết nối server');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-10 text-center">Đang tải...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <header className="header">
        <div>
          <h1 className="pageTitle">Chỉnh sửa danh mục</h1>
          <p className="pageDescription">Cập nhật thông tin phân loại sản phẩm.</p>
        </div>
        <Link href="/admin/categories" className="btn btnOutline">Quay lại</Link>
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
              placeholder="Ví dụ: One Piece, Dragon Ball..."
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
              placeholder="one-piece"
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
              Hiển thị danh mục trên trang chủ
            </label>
          </div>

          <div className="pt-6 flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="btn btnPrimary flex-1"
            >
              {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="btn btnOutline flex-1"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
