import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Bot, Calendar, Code2, Cpu, Home, Mail, Terminal, User } from 'lucide-react';

const NAV_ITEMS = [
  { icon: Home, label: 'Home', href: '#home' },
  { icon: User, label: 'About', href: '#about' },
  { icon: Cpu, label: 'Skills', href: '#skills' },
  { icon: Code2, label: 'Projects', href: '#projects' },
  { icon: Terminal, label: 'Programming', href: '#programming' },
  { icon: Award, label: 'Hackathons', href: '#hackathons' },
  { icon: Calendar, label: 'Events', href: '#events' },
  { icon: Bot, label: 'MCP', href: '#mcp-agent' },
  { icon: Mail, label: 'Contact', href: '#contact' },
];

export function FloatingDock() {
  const [active, setActive] = useState('home');
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const hideSoon = () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setVisible(false), 3200);
    };

    const onScroll = () => {
      setVisible(true);
      hideSoon();
      const ids = NAV_ITEMS.map((item) => item.href.slice(1)).reverse();
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight / 2) {
          setActive(id);
          break;
        }
      }
    };

    hideSoon();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {(visible || hovered) && (
        <motion.nav
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none w-full"
          onMouseEnter={() => {
            setHovered(true);
            setVisible(true);
            if (timerRef.current) window.clearTimeout(timerRef.current);
          }}
          onMouseLeave={() => setHovered(false)}
        >
          <motion.div
            className="glass-morphism py-2 px-3 border-t border-t-white/10 pointer-events-auto"
            animate={{
              borderRadius: '24px 24px 0 0',
              width: isMobile ? '96%' : hovered ? '84%' : '76%',
              y: hovered && !isMobile ? -8 : 0,
            }}
            transition={{ duration: 0.25 }}
          >
            <ul className="flex justify-around max-w-3xl mx-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.href.slice(1);
                return (
                  <motion.li
                    key={item.label}
                    animate={{ y: hovered && isActive && !isMobile ? -5 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleClick(e, item.href.slice(1))}
                      className={`relative flex flex-col items-center font-medium transition-colors pb-1 ${
                        isMobile ? 'text-[8px]' : 'text-xs'
                      } ${isActive ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
                    >
                      <motion.div
                        className={`rounded-full ${isMobile ? 'p-1.5' : 'p-2'}`}
                        whileHover={{ scale: 1.15, y: -4 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                      >
                        <Icon size={isMobile ? 15 : 19} />
                      </motion.div>
                      <span>{item.label}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
