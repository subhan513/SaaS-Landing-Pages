
import { ChevronRight, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  href: string;
  current?: boolean;
}

const Breadcrumbs = () => {
  const location = useLocation();
  
  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const path = location.pathname;
    
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', href: '/' }
    ];
    
    switch (path) {
      case '/startup':
        breadcrumbs.push({ label: 'Startup App', href: '/startup', current: true });
        break;
      case '/ai-tool':
        breadcrumbs.push({ label: 'AI Tool', href: '/ai-tool', current: true });
        break;
      case '/cybersecurity':
        breadcrumbs.push({ label: 'Cybersecurity', href: '/cybersecurity', current: true });
        break;
      case '/design-agency':
        breadcrumbs.push({ label: 'Design Agency', href: '/design-agency', current: true });
        break;
      case '/novacloud':
        breadcrumbs.push({ label: 'NovaCloud', href: '/novacloud', current: true });
        break;
      default:
        return [{ label: 'Home', href: '/', current: true }];
    }
    
    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();
  
  // Don't show breadcrumbs on home page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <nav className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ol className="flex items-center space-x-2 text-sm">
          {breadcrumbs.map((breadcrumb, index) => (
            <li key={breadcrumb.href} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="h-4 w-4 text-gray-400 mx-2" />
              )}
              {breadcrumb.current ? (
                <span className="text-gray-900 dark:text-white font-medium flex items-center">
                  {index === 0 && <Home className="h-4 w-4 mr-1" />}
                  {breadcrumb.label}
                </span>
              ) : (
                <Link
                  to={breadcrumb.href}
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center"
                >
                  {index === 0 && <Home className="h-4 w-4 mr-1" />}
                  {breadcrumb.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumbs;
