import { Group, Button, Box, Text, ActionIcon, Divider, Select, CloseButton, Combobox } from '@mantine/core';
import {
  IconMaximize,
  IconCalendar,
  IconLayoutRows,
  IconDownload,
  IconChevronDown,
  IconX,
  IconArrowAutofitWidth,
} from '@tabler/icons-react';
import { ColumnManagement } from '../ColumnManagement/ColumnManagement';
import classes from './TableToolbar.module.css';

interface TableToolbarProps {
  columns: string[];
  visibleColumns: string[];
  totalResults: number;
  onColumnToggle: (column: string) => void;
  onToggleFullscreen?: () => void;
  groupBy: string | null;
  onGroupByChange: (column: string | null) => void;
  isResizingMode: boolean;
  onToggleResizingMode: () => void;
}

export const TableToolbar = ({
  columns,
  visibleColumns,
  totalResults,
  onColumnToggle,
  onToggleFullscreen,
  groupBy,
  onGroupByChange,
  isResizingMode,
  onToggleResizingMode,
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
            <Select
              size="compact-xs"
              placeholder="בחר שדה.."
              data={columns.filter(c => c !== '#')}
              value={groupBy}
              onChange={onGroupByChange}
              className={classes.select}
              variant="unstyled"
              rightSection={
                groupBy ? (
                  <IconX
                    size={14}
                    style={{ cursor: 'pointer' }}
                    onClick={() => onGroupByChange(null)}
                  />
                ) : (
                  <IconChevronDown size={14} />
                )
              }
              comboboxProps={{ withinPortal: true, position: 'bottom-start' }}
              clearable={false}
              rightSectionPointerEvents="all"
            />
          </Group>

          <Divider orientation="vertical" h={16} my="auto" />

          <Button 
            variant={isResizingMode ? "filled" : "transparent"} 
            leftSection={<IconArrowAutofitWidth size={16} />}
            className={classes.toolbarButton}
            onClick={onToggleResizingMode}
          >
            התאמת רוחב עמודות
          </Button>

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

        <Text size="xs" c="dimmed">נמצאו {totalResults.toLocaleString()} תוצאות</Text>
      </Group>
    </Box>
  );
};
