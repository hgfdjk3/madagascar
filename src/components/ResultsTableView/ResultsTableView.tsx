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

  useEffect(() => {
    if (visibleColumns.length === 0 && allColumns.length > 0) {
      setVisibleColumns(allColumns);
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
        onColumnToggle={handleColumnToggle} 
        onToggleFullscreen={toggle}
      />
      <DynamicTable data={data} visibleColumns={visibleColumns} />
    </Box>
  );
};
