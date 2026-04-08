import { Table, Group, Text, Box, TextInput, ActionIcon } from '@mantine/core';
import { IconChevronUp, IconChevronDown, IconX } from '@tabler/icons-react';
import { ResizeHandle } from './ResizeHandle';
import { getColumnWidthVar } from './useColumnResize';
import classes from './DynamicTable.module.css';

interface TableHeadProps {
  columns: string[];
  sortBy: string | null;
  sortOrder: 'asc' | 'desc' | null;
  onSort: (col: string) => void;
  isResizingMode?: boolean;
  activeResizer: string | null;
  onResizeStart: (e: React.PointerEvent, col: string) => void;
  filters: Record<string, string>;
  onFilterChange: (col: string, value: string) => void;
  filterModes: Record<string, string>;
  onToggleFilterMode: (col: string) => void;
}

export const TableHead = ({
  columns,
  sortBy,
  sortOrder,
  onSort,
  isResizingMode,
  activeResizer,
  onResizeStart,
  filters,
  onFilterChange,
  filterModes,
  onToggleFilterMode,
}: TableHeadProps) => {
  const getFilterLabel = (mode: string) => {
    switch (mode) {
      case 'startsWith': return 'מתחיל ב';
      case 'endsWith': return 'מסתיים ב';
      default: return 'מכיל';
    }
  };

  return (
    <Table.Thead className={classes.thead}>
      <Table.Tr className={classes.headerRow}>
        {columns.map((col) => (
          <Table.Th
            key={col}
            className={`${classes.headerCell} ${col === '#' ? classes.colFixed15 : classes.sortableHeader}`}
            style={col !== '#' ? { width: `var(${getColumnWidthVar(col)}, 180px)` } : undefined}
            onClick={() => onSort(col)}
          >
            <Group justify="center" gap="xs" wrap="nowrap">
              <Text fw={700} size="xs" truncate>{col}</Text>
              {sortBy === col && (sortOrder === 'asc' ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />)}
            </Group>
            <ResizeHandle 
              visible={!!isResizingMode && col !== '#'}
              isActive={activeResizer === col}
              onPointerDown={(e) => onResizeStart(e, col)}
            />
          </Table.Th>
        ))}
      </Table.Tr>
      <Table.Tr className={classes.filterRow}>
        {columns.map((col) => (
          <Table.Th
            key={`${col}-filter`}
            className={`${classes.filterCell} ${col === '#' ? classes.colFixed15 : ''}`}
            style={col !== '#' ? { width: `var(${getColumnWidthVar(col)}, 180px)` } : undefined}
          >
            {col !== '#' && (
              <Box className={classes.filterWrapper}>
                <Box className={classes.filterLabelWrapper} onClick={(e) => { e.stopPropagation(); onToggleFilterMode(col); }}>
                  <Text fw={700} style={{ fontSize: '10px' }} c="madagascar" truncate>
                    {getFilterLabel(filterModes[col] || 'contains')}
                  </Text>
                </Box>
                <TextInput
                  variant="unstyled"
                  size="xs"
                  placeholder="..."
                  value={filters[col] || ''}
                  onChange={(e) => onFilterChange(col, e.currentTarget.value)}
                  className={classes.filterInput}
                />
                {filters[col] && (
                  <ActionIcon 
                    variant="transparent" 
                    size="xs" 
                    c="gray.7" 
                    onClick={() => onFilterChange(col, '')}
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
  );
};
