import { ScrollArea, Table, Text } from '@mantine/core';
import { useViewportSize } from '@mantine/hooks';
import { useState, useMemo, useRef, useEffect } from 'react';
import { GroupHeaderRow } from './GroupHeaderRow';
import { DataRow } from './DataRow';
import { TableHead } from './TableHead';
import { useColumnResize } from './useColumnResize';
import classes from './DynamicTable.module.css';

export interface DynamicTableProps {
  data: Record<string, any>[];
  visibleColumns: string[];
  onFilteredCountChange?: (count: number) => void;
  groupBy?: string | null;
  isResizingMode?: boolean;
  columnWidths?: Record<string, number>;
  onWidthChange?: (column: string, width: number) => void;
}

export const DynamicTable = ({ 
  data, 
  visibleColumns, 
  onFilteredCountChange, 
  groupBy,
  isResizingMode,
  columnWidths = {},
  onWidthChange
}: DynamicTableProps) => {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [filterModes, setFilterModes] = useState<Record<string, 'contains' | 'startsWith' | 'endsWith'>>({});
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [scrollTop, setScrollTop] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);

  const { activeResizer, handleResizeStart, columnWidthStyles } = useColumnResize(columnWidths, onWidthChange);

  const allColumns = useMemo(() => (data?.length ? Object.keys(data[0]) : []), [data]);

  useEffect(() => { setExpandedGroups({}); }, [groupBy]);

  const renderingColumns = useMemo(() => {
    const cols = visibleColumns.filter(c => allColumns.includes(c));
    return allColumns.includes('#') && !cols.includes('#') ? ['#', ...cols] : cols;
  }, [visibleColumns, allColumns]);

  const handleSort = (col: string) => {
    if (col === '#' || activeResizer) return;
    if (sortBy === col) {
      if (sortOrder === 'asc') setSortOrder('desc');
      else { setSortBy(null); setSortOrder(null); }
    } else {
      setSortBy(col);
      setSortOrder('asc');
    }
  };

  const filteredAndSortedData = useMemo(() => {
    let result = (data || []).filter((row) => 
      allColumns.every((col) => {
        if (!filters[col]) return true;
        const cellValue = String(row[col]).toLowerCase();
        const filterVal = filters[col].toLowerCase();
        const mode = filterModes[col] || 'contains';
        return mode === 'startsWith' ? cellValue.startsWith(filterVal) : mode === 'endsWith' ? cellValue.endsWith(filterVal) : cellValue.includes(filterVal);
      })
    );

    if (groupBy) result = [...result].sort((a, b) => String(a[groupBy]).localeCompare(String(b[groupBy])));
    if (sortBy && sortOrder) {
      result = [...result].sort((a, b) => {
        if (groupBy) {
          const aG = String(a[groupBy]), bG = String(b[groupBy]);
          if (aG !== bG) return aG.localeCompare(bG);
        }
        const aV = a[sortBy], bV = b[sortBy];
        if (aV === bV) return 0;
        const comp = aV > bV ? 1 : -1;
        return sortOrder === 'asc' ? comp : -comp;
      });
    }
    return result;
  }, [data, allColumns, filters, filterModes, sortBy, sortOrder, groupBy]);

  const virtualRows = useMemo(() => {
    if (!groupBy) return filteredAndSortedData.map(row => ({ type: 'row' as const, data: row }));
    const rows: any[] = [];
    const groupsMap = new Map<string, any[]>();
    filteredAndSortedData.forEach(row => {
      const val = String(row[groupBy]);
      if (!groupsMap.has(val)) groupsMap.set(val, []);
      groupsMap.get(val)?.push(row);
    });
    groupsMap.forEach((gRows, val) => {
      const isExpanded = !!expandedGroups[val];
      rows.push({ type: 'header', value: val, count: gRows.length, isCollapsed: !isExpanded });
      if (isExpanded) gRows.forEach(row => rows.push({ type: 'row', data: row }));
    });
    return rows;
  }, [filteredAndSortedData, groupBy, expandedGroups]);

  const { height: vh } = useViewportSize();
  const rowHeight = 42;
  const containerHeight = Math.max(400, vh - 320);
  const overscan = 10;
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const endIndex = Math.min(virtualRows.length, Math.ceil((scrollTop + containerHeight) / rowHeight) + overscan);
  const visibleRows = virtualRows.slice(startIndex, endIndex);
  const paddingTop = startIndex * rowHeight;
  const paddingBottom = (virtualRows.length - endIndex) * rowHeight;

  useEffect(() => {
    if (viewport.current) viewport.current.scrollTo({ top: 0 });
    setScrollTop(0);
  }, [filters, sortBy, sortOrder, groupBy]);

  useEffect(() => { onFilteredCountChange?.(filteredAndSortedData.length); }, [filteredAndSortedData.length, onFilteredCountChange]);

  if (!data?.length) return <Text ta="center" py="xl">אין נתונים להצגה</Text>;

  return (
    <ScrollArea
      className={classes.tableContainer}
      dir="rtl"
      h={containerHeight}
      onScrollPositionChange={(p) => setScrollTop(p.y)}
      viewportRef={viewport}
      offsetScrollbars
      scrollbarSize={8}
      type="always"
      style={columnWidthStyles as any}
    >
      <Table className={classes.table} stickyHeader horizontalSpacing={0} verticalSpacing={0}>
        <TableHead 
          columns={renderingColumns}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
          isResizingMode={isResizingMode}
          activeResizer={activeResizer}
          onResizeStart={handleResizeStart}
          filters={filters}
          onFilterChange={(col, val) => setFilters(prev => val ? { ...prev, [col]: val } : (({ [col]: _, ...rest }) => rest)(prev))}
          filterModes={filterModes}
          onToggleFilterMode={(col) => setFilterModes(prev => ({ ...prev, [col]: (prev[col] === 'contains' ? 'startsWith' : prev[col] === 'startsWith' ? 'endsWith' : 'contains') }))}
        />
        <Table.Tbody>
          {paddingTop > 0 && <Table.Tr style={{ height: paddingTop }}><Table.Td colSpan={renderingColumns.length} /></Table.Tr>}
          {visibleRows.map((vRow, rIdx) => {
            const idx = startIndex + rIdx;
            if (vRow.type === 'header') return (
              <GroupHeaderRow 
                key={`header-${idx}`} groupBy={groupBy || ''} value={vRow.value} count={vRow.count} 
                isCollapsed={vRow.isCollapsed} onToggle={() => setExpandedGroups(prev => ({ ...prev, [String(vRow.value)]: !prev[String(vRow.value)] }))}
                colSpan={renderingColumns.length} rowHeight={rowHeight}
              />
            );
            return (
              <DataRow 
                key={`row-${idx}`} row={vRow.data} columns={renderingColumns} rowHeight={rowHeight} index={idx}
                isResizingMode={isResizingMode} activeResizer={activeResizer} onResizeStart={handleResizeStart}
              />
            );
          })}
          {paddingBottom > 0 && <Table.Tr style={{ height: paddingBottom }}><Table.Td colSpan={renderingColumns.length} /></Table.Tr>}
        </Table.Tbody>
      </Table>
    </ScrollArea>
  );
};
