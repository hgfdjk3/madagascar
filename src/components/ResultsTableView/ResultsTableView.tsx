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

  useEffect(() => {
    // Reset visible columns and grouping whenever the schema/columns change (indicates a database switch)
    if (allColumns.length > 0) {
      setVisibleColumns(allColumns);
      setGroupBy(null);
    }
  }, [allColumns]);

  const handleColumnToggle = (column: string) => {
    setVisibleColumns(prev => 
      prev.includes(column) 
        ? prev.filter(c => c !== column) 
        : [...prev, column]
    );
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
      />
      <DynamicTable 
        data={data} 
        visibleColumns={visibleColumns} 
        onFilteredCountChange={setFilteredCount} 
        groupBy={groupBy}
      />
    </Box>
  );
};
