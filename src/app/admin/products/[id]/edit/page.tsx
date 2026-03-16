// src/app/admin/products/[id]/edit/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Category, Product, ProductStatus, ProductCondition } from '@/lib/types';
import ImageUpload from '@/components/admin/ImageUpload';
import Link from 'next/link';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState<Product | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cRes, pRes] = await Promise.all([
          fetch('/api/admin/categories'),
          fetch('/api/admin/products')
        ]);
        const cats = await cRes.json();
        const prods: Product[] = await pRes.json();
        const found = prods.find(p => p.id === id);
        
        setCategories(cats);
        if (found) {
          setFormData(found);
        } else {
          alert('Không tìm thấy sản phẩm');
          router.push('/admin/products');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    if (!formData.categoryId) return alert('Vui lòng chọn danh mục');
    
    setIsSaving(true);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/products');
      } else {
        alert('Lỗi khi cập nhật sản phẩm');
      }
    } catch (err) {
      alert('Lỗi kết nối server');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading || !formData) return <div className="p-10 text-center">Đang tải...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <header className="header">
        <div>
          <h1 className="pageTitle">Chỉnh sửa sản phẩm</h1>
          <p className="pageDescription">Cập nhật thông tin chi tiết cho product ID: {id}</p>
        </div>
        <Link href="/admin/products" className="btn btnOutline">Hủy</Link>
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
                />
              </div>
              <div className="formGroup">
                <label className="label">Mô tả sản phẩm</label>
                <textarea 
                  className="input" 
                  rows={5} 
                  value={formData.description || ''} 
                  onChange={e => setFormData({...formData, description: e.target.value})}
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
                {isSaving ? 'Đang lưu...' : 'Cập nhật sản phẩm'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
