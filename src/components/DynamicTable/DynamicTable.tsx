import { ScrollArea, Table, TextInput, Box, Group, ActionIcon, Text, Checkbox } from '@mantine/core';
import { IconSearch, IconChevronDown, IconChevronUp, IconX } from '@tabler/icons-react';
import { useState, useMemo, useRef, useEffect } from 'react';
import classes from './DynamicTable.module.css';

export interface DynamicTableProps {
  data: Record<string, any>[];
  visibleColumns: string[];
}

export const DynamicTable = ({ data, visibleColumns }: DynamicTableProps) => {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [filterModes, setFilterModes] = useState<Record<string, 'contains' | 'startsWith' | 'endsWith'>>({});
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);

  const allColumns = useMemo(() => {
    if (!data || data.length === 0) return [];
    return Object.keys(data[0]);
  }, [data]);

  // Ensure visibleColumns includes '#' if it exists in data
  const renderingColumns = useMemo(() => {
    const cols = visibleColumns.filter(c => allColumns.includes(c));
    if (allColumns.includes('#') && !cols.includes('#')) {
        return ['#', ...cols];
    }
    return cols;
  }, [visibleColumns, allColumns]);

  const handleSort = (col: string) => {
    if (col === '#') return;
    
    if (sortBy === col) {
      if (sortOrder === 'asc') setSortOrder('desc');
      else if (sortOrder === 'desc') {
        setSortBy(null);
        setSortOrder(null);
      }
    } else {
      setSortBy(col);
      setSortOrder('asc');
    }
  };

  const handleToggleFilterMode = (col: string) => {
    setFilterModes((prev) => {
      const current = prev[col] || 'contains';
      let next: 'contains' | 'startsWith' | 'endsWith' = 'contains';
      if (current === 'contains') next = 'startsWith';
      else if (current === 'startsWith') next = 'endsWith';
      else next = 'contains';
      return { ...prev, [col]: next };
    });
  };

  const getFilterLabel = (mode: 'contains' | 'startsWith' | 'endsWith') => {
    switch (mode) {
      case 'startsWith': return 'מתחיל ב';
      case 'endsWith': return 'מסתיים ב';
      default: return 'מכיל';
    }
  };

  const [scrollTop, setScrollTop] = useState(0);
  const viewportRef = useState<HTMLDivElement | null>(null)[0]; // Placeholder for ref if needed, but ScrollArea and its handlers are better
  
  // Better way is to use a ref to the viewport
  const viewport = useRef<HTMLDivElement>(null);

  const rowHeight = 42; 
  const containerHeight = 600; 
  const overscan = 10;

  const filteredAndSortedData = useMemo(() => {
    let result = data.filter((row) => {
      return allColumns.every((col) => {
        if (!filters[col]) return true;
        
        const cellValue = String(row[col]).toLowerCase();
        const filterValue = filters[col].toLowerCase();
        const mode = filterModes[col] || 'contains';

        switch (mode) {
          case 'startsWith':
            return cellValue.startsWith(filterValue);
          case 'endsWith':
            return cellValue.endsWith(filterValue);
          default:
            return cellValue.includes(filterValue);
        }
      });
    });

    if (sortBy && sortOrder) {
      result = [...result].sort((a, b) => {
        const aValue = a[sortBy];
        const bValue = b[sortBy];

        if (aValue === bValue) return 0;
        
        const comparison = aValue > bValue ? 1 : -1;
        return sortOrder === 'asc' ? comparison : -comparison;
      });
    }

    return result;
  }, [data, allColumns, filters, filterModes, sortBy, sortOrder]);

  // Virtualization constants
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const endIndex = Math.min(filteredAndSortedData.length, Math.floor((scrollTop + containerHeight) / rowHeight) + overscan);
  const visibleRows = filteredAndSortedData.slice(startIndex, endIndex);
  const paddingTop = startIndex * rowHeight;
  const paddingBottom = (filteredAndSortedData.length - endIndex) * rowHeight;

  const handleFilterChange = (col: string, value: string) => {
    setFilters((prev) => ({ ...prev, [col]: value }));
  };

  const handleClearFilter = (col: string) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      delete newFilters[col];
      return newFilters;
    });
  };

  // Reset scroll to top when filtering or sorting changes
  useEffect(() => {
    if (viewport.current) {
      viewport.current.scrollTo({ top: 0 });
    }
    setScrollTop(0);
  }, [filters, sortBy, sortOrder]);

  if (!data || data.length === 0) {
    return <Text ta="center" py="xl">אין נתונים להצגה</Text>;
  }

  return (
    <ScrollArea 
      className={classes.tableContainer} 
      dir="rtl" 
      h={containerHeight}
      onScrollPositionChange={(p) => setScrollTop(p.y)}
      viewportRef={viewport}
    >
      <Table 
        className={classes.table} 
        horizontalSpacing="xs" 
        verticalSpacing="xs"
        stickyHeader
        stickyHeaderOffset={0}
      >
        <Table.Thead className={classes.thead}>
          <Table.Tr className={classes.headerRow}>
            {renderingColumns.map((col) => (
              <Table.Th 
                key={col} 
                className={`${classes.headerCell} ${col === '#' ? classes.colFixed15 : classes.dataCell} ${col !== '#' ? classes.sortableHeader : ''}`}
                onClick={() => handleSort(col)}
              >
                <Group justify="center" gap="xs">
                  <Text fw={700} size="xs" tt="uppercase">{col}</Text>
                  {sortBy === col ? (
                    sortOrder === 'asc' ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />
                  ) : col !== '#' ? null : null}
                </Group>
              </Table.Th>
            ))}
          </Table.Tr>
          <Table.Tr className={classes.filterRow}>
            {renderingColumns.map((col) => (
              <Table.Th 
                key={`${col}-filter`} 
                className={`${classes.filterCell} ${col === '#' ? classes.colFixed15 : classes.dataCell}`}
              >
                {col !== '#' && (
                  <Box className={classes.filterWrapper}>
                    <Box 
                      className={classes.filterLabelWrapper} 
                      onClick={() => handleToggleFilterMode(col)}
                    >
                      <Text fw={700} style={{ fontSize: '10px' }} c="madagascar">
                        {getFilterLabel(filterModes[col] || 'contains')}
                      </Text>
                    </Box>
                    <TextInput
                      variant="unstyled"
                      size="xs"
                      placeholder="הקלד ערך..."
                      value={filters[col] || ''}
                      onChange={(e) => handleFilterChange(col, e.currentTarget.value)}
                      className={classes.filterInput}
                    />
                    {filters[col] && (
                      <ActionIcon 
                         variant="transparent" 
                         size="xs" 
                         c="gray.7" 
                         onClick={() => handleClearFilter(col)}
                         mx={4}
                      >
                        <IconX size={12} />
                      </ActionIcon>
                    )}
                  </Box>
                )}
              </Table.Th>
            ))}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {paddingTop > 0 && (
            <Table.Tr style={{ height: `${paddingTop}px` }}>
              <Table.Td colSpan={renderingColumns.length} p={0} />
            </Table.Tr>
          )}
          {visibleRows.map((row, relativeIndex) => {
            const index = startIndex + relativeIndex;
            const isHighlighted = row['#'] === 6 || row['#'] === 10;
            return (
              <Table.Tr key={index} className={`${classes.row} ${isHighlighted ? classes.highlightRow : ''}`}>
                {renderingColumns.map((col) => (
                  <Table.Td 
                    key={`${index}-${col}`} 
                    className={`${classes.cell} ${col === '#' ? classes.indexCell : ''} ${col === '#' ? classes.colFixed15 : classes.dataCell}`} 
                    ta="center"
                    h={rowHeight}
                  >
                    <Text size="xs" fw={col === 'שם הרשומה' ? 700 : 400} c={col === 'מזהה' ? 'madagascar' : 'inherit'} truncate="end">
                      {row[col]}
                    </Text>
                  </Table.Td>
                ))}
              </Table.Tr>
            );
          })}
          {paddingBottom > 0 && (
            <Table.Tr style={{ height: `${paddingBottom}px` }}>
              <Table.Td colSpan={renderingColumns.length} p={0} />
            </Table.Tr>
          )}
        </Table.Tbody>
      </Table>
    </ScrollArea>
  );
};
