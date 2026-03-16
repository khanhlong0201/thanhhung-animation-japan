// src/app/admin/page.tsx
'use client';
import { useEffect, useState } from 'react';
import { Product, Category } from '@/lib/types';
import Link from 'next/link';

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, cRes] = await Promise.all([
          fetch('/api/admin/products'),
          fetch('/api/admin/categories')
        ]);
        const [pData, cData] = await Promise.all([pRes.json(), cRes.json()]);
        setProducts(pData);
        setCategories(cData);
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-10 text-center">Đang tải dữ liệu...</div>;

  return (
    <div className="space-y-8">
      <header className="header">
        <div>
          <h1 className="pageTitle">Tổng quan cửa hàng</h1>
          <p className="pageDescription">Chào mừng bạn quay lại trang quản trị.</p>
        </div>
        <div className="flex gap-3">
           <Link href="/admin/products/new" className="btn btnPrimary">+ Thêm sản phẩm</Link>
        </div>
      </header>

      <div className="statsGrid">
        <div className="card statCard">
          <span className="statLabel">Tổng số sản phẩm</span>
          <span className="statValue">{products.length}</span>
          <span className="text-sm text-green-600 font-medium">✨ Đang hoạt động</span>
        </div>
        <div className="card statCard">
          <span className="statLabel">Danh mục sản phẩm</span>
          <span className="statValue">{categories.length}</span>
          <span className="text-sm text-blue-600 font-medium">📁 Phân loại tốt</span>
        </div>
        <div className="card statCard">
          <span className="statLabel">Sản phẩm nổi bật</span>
          <span className="statValue">{products.filter(p => p.isFeatured).length}</span>
          <span className="text-sm text-amber-600 font-medium">⭐ Ưu tiên hiển thị</span>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-6">Sản phẩm mới thêm gần đây</h2>
        <div className="tableWrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Giá</th>
                <th>Danh mục</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 5).map(p => (
                <tr key={p.id}>
                  <td className="font-medium">{p.name}</td>
                  <td>{p.priceDisplay}</td>
                  <td>{categories.find(c => c.id === p.categoryId)?.name || 'N/A'}</td>
                  <td>
                    <span className={`badge ${p.isActive ? 'badgeSuccess' : 'badgeWarning'}`}>
                      {p.isActive ? 'Đang bán' : 'Ẩn'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 text-center">
          <Link href="/admin/products" className="text-primary-blue font-semibold hover:underline">
            Xem toàn bộ danh sách →
          </Link>
        </div>
      </div>
    </div>
  );
}
