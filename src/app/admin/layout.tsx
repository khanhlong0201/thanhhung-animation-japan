// src/app/admin/layout.tsx
import './admin.css';
import Link from 'next/link';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Quy Lớn Figures - Admin Hub',
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="adminLayout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebarTitle">
          <span>QL</span> Figures Admin
        </div>
        <nav className="nav">
          <ul>
            <li>
              <Link href="/admin" className="navLink">
                <span className="icon">📊</span> Tổng quan
              </Link>
            </li>
            <li>
              <Link href="/admin/products" className="navLink">
                <span className="icon">📦</span> Sản phẩm
              </Link>
            </li>
            <li>
              <Link href="/admin/categories" className="navLink">
                <span className="icon">📁</span> Danh mục
              </Link>
            </li>
            <li>
              <Link href="/admin/promo-cards" className="navLink">
                <span className="icon">✨</span> Thẻ quảng cáo
              </Link>
            </li>
            <li>
              <Link href="/admin/settings" className="navLink">
                <span className="icon">⚙️</span> Cài đặt
              </Link>
            </li>
          </ul>
        </nav>
        <div style={{ padding: '24px', borderTop: '1px solid #1e293b' }}>
          <Link href="/" className="navLink" target="_blank" style={{ color: '#fbbf24' }}>
             🚀 Xem trang chủ ↗
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main">
        {children}
      </main>
    </div>
  );
}
