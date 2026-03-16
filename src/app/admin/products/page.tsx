// src/app/admin/products/page.tsx
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Product, Category } from '@/lib/types';

export default function ProductManagement() {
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
        setProducts(await pRes.json());
        setCategories(await cRes.json());
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-10 text-center">Đang tải...</div>;

  return (
    <div className="space-y-6">
      <header className="header">
        <div>
          <h1 className="pageTitle">Danh sách sản phẩm</h1>
          <p className="pageDescription">Quản lý kho hàng và thông tin chi tiết.</p>
        </div>
        <Link href="/admin/products/new" className="btn btnPrimary">
          + Sản phẩm mới
        </Link>
      </header>

      <div className="tableWrapper">
        <table className="table">
          <thead>
            <tr>
              <th className="colThumb">Hình ảnh</th>
              <th>Tên sản phẩm</th>
              <th className="colPrice">Giá</th>
              <th>Danh mục</th>
              <th className="colCenter">Nổi bật</th>
              <th className="colActions">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td className="colThumb">
                  <img 
                    src={product.images[0]} 
                    alt="" 
                    className="tableThumb"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/100x100/f1f5f9/94a3b8?text=SP`;
                    }}
                  />
                </td>
                <td className="font-semibold">{product.name}</td>
                <td className="colPrice text-gray-600">{product.priceDisplay}</td>
                <td>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {categories.find(c => c.id === product.categoryId)?.name || 'N/A'}
                  </span>
                </td>
                <td className="colCenter">
                   {product.isFeatured ? (
                     <span className="text-amber-500">⭐</span>
                   ) : (
                     <span className="text-gray-300">-</span>
                   )}
                </td>
                <td className="colActions">
                  <div className="actionLinks justify-end">
                    <Link 
                      href={`/admin/products/${product.id}/edit`} 
                      className="editLink"
                    >
                      <span>✏️</span> Sửa
                    </Link>
                    <button 
                      onClick={async () => {
                        if (confirm('Xóa sản phẩm này?')) {
                          await fetch(`/api/admin/products?id=${product.id}`, { method: 'DELETE' });
                          const res = await fetch('/api/admin/products');
                          setProducts(await res.json());
                        }
                      }}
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
