import { useState, useMemo, useEffect } from 'react';
import { Box } from '@mantine/core';
import { useFullscreenElement } from '@mantine/hooks';
import { TableToolbar } from '../TableToolbar/TableToolbar';
import { DynamicTable } from '../DynamicTable/DynamicTable';

interface ResultsTableViewProps {
  data: Record<string, any>[];
}

export const ResultsTableView = ({ data }: ResultsTableViewProps) => {
  const { ref, toggle, fullscreen } = useFullscreenElement();
  const allColumns = useMemo(() => {
    if (!data || data.length === 0) return [];
    return Object.keys(data[0]);
  }, [data]);

  const [visibleColumns, setVisibleColumns] = useState<string[]>([]);
  const [filteredCount, setFilteredCount] = useState(data.length);
  const [groupBy, setGroupBy] = useState<string | null>(null);
  const [isResizingMode, setIsResizingMode] = useState(false);
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});

  useEffect(() => {
    // Reset visible columns and grouping whenever the schema/columns change (indicates a database switch)
    if (allColumns.length > 0) {
      setVisibleColumns(allColumns);
      setGroupBy(null);
      // Initialize widths
      const initialWidths: Record<string, number> = {};
      allColumns.forEach(col => {
        initialWidths[col] = 180;
      });
      setColumnWidths(initialWidths);
    }
  }, [allColumns]);

  const handleColumnToggle = (column: string) => {
    setVisibleColumns(prev => 
      prev.includes(column) 
        ? prev.filter(c => c !== column) 
        : [...prev, column]
    );
  };

  const handleWidthChange = (column: string, width: number) => {
    setColumnWidths(prev => ({ ...prev, [column]: width }));
  };

  return (
    <Box ref={ref} bg={fullscreen ? 'white' : 'transparent'} p={fullscreen ? 'md' : 0} w="100%">
      <TableToolbar 
        columns={allColumns} 
        visibleColumns={visibleColumns} 
        totalResults={filteredCount}
        onColumnToggle={handleColumnToggle} 
        onToggleFullscreen={toggle}
        groupBy={groupBy}
        onGroupByChange={setGroupBy}
        isResizingMode={isResizingMode}
        onToggleResizingMode={() => setIsResizingMode(!isResizingMode)}
      />
      <DynamicTable 
        data={data} 
        visibleColumns={visibleColumns} 
        onFilteredCountChange={setFilteredCount} 
        groupBy={groupBy}
        isResizingMode={isResizingMode}
        columnWidths={columnWidths}
        onWidthChange={handleWidthChange}
      />
    </Box>
  );
};
