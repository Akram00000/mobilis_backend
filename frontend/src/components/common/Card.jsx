
const Card = ({ 
  title, 
  subtitle,
  children, 
  footer, 
  className = '', 
  bodyClassName = '',
  headerClassName = '',
  footerClassName = '',
  noPadding = false 
}) => {
  return (
    <div className={`bg-white shadow rounded-lg overflow-hidden ${className}`}>
      {(title || subtitle) && (
        <div className={`px-4 py-5 border-b border-gray-200 sm:px-6 ${headerClassName}`}>
          {title && <h3 className="text-lg font-medium leading-6 text-gray-900">{title}</h3>}
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </div>
      )}
      
      <div className={`${noPadding ? '' : 'px-4 py-5 sm:p-6'} ${bodyClassName}`}>
        {children}
      </div>
      
      {footer && (
        <div className={`border-t border-gray-200 px-4 py-4 sm:px-6 ${footerClassName}`}>
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;