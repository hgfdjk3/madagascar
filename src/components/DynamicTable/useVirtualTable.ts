import { useState, useRef, useEffect } from 'react';
import { useViewportSize } from '@mantine/hooks';

export interface UseVirtualTableProps {
  virtualRows: any[];
  rowHeight?: number;
  overscan?: number;
  headerOffset?: number;
  minContainerHeight?: number;
  dependenciesToResetScroll?: any[];
}

export const useVirtualTable = ({
  virtualRows,
  rowHeight = 42,
  overscan = 10,
  headerOffset = 320,
  minContainerHeight = 400,
  dependenciesToResetScroll = []
}: UseVirtualTableProps) => {
  const [scrollTop, setScrollTop] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const { height: vh } = useViewportSize();
  
  const containerHeight = Math.max(minContainerHeight, vh - headerOffset);
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const endIndex = Math.min(virtualRows.length, Math.ceil((scrollTop + containerHeight) / rowHeight) + overscan);
  const visibleRows = virtualRows.slice(startIndex, endIndex);
  const paddingTop = startIndex * rowHeight;
  const paddingBottom = (virtualRows.length - endIndex) * rowHeight;

  useEffect(() => {
    if (viewport.current) viewport.current.scrollTo({ top: 0 });
    setScrollTop(0);
  }, dependenciesToResetScroll);

  return {
    scrollTop,
    setScrollTop,
    viewport,
    containerHeight,
    visibleRows,
    paddingTop,
    paddingBottom,
    startIndex,
    rowHeight
  };
};
