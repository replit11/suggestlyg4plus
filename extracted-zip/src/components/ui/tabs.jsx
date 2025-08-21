import React, { createContext, useContext, useState } from &#39;react&#39;;

const TabsContext = createContext();

export function Tabs($2) {
  const [value, setValue] = useState(defaultValue);

  return (
    <TabsContext.Provider value={{ value, setValue }}>
      <div className={className} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList($2) {
  return (
    <div
      className={`inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function TabsTrigger($2) {
  const { value: selectedValue, setValue } = useContext(TabsContext);
  const isSelected = selectedValue === value;

  const classes = `inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
    isSelected
      ? &#39;bg-background text-foreground shadow-sm&#39;
      : &#39;hover:bg-background hover:text-foreground&#39;
  } ${className}`;

  return (
    <button className={classes} onClick={() => setValue(value)} {...props}>
      {children}
    </button>
  );
}

export function TabsContent($2) {
  const { value: selectedValue } = useContext(TabsContext);

  if (selectedValue !==value) {
    return null;
  }

  return (
    <div
      className={`mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
