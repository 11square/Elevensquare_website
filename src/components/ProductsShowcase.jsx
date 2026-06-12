import React from 'react';
import { Link } from 'react-router-dom';

const ProductsShowcase = () => {
  return (
    <section id="products" className="section section-alt">
      <div className="container">
        <div className="section-head text-center reveal">
          <span className="eyebrow">Our Products</span>
          <h2 className="section-title">Two platforms. Two industries. One goal.</h2>
          <p className="section-sub">
            Each product is purpose-built for one industry's real workflows — not a
            generic tool with your logo on it. Both run on web and mobile, with
            role-based access for everyone from owners to field teams.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-md">
          {/* ── MES Pro ── */}
          <div className="product-card blue reveal">
            <div>
              <span className="tag tag-blue">Manufacturing</span>
            </div>
            <h3>MES Pro</h3>
            <p className="product-type">Manufacturing Execution System</p>
            <p>
              A real-time view of your entire factory. MES Pro tracks every machine,
              order, and operator on the shop floor as it happens — so production
              decisions are based on live data instead of yesterday's Excel sheet.
            </p>
            <ul className="check-list blue">
              <li>Live production, machine &amp; job tracking on one dashboard</li>
              <li>OEE, downtime &amp; rejection analytics with reason codes</li>
              <li>Inventory, warehouse &amp; dispatch management</li>
              <li>Digital work orders, scheduling &amp; capacity planning</li>
              <li>AI alerts &amp; automated shift reports on WhatsApp / email</li>
            </ul>
            <p className="best-for">
              <strong>Best for:</strong> factories, machine shops, fabrication units, and
              production-driven businesses of any size.
            </p>
            <div className="flex gap-sm flex-wrap" style={{ marginTop: 'auto' }}>
              <Link to="/products/mes-pro" className="btn btn-blue">
                Explore MES Pro →
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Request a Demo
              </Link>
            </div>
          </div>

          {/* ── ARC Pro ── */}
          <div className="product-card amber reveal reveal-delay-1">
            <div>
              <span className="tag tag-amber">Interior Design &amp; Architecture</span>
            </div>
            <h3>ARC Pro</h3>
            <p className="product-type">ERP for Interior Design Firms &amp; Architectural Studios</p>
            <p>
              The complete operating system for interior projects — from the first lead
              to the final handover. Design approvals, BOQs, procurement, site
              execution, workforce, and billing all live in one connected platform.
            </p>
            <ul className="check-list amber">
              <li>Project, task &amp; design-approval workflow management</li>
              <li>Automated BOQ generation with master libraries</li>
              <li>Site supervision mobile app — attendance, photos, issues</li>
              <li>Vendor procurement, materials &amp; logistics tracking</li>
              <li>CRM, quotations, invoicing &amp; finance in one place</li>
            </ul>
            <p className="best-for">
              <strong>Best for:</strong> interior design firms, architectural studios,
              and fit-out / turnkey contractors.
            </p>
            <div className="flex gap-sm flex-wrap" style={{ marginTop: 'auto' }}>
              <Link to="/products/arc-pro" className="btn btn-amber">
                Explore ARC Pro →
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Request a Demo
              </Link>
            </div>
          </div>
        </div>

        <div className="text-center reveal" style={{ marginTop: '3rem' }}>
          <Link to="/products" style={{ color: 'var(--color-text-muted)', fontSize: '1rem', borderBottom: '1px solid var(--color-border-strong)', paddingBottom: '2px', transition: 'color 0.2s' }}>
            See the full products overview →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsShowcase;
