import { useState, useMemo, useCallback } from 'react';

export const getColumnWidthVar = (col: string) => `--col-width-${col.replace(/\s+/g, '-')}`;

export const useColumnResize = (
  columnWidths: Record<string, number>,
  onWidthChange?: (column: string, width: number) => void
) => {
  const [activeResizer, setActiveResizer] = useState<string | null>(null);

  const handleResizeStart = useCallback((e: React.PointerEvent, col: string) => {
    e.stopPropagation();
    const startX = e.clientX;
    const startWidth = columnWidths[col] || 180;
    setActiveResizer(col);

    const onPointerMove = (moveEvent: PointerEvent) => {
      const delta = startX - moveEvent.clientX; // RTL direction
      const newWidth = Math.max(80, startWidth + delta);
      onWidthChange?.(col, newWidth);
    };

    const onPointerUp = () => {
      setActiveResizer(null);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  }, [columnWidths, onWidthChange]);

  const columnWidthStyles = useMemo(() => {
    const styles: Record<string, string> = {};
    Object.entries(columnWidths).forEach(([col, width]) => {
      styles[getColumnWidthVar(col)] = `${width}px`;
    });
    return styles;
  }, [columnWidths]);

  return {
    activeResizer,
    handleResizeStart,
    columnWidthStyles,
  };
};
