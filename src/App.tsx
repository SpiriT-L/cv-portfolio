import { Navbar } from '@/layout/Navbar.tsx';
import { Main } from '@/layout/Main';
import { Footer } from './layout/Footer'
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Projects } from '@/section/Projects';

function PortfolioRoutes() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pathname === '/projects' ? 'All Projects | CV Portfolio' : 'CV Portfolio';
    if (hash === '#projects') {
      document.getElementById('projects')?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <Routes>
      <Route path='/projects' element={<main><Projects catalog /></main>} />
      <Route path='/' element={
      <div className='min-h-screen overflow-x-hidden'>
        <Navbar />
        <Main />
        <Footer />
      </div>
      } />
    </Routes>
  );
}

function App() {
  return <BrowserRouter><PortfolioRoutes /></BrowserRouter>;
}

export default App;
