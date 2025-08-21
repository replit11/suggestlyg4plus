import React from &#39;react&#39;;

export function Badge($2) {
  const baseClasses =
    &#39;inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2&#39;;

  const variantClasses = {
    default: &#39;border-transparent bg-primary text-primary-foreground hover:bg-primary/80&#39;,
    secondary: &#39;border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80&#39;,
    destructive:
      &#39;border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80&#39;,
    outline: &#39;text-foreground&#39;,
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
