import React from &#39;react&#39;;

export function Button($2) {
  const baseClasses =
    &#39;inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50&#39;;

  const variantClasses = {
    default: &#39;bg-primary text-primary-foreground hover:bg-primary/90&#39;,
    destructive: &#39;bg-destructive text-destructive-foreground hover:bg-destructive/90&#39;,
    outline: &#39;border border-input bg-background hover:bg-accent hover:text-accent-foreground&#39;,
    secondary: &#39;bg-secondary text-secondary-foreground hover:bg-secondary/80&#39;,
    ghost: &#39;hover:bg-accent hover:text-accent-foreground&#39;,
    link: &#39;text-primary underline-offset-4 hover:underline&#39;,
  };

  const sizeClasses = {
    default: &#39;h-10 px-4 py-2&#39;,
    sm: &#39;h-9 rounded-md px-3&#39;,
    lg: &#39;h-11 rounded-md px-8&#39;,
    icon: &#39;h-10 w-10&#39;,
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
