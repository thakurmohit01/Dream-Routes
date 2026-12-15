import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Packages from './pages/Packages.jsx';
import PackageDetail from './pages/PackageDetail.jsx';
import Gallery from './pages/Gallery.jsx';
import Blog from './pages/Blog.jsx';
import BlogDetail from './pages/BlogDetail.jsx';
import Book from './pages/Book.jsx';
import MyBookings from './pages/MyBookings.jsx';
import BookingDetail from './pages/BookingDetail.jsx';
import Contact from './pages/Contact.jsx';

function NotFound() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Page not found</h1>
          <p>The page you’re looking for doesn’t exist or may have moved.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="state-box">
            <h2>Back to the mountains</h2>
            <p className="muted">
              Head home or explore our Shimla Manali package.
            </p>
            <Link to="/" className="btn">
              Go to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:slug" element={<PackageDetail />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/book/:slug" element={<Book />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/my-bookings/:id" element={<BookingDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
