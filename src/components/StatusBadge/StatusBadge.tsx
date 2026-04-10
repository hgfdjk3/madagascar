import { Box } from '@mantine/core';
import classes from './StatusBadge.module.css';

interface StatusBadgeProps {
  status: 'active' | 'pending' | 'error';
}

const labels = {
  active: 'פעיל',
  pending: 'בהמתנה',
  error: 'תקול',
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <Box className={classes.badge} data-status={status}>
      <Box className={classes.dot} />
      {labels[status]}
    </Box>
  );
}
