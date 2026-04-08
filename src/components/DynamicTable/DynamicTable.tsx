import { ScrollArea, Table, Text } from '@mantine/core';
import { useViewportSize } from '@mantine/hooks';
import { useMemo, useEffect } from 'react';
import { GroupHeaderRow } from './GroupHeaderRow';
import { DataRow } from './DataRow';
import { TableHead } from './TableHead';
import { useColumnResize } from './useColumnResize';
import { useTableData } from './useTableData';
import { useVirtualTable } from './useVirtualTable';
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

  const { activeResizer, handleResizeStart, columnWidthStyles } = useColumnResize(columnWidths, onWidthChange);

  const allColumns = useMemo(() => (data?.length ? Object.keys(data[0]) : []), [data]);

  const {
    filters,
    filterModes,
    sortBy,
    sortOrder,
    handleSort,
    handleFilterChange,
    handleToggleFilterMode,
    renderingColumns,
    filteredAndSortedData,
    virtualRows,
    toggleGroupExpand
  } = useTableData({ data, allColumns, visibleColumns, groupBy });

  const {
    scrollTop,
    setScrollTop,
    viewport,
    containerHeight,
    visibleRows,
    paddingTop,
    paddingBottom,
    startIndex,
    rowHeight
  } = useVirtualTable({
    virtualRows: virtualRows,
    dependenciesToResetScroll: [filters, sortBy, sortOrder, groupBy]
  });

  useEffect(() => { 
    onFilteredCountChange?.(filteredAndSortedData.length); 
  }, [filteredAndSortedData.length, onFilteredCountChange]);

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
          onSort={(col) => handleSort(col, activeResizer)}
          isResizingMode={isResizingMode}
          activeResizer={activeResizer}
          onResizeStart={handleResizeStart}
          filters={filters}
          onFilterChange={handleFilterChange}
          filterModes={filterModes}
          onToggleFilterMode={handleToggleFilterMode}
        />
        <Table.Tbody>
          {paddingTop > 0 && <Table.Tr style={{ height: paddingTop }}><Table.Td colSpan={renderingColumns.length} /></Table.Tr>}
          {visibleRows.map((vRow, rIdx) => {
            const idx = startIndex + rIdx;
            if (vRow.type === 'header') return (
              <GroupHeaderRow 
                key={`header-${idx}`} groupBy={groupBy || ''} value={vRow.value} count={vRow.count} 
                isCollapsed={vRow.isCollapsed} onToggle={() => toggleGroupExpand(String(vRow.value))}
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
