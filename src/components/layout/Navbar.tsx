import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Sun, Moon, Wheat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/shared/Container';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#products', label: 'Products' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#collections', label: 'Collections' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active link based on scroll position
      const sections = navLinks.map(link => link.href.slice(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveLink(`#${section}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled 
            ? 'bg-background/90 backdrop-blur-md border-b border-border/50' 
            : 'bg-transparent'
        )}
      >
        <Container>
          <nav className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo - Unique wheat-inspired design */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-grain-gold flex items-center justify-center rotate-3 transition-transform duration-300 group-hover:rotate-0">
                  <Wheat className="h-6 w-6 text-primary-foreground -rotate-3 group-hover:rotate-0 transition-transform duration-300" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-grain-gold/60" />
              </div>
              <div className="flex flex-col">
              <span className="font-display text-xl font-bold text-foreground leading-none">
                  Al-Ghiza
                </span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                  Pure Wellness
                </span>
              </div>
            </a>

            {/* Desktop Navigation - Pill style */}
            <div className="hidden lg:flex items-center">
              <div className="flex items-center gap-1 bg-muted/50 backdrop-blur-sm rounded-full px-2 py-1.5 border border-border/50">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300',
                      activeLink === link.href
                        ? 'text-primary-foreground bg-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    )}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="relative w-10 h-10 rounded-full bg-muted/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300"
                aria-label="Toggle theme"
              >
                <Sun className={cn(
                  "h-5 w-5 absolute transition-all duration-300",
                  theme === 'dark' ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                )} />
                <Moon className={cn(
                  "h-5 w-5 absolute transition-all duration-300",
                  theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
                )} />
              </button>
              
              {/* Cart */}
              <Button variant="ghost" size="icon" className="rounded-full bg-muted/50 border border-border/50">
                <ShoppingBag className="h-5 w-5" />
              </Button>
              
              {/* CTA */}
              <Button className="rounded-full px-6 bg-gradient-to-r from-primary to-grain-gold hover:opacity-90 border-0">
                Shop Now
              </Button>
            </div>

            {/* Mobile/Tablet Actions */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Theme Toggle Mobile */}
              <button
                onClick={toggleTheme}
                className="w-10 h-10 rounded-full bg-muted/50 border border-border/50 flex items-center justify-center text-muted-foreground"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              
              {/* Hamburger */}
              <button
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300',
                  isOpen 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted/50 border border-border/50 text-foreground'
                )}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
              >
                <div className="relative w-5 h-5">
                  <span className={cn(
                    "absolute left-0 w-5 h-0.5 bg-current transition-all duration-300",
                    isOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-1"
                  )} />
                  <span className={cn(
                    "absolute left-0 top-1/2 -translate-y-1/2 w-5 h-0.5 bg-current transition-all duration-300",
                    isOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
                  )} />
                  <span className={cn(
                    "absolute left-0 w-5 h-0.5 bg-current transition-all duration-300",
                    isOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-1"
                  )} />
                </div>
              </button>
            </div>
          </nav>
        </Container>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-500',
          isOpen ? 'visible' : 'invisible'
        )}
      >
        {/* Backdrop */}
        <div 
          className={cn(
            'absolute inset-0 bg-foreground/20 backdrop-blur-sm transition-opacity duration-500',
            isOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setIsOpen(false)}
        />
        
        {/* Menu Panel */}
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-full max-w-sm bg-background border-l border-border transition-transform duration-500 ease-out',
            isOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex flex-col h-full pt-20 px-6 pb-8">
            {/* Nav Links */}
            <nav className="flex flex-col gap-2 flex-1">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'flex items-center gap-4 px-4 py-4 rounded-xl text-lg font-medium transition-all duration-300',
                    activeLink === link.href
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  )}
                  style={{ 
                    transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                    transform: isOpen ? 'translateX(0)' : 'translateX(20px)',
                    opacity: isOpen ? 1 : 0
                  }}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-sm">
                    {index + 1}
                  </span>
                  {link.label}
                </a>
              ))}
            </nav>
            
            {/* Mobile Actions */}
            <div 
              className="flex flex-col gap-3 pt-6 border-t border-border"
              style={{ 
                transitionDelay: isOpen ? '300ms' : '0ms',
                transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
                opacity: isOpen ? 1 : 0
              }}
            >
              <Button variant="outline" size="lg" className="w-full rounded-xl h-14">
                <ShoppingBag className="h-5 w-5 mr-2" />
                View Cart
              </Button>
              <Button size="lg" className="w-full rounded-xl h-14 bg-gradient-to-r from-primary to-grain-gold">
                Shop Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
