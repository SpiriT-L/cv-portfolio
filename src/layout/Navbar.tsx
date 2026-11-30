import { Button } from '@/components/Button';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const contact = () => {
    setIsMenuOpen(false);
    if (pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      void navigate('/#contact');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 transition-all duration-500 ${isScrolled ? 'glass-strong py-3' : 'bg-transparent py-5'} z-50`}
      >
        <nav className='container mx-auto px-6 flex items-center justify-between'>
          <Link
            className='text-xl font-bold tracking-light hover:text-primary'
            to='/'
            onClick={() => setIsMenuOpen(false)}
          >
            CV LM <span className='text-primary'>.</span>
          </Link>

          <div className='hidden md:flex items-center gap-1'>
            <div className='glass rounded-full px-2 py-1 flex items-center gap-1'>
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={`/${link.href}`}
                  className='px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface/50 transition-colors'
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className='hidden md:block'>
            <Button
              size='sm'
              onClick={contact}
            >
              Contact Me
            </Button>
          </div>
          <button
            type='button'
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMenuOpen}
            className='md:hidden cursor-pointer text-foreground hover:text-primary '
            onClick={() => setIsMenuOpen(prev => !prev)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        {isMenuOpen && (
          <div className='md:hidden glass-strong animate-fade-in'>
            <div className='container mx-auto px-6 py-6 flex flex-col gap-4'>
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={`/${link.href}`}
                  onClick={() => setIsMenuOpen(false)}
                  className='text-lg text-muted-foreground hover:text-foreground py-2'
                >
                  {link.label}
                </Link>
              ))}
              <Button onClick={contact}>Contact Me</Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
