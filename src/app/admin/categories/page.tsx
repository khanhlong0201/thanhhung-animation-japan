// src/app/admin/categories/page.tsx
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Category } from '@/lib/types';

export default function CategoryManagement() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/admin/categories');
      setCategories(await res.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Xóa danh mục này? Ảnh này sẽ không thể hoàn tác.')) return;
    await fetch(`/api/admin/categories?id=${id}`, { method: 'DELETE' });
    fetchCategories();
  };

  if (loading) return <div className="p-10 text-center">Đang tải...</div>;

  return (
    <div className="space-y-6">
      <header className="header">
        <div>
          <h1 className="pageTitle">Quản lý danh mục</h1>
          <p className="pageDescription">Sắp xếp và phân loại sản phẩm của bạn.</p>
        </div>
        <Link href="/admin/categories/new" className="btn btnPrimary">
          + Danh mục mới
        </Link>
      </header>

      <div className="tableWrapper">
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: '80px' }}>ID</th>
              <th>Tên danh mục</th>
              <th className="colCenter" style={{ width: '100px' }}>Thứ tự</th>
              <th className="colCenter" style={{ width: '120px' }}>Trạng thái</th>
              <th className="colActions">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td className="text-gray-400 font-mono text-xs">{cat.id}</td>
                <td className="font-semibold text-base">{cat.name}</td>
                <td className="colCenter">{cat.order}</td>
                <td className="colCenter">
                  <span className={`badge ${cat.isActive ? 'badgeSuccess' : 'badgeWarning'}`}>
                    {cat.isActive ? 'Hiển thị' : 'Ẩn'}
                  </span>
                </td>
                <td className="colActions">
                  <div className="actionLinks justify-end">
                    <Link 
                      href={`/admin/categories/${cat.id}/edit`} 
                      className="editLink"
                    >
                      <span>✏️</span> Sửa
                    </Link>
                    <button 
                      onClick={() => handleDelete(cat.id)}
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
