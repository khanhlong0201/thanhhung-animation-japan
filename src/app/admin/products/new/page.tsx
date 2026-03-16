// src/app/admin/products/new/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Category, ProductStatus, ProductCondition } from '@/lib/types';
import ImageUpload from '@/components/admin/ImageUpload';
import Link from 'next/link';

export default function NewProduct() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    categoryId: '',
    price: 0,
    priceDisplay: '',
    images: [] as string[],
    description: '',
    status: 'in_stock' as ProductStatus,
    condition: 'new_with_box' as ProductCondition,
    height: '',
    order: 0,
    isActive: true,
    isFeatured: false
  });

  useEffect(() => {
    fetch('/api/admin/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.categoryId) return alert('Vui lòng chọn danh mục');
    if (formData.images.length === 0) return alert('Vui lòng tải ảnh lên');
    
    setIsSaving(true);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/products');
      } else {
        const errorData = await res.json().catch(() => ({}));
        alert(`Lỗi khi lưu sản phẩm: ${errorData.details || errorData.error || res.statusText}`);
      }
    } catch (err) {
      alert(`Lỗi kết nối server: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <header className="header">
        <div>
          <h1 className="pageTitle">Thêm sản phẩm mới</h1>
          <p className="pageDescription">Nhập thông tin chi tiết mô hình đồ chơi.</p>
        </div>
        <Link href="/admin/products" className="btn btnOutline">Hủy và quay lại</Link>
      </header>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold mb-4">Thông tin cơ bản</h3>
            <div className="space-y-4">
              <div className="formGroup">
                <label className="label">Tên sản phẩm</label>
                <input 
                  type="text" 
                  required 
                  className="input" 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-')})} 
                  placeholder="Ví dụ: Luffy Gear 5 Resin"
                />
              </div>
              <div className="formGroup">
                <label className="label">Mô tả sản phẩm</label>
                <textarea 
                  className="input" 
                  rows={5} 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="Mô tả chi tiết về kích thước, chất liệu..."
                ></textarea>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold mb-4">Hình ảnh</h3>
            <ImageUpload 
              label="Tải ảnh sản phẩm chính" 
              currentImage={formData.images[0]}
              onUploadSuccess={(url) => setFormData({ ...formData, images: [url] })} 
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold mb-4">Giá & Kho</h3>
            <div className="space-y-4">
              <div className="formGroup">
                <label className="label">Giá sản phẩm (VNĐ)</label>
                <input type="number" className="input" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} required />
              </div>
              <div className="formGroup">
                <label className="label">Giá hiển thị (VD: 5m5)</label>
                <input type="text" className="input" value={formData.priceDisplay} onChange={e => setFormData({...formData, priceDisplay: e.target.value})} required />
              </div>
              <div className="formGroup">
                <label className="label">Danh mục</label>
                <select className="input" value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})} required>
                  <option value="">Chọn danh mục...</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold mb-4">Tùy chọn hiển thị</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input type="checkbox" id="isFeatured" checked={formData.isFeatured} onChange={e => setFormData({...formData, isFeatured: e.target.checked})} />
                <label htmlFor="isFeatured" className="label mb-0">Sản phẩm nổi bật</label>
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="isActive" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} />
                <label htmlFor="isActive" className="label mb-0">Đang hoạt động</label>
              </div>
              <button 
                type="submit" 
                disabled={isSaving} 
                className="btn btnPrimary w-full mt-4"
              >
                {isSaving ? 'Đang lưu...' : 'Lưu sản phẩm'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
