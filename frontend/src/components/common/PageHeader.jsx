import { Link } from 'react-router-dom';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/24/solid';

const PageHeader = ({
  title,
  subtitle,
  breadcrumbs = [],
  actions,
  className = '',
}) => {
  return (
    <div className={`pb-5 ${className}`}>
      {/* Breadcrumbs */}
      {breadcrumbs.length > 0 && (
        <nav className="flex mb-4" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <div>
                <Link to="/dashboard" className="text-gray-400 hover:text-gray-500">
                  <HomeIcon className="flex-shrink-0 h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Accueil</span>
                </Link>
              </div>
            </li>
            {breadcrumbs.map((breadcrumb, index) => (
              <li key={index}>
                <div className="flex items-center">
                  <ChevronRightIcon
                    className="flex-shrink-0 h-5 w-5 text-gray-400"
                    aria-hidden="true"
                  />
                  {breadcrumb.href ? (
                    <Link
                      to={breadcrumb.href}
                      className="ml-2 text-sm font-medium text-gray-500 hover:text-gray-700"
                      aria-current={index === breadcrumbs.length - 1 ? 'page' : undefined}
                    >
                      {breadcrumb.name}
                    </Link>
                  ) : (
                    <span
                      className="ml-2 text-sm font-medium text-gray-500"
                      aria-current={index === breadcrumbs.length - 1 ? 'page' : undefined}
                    >
                      {breadcrumb.name}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            {title}
          </h1>
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </div>
        {actions && <div className="flex-shrink-0 flex">{actions}</div>}
      </div>
    </div>
  );
};

export default PageHeader;
