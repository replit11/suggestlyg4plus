import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Check, X, ExternalLink } from 'lucide-react';

// Button variants for different use cases
const buttonVariants = { primary: {
    base: 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold', hover: 'hover:from-yellow-300 hover:to-yellow-400', active: 'active:from-yellow-500 active:to-yellow-600', disabled: 'opacity-50 cursor-not-allowed' },
  secondary: { base: 'border-2 border-white/30 text-white font-bold', hover: 'hover:bg-white/10 hover:border-white/50', active: 'active:bg-white/20 active:border-white/70', disabled: 'opacity-50 cursor-not-allowed' },
  outline: { base: 'border-2 border-purple-500 text-purple-400 font-medium', hover: 'hover:bg-purple-500/10 hover:border-purple-400', active: 'active:bg-purple-500/20 active:border-purple-300', disabled: 'opacity-50 cursor-not-allowed' },
  ghost: { base: 'text-purple-400 font-medium', hover: 'hover:text-purple-300 hover:bg-purple-500/10', active: 'active:text-purple-200 active:bg-purple-500/20', disabled: 'opacity-50 cursor-not-allowed' },
  success: { base: 'bg-gradient-to-r from-green-500 to-green-600 text-white font-bold', hover: 'hover:from-green-400 hover:to-green-500', active: 'active:from-green-600 active:to-green-700', disabled: 'opacity-50 cursor-not-allowed' },
  danger: { base: 'bg-gradient-to-r from-red-500 to-red-600 text-white font-bold', hover: 'hover:from-red-400 hover:to-red-500', active: 'active:from-red-600 active:to-red-700', disabled: 'opacity-50 cursor-not-allowed' },;
};

// Size variants
const sizeVariants = { xs: 'px-3 py-1.5 text-xs rounded-md', sm: 'px-4 py-2 text-sm rounded-lg', md: 'px-6 py-3 text-base rounded-lg', lg: 'px-8 py-4 text-lg rounded-xl', xl: 'px-10 py-5 text-xl rounded-xl' };

// Animation variants
const animationVariants = { initial: { scale: 1 },
  hover: { scale: 1.05 },
  tap: { scale: 0.95 },
  loading: { scale: 1 },;
};

const EnhancedButton = ({ children, variant = 'primary', size = 'md', onClick, disabled = false, loading = false, success = false, error = false, icon, iconPosition = 'left', fullWidth = false, className = '', href, target = '_blank', rel = 'noopener noreferrer', type = 'button', form, autoFocus = false, ariaLabel, tooltip, ripple = true, ...props; }) => { const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState([]);
  const [showTooltip, setShowTooltip] = useState(false);
  const buttonRef = useRef(null);
  const rippleId = useRef(0);

  // Handle ripple effect
  const handleRipple = (event) => {
    if (!ripple || disabled || loading) return;
    const button = buttonRef.current;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    const newRipple = {
      id: rippleId.current++, x, y, size };
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => { setRipples((prev) => prev.filter((r) => r.id !== newRipple.id)); }, 600);
  };

  // Handle click with proper state management
  const handleClick = async (event) => { if (disabled || loading) return;
    setIsPressed(true);
    handleRipple(event);
    try {
      if (onClick) {
        onClick(event); };
} catch (error) { console.error('Button click error: ', error); } finally { setIsPressed(false); };
};

  // Handle keyboard events for accessibility
  const handleKeyDown = (event) => { if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick(event); };
};

  // Get button state classes
  const getButtonState = () => { if (disabled) return 'disabled';
    if (loading) return 'loading';
    if (success) return 'success';
    if (error) return 'error';
    if (isPressed) return 'active';
    return 'default'; };

  // Build class names
  const baseClasses = [
    'relative',
    'inline-flex',
    'items-center',
    'justify-center',
    'font-medium',
    'transition-all',
    'duration-200',
    'ease-in-out',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
    'focus:ring-purple-500',
    'disabled:cursor-not-allowed',
    'disabled:opacity-50',
    fullWidth ? 'w-full' : '',
    sizeVariants[size],
    buttonVariants[variant][getButtonState()],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Render icon
  const renderIcon = () => { if (!icon) return null;
    const iconClasses = 'inline-block';
    const iconElement = React.isValidElement(icon)
      ? icon
      : React.createElement(icon, { className: iconClasses });
    return <span className="inline-flex items-center">{ iconElement }</span>;
  };

  // Render content
  const renderContent = () => (
    <>
      { icon && iconPosition === 'left' && renderIcon() }
      { children && <span className="inline-flex items-center">{children }</span>}
      { icon && iconPosition === 'right' && renderIcon() }
      { loading && <Loader2 className="ml-2 h-4 w-4 animate-spin" /> }
      { success && <Check className="ml-2 h-4 w-4 text-green-500" /> }
      { error && <X className="ml-2 h-4 w-4 text-red-500" /> }
      { href && <ExternalLink className="ml-2 h-4 w-4" /> }
    </>
  );

  // Render ripple effects
  const renderRipples = () => (
    <AnimatePresence>
      { ripples.map((ripple) => (
        <motion.span
          key={ripple.id }
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={ {
            left: ripple.x, top: ripple.y, width: ripple.size, height: ripple.size }}
          initial={ { scale: 0, opacity: 1 }}
          animate={ { scale: 4, opacity: 0 }}
          exit={ { opacity: 0 }}
          transition={ { duration: 0.6 }}
        />
      ))}
    </AnimatePresence>
  );

  // Render tooltip
  const renderTooltip = () => { if (!tooltip) return null;
    return (
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-md whitespace-nowrap z-50"
            initial={{ opacity: 0, y: 5 }}
            animate={ { opacity: 1, y: 0 }}
            exit={ { opacity: 0, y: 5 }}
            transition={ { duration: 0.2 }}
          >
            { tooltip }
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  // If href is provided, render as link
  if (href) { return (
      <motion.a
        href={href }
        target={ target }
        rel={ rel }
        className={ baseClasses }
        onMouseEnter={ () => setShowTooltip(true) }
        onMouseLeave={ () => setShowTooltip(false) }
        onKeyDown={ handleKeyDown }
        aria-label={ ariaLabel }
        { ...props }
      >
        { renderContent() }
        { renderRipples() }
        { renderTooltip() }
      </motion.a>
    );
  }

  // Render as button
  return (
    <motion.button
      ref={ buttonRef }
      type={ type }
      form={ form }
      disabled={ disabled || loading }
      autoFocus={ autoFocus }
      className={ baseClasses }
      onClick={ handleClick }
      onKeyDown={ handleKeyDown }
      onMouseEnter={ () => setShowTooltip(true) }
      onMouseLeave={ () => setShowTooltip(false) }
      aria-label={ ariaLabel }
      variants={ animationVariants }
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      { ...props }
    >
      { renderContent() }
      { renderRipples() }
      { renderTooltip() }
    </motion.button>
  );
};

export default EnhancedButton;
