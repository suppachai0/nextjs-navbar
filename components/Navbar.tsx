'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto">
        <div className="flex justify-center space-x-8">
          <Link 
            href="/" 
            className={`text-white hover:text-gray-300 ${pathname === '/' ? 'font-bold' : ''}`}
          >
            หน้าแรก
          </Link>
          <Link 
            href="/about" 
            className={`text-white hover:text-gray-300 ${pathname === '/about' ? 'font-bold' : ''}`}
          >
            เกี่ยวกับเรา
          </Link>
          <Link 
            href="/contact" 
            className={`text-white hover:text-gray-300 ${pathname === '/contact' ? 'font-bold' : ''}`}
          >
            ติดต่อเรา
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;