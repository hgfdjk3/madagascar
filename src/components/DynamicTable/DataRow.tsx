import { Table, Text } from '@mantine/core';
import { ResizeHandle } from './ResizeHandle';
import { getColumnWidthVar } from './useColumnResize';
import classes from './DynamicTable.module.css';

interface DataRowProps {
  row: Record<string, any>;
  columns: string[];
  rowHeight: number;
  index: number;
  isResizingMode?: boolean;
  activeResizer?: string | null;
  onResizeStart: (e: React.PointerEvent, col: string) => void;
}

export const DataRow = ({ 
  row, 
  columns, 
  rowHeight, 
  index, 
  isResizingMode, 
  activeResizer, 
  onResizeStart 
}: DataRowProps) => {
  const isHighlighted = row['#'] === 6 || row['#'] === 10;
  
  return (
    <Table.Tr className={`${classes.row} ${isHighlighted ? classes.highlightRow : ''}`}>
      {columns.map((col) => (
        <Table.Td
          key={`${index}-${col}`}
          className={`${classes.cell} ${col === '#' ? classes.colFixed15 : ''}`}
          style={col !== '#' ? { width: `var(${getColumnWidthVar(col)}, 180px)` } : undefined}
          ta="center"
          h={rowHeight}
        >
          <Text size="xs" fw={col === 'שם הרשומה' ? 700 : 400} c={col === 'מזהה' ? 'madagascar' : 'inherit'} truncate="end">
            {row[col]}
          </Text>
          <ResizeHandle 
            visible={!!isResizingMode && col !== '#'}
            isActive={activeResizer === col}
            onPointerDown={(e) => onResizeStart(e, col)}
          />
        </Table.Td>
      ))}
    </Table.Tr>
  );
};
