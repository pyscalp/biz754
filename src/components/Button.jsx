import { motion } from 'framer-motion';

/**
 * Button component with customizable variants, sizes, and hover effects.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline' | 'ghost'} [props.variant='primary'] - The button's visual style.
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - The button's size.
 * @param {string} [props.className=''] - Additional Tailwind CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {function} [props.onClick] - Click event handler.
 * @param {string} [props.type='button'] - Button type (e.g., 'submit', 'button').
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 */
function Button({ variant = 'primary', size = 'md', className = '', children, onClick, type = 'button', disabled = false }) {
  const baseStyles = 'font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200';

  const variantStyles = {
    primary: 'bg-primary-DEFAULT text-white hover:bg-primary-dark focus:ring-primary-DEFAULT',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-300',
    outline: 'border border-primary-DEFAULT text-primary-DEFAULT hover:bg-primary-DEFAULT hover:text-white focus:ring-primary-DEFAULT',
    ghost: 'text-gray-600 hover:bg-gray-100 focus:ring-gray-200',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}

export default Button;