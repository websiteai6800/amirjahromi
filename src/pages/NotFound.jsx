import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta.js';

export default function NotFound() {
  usePageMeta('صفحه پیدا نشد');
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <span className="notfound__code">۴۰۴</span>
        <h1>این صفحه پیدا نشد</h1>
        <p>ممکن است نشانی تغییر کرده باشد یا صفحه حذف شده باشد.</p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary">
            بازگشت به صفحه اصلی
          </Link>
          <Link to="/contact" className="btn btn--ghost">
            تماس با ما
          </Link>
        </div>
      </div>
    </section>
  );
}
