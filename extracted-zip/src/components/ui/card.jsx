import React from &#39;react&#39;;

export function Card($2) {
  return (
    <div
      className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className || &#39;&#39;}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader($2) {
  return (
    <div className={`flex flex-col space-y-1.5 p-6 ${className || &#39;&#39;}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle($2) {
  return (
    <h3
      className={`text-2xl font-semibold leading-none tracking-tight ${className || &#39;&#39;}`}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardContent($2) {
  return (
    <div className={`p-6 pt-0 ${className || &#39;&#39;}`} {...props}>
      {children}
    </div>
  );
}
