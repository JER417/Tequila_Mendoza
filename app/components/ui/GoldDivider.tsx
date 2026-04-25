// app/components/ui/GoldDivider.tsx
interface GoldDividerProps {
    symbol?: string;
    className?: string;
  }
  
  export function GoldDivider({symbol = '◆', className = ''}: GoldDividerProps) {
    return (
      <div className={`deco-line text-gold text-[8px] my-8 ${className}`}>
        <span className="tracking-[0.5em] text-gold font-light">{symbol}</span>
      </div>
    );
  }
  
  export function GoldLabel({children}: {children: React.ReactNode}) {
    return (
      <p className="text-gold tracking-luxury text-xs font-sans font-light uppercase">
        {children}
      </p>
    );
  }