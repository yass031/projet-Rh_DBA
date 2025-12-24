import React from 'react';

const Card = ({ 
  children, 
  title,
  subtitle,
  footer,
  className = '',
  padding = true,
  hover = false,
  ...props 
}) => {
  return (
    <div 
      className={`
        bg-white rounded-xl shadow-sm border border-gray-200
        ${hover ? 'hover:shadow-md transition-shadow' : ''}
        ${className}
      `}
      {...props}
    >
      {(title || subtitle) && (
        <div className={`${padding ? 'px-6 pt-6' : 'px-0 pt-0'} border-b border-gray-100 pb-4`}>
          {title && (
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          )}
          {subtitle && (
            <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
          )}
        </div>
      )}
      
      <div className={padding ? 'p-6' : ''}>
        {children}
      </div>
      
      {footer && (
        <div className={`${padding ? 'px-6 pb-6' : 'px-0 pb-0'} border-t border-gray-100 pt-4`}>
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;