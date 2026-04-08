import { Group, Button, Box, Text, ActionIcon, Divider } from '@mantine/core';
import { 
  IconMaximize, 
  IconCalendar, 
  IconLayoutRows, 
  IconDownload, 
  IconChevronDown, 
} from '@tabler/icons-react';
import { ColumnManagement } from '../ColumnManagement/ColumnManagement';
import classes from './TableToolbar.module.css';

interface TableToolbarProps {
  columns: string[];
  visibleColumns: string[];
  onColumnToggle: (column: string) => void;
  onToggleFullscreen?: () => void;
}

export const TableToolbar = ({ 
  columns, 
  visibleColumns, 
  onColumnToggle,
  onToggleFullscreen
}: TableToolbarProps) => {
  return (
    <Box className={classes.toolbar}>
      <Group justify="space-between" h="100%" px="md">
        <Group gap="md">
          <ActionIcon 
            variant="transparent" 
            c="dimmed" 
            size="lg"
            onClick={onToggleFullscreen}
          >
            <IconMaximize size={18} />
          </ActionIcon>
          
          <Divider orientation="vertical" h={16} my="auto" />
          
          <ColumnManagement 
            columns={columns}
            visibleColumns={visibleColumns}
            onColumnToggle={onColumnToggle}
            className={classes.toolbarButton}
          />

          <Divider orientation="vertical" h={16} my="auto" />

          <Button 
            variant="transparent" 
            leftSection={<IconCalendar size={16} />}
            className={classes.toolbarButton}
          >
            01/01/24 - 31/05/24
          </Button>

          <Divider orientation="vertical" h={16} my="auto" />

          <Group gap={8}>
            <Text size="xs" fw={700} c="dimmed">קיבוץ לפי:</Text>
            <Button 
              variant="outline" 
              size="compact-xs" 
              rightSection={<IconChevronDown size={14} />}
              className={classes.selectButton}
            >
              בחר שדה..
            </Button>
          </Group>

          <Divider orientation="vertical" h={16} my="auto" />

          <Button 
            variant="transparent" 
            leftSection={<IconLayoutRows size={16} />}
            className={classes.toolbarButton}
          >
            גלישת טקסט
          </Button>

          <Divider orientation="vertical" h={16} my="auto" />

          <Button 
            variant="transparent" 
            leftSection={<IconDownload size={16} />}
            className={classes.toolbarButton}
          >
            ייצוא לאקסל
          </Button>
        </Group>

        <Text size="xs" c="dimmed">נמצאו 17,000 תוצאות</Text>
      </Group>
    </Box>
  );
};
