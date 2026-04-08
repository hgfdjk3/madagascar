import { Table, Group, ActionIcon, Text } from '@mantine/core';
import { IconChevronDown, IconChevronRight } from '@tabler/icons-react';
import classes from './DynamicTable.module.css';

interface GroupHeaderRowProps {
  groupBy: string;
  value: any;
  count: number;
  isCollapsed: boolean;
  onToggle: () => void;
  colSpan: number;
  rowHeight: number;
}

export const GroupHeaderRow = ({
  groupBy,
  value,
  count,
  isCollapsed,
  onToggle,
  colSpan,
  rowHeight,
}: GroupHeaderRowProps) => {
  return (
    <Table.Tr 
      className={classes.groupHeader}
      onClick={onToggle}
      style={{ cursor: 'pointer' }}
    >
      <Table.Td colSpan={colSpan} h={rowHeight}>
        <Group gap="xs" px="md">
          <ActionIcon size="xs" variant="transparent" c="madagascar">
            {isCollapsed ? <IconChevronRight size={14} /> : <IconChevronDown size={14} />}
          </ActionIcon>
          <Text size="xs" fw={700} c="madagascar">{groupBy}:</Text>
          <Text size="xs" fw={700}>{value}</Text>
          <Text size="xs" fw={500} c="dimmed">({count} רשומות)</Text>
        </Group>
      </Table.Td>
    </Table.Tr>
  );
};
