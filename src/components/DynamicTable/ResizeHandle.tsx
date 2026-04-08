import { Box } from '@mantine/core';
import classes from './DynamicTable.module.css';

interface ResizeHandleProps {
  onPointerDown: (e: React.PointerEvent) => void;
  isActive: boolean;
  visible: boolean;
}

export const ResizeHandle = ({ onPointerDown, isActive, visible }: ResizeHandleProps) => {
  if (!visible) return null;
  
  return (
    <Box 
      className={`${classes.resizeHandle} ${isActive ? classes.resizing : ''}`} 
      onPointerDown={onPointerDown}
    />
  );
};
