import { useState, useMemo } from 'react';
import { Menu, Button, Box, TextInput, Text, Divider, Group, Checkbox } from '@mantine/core';
import { IconColumns } from '@tabler/icons-react';
import classes from './ColumnManagement.module.css';

interface ColumnManagementProps {
  columns: string[];
  visibleColumns: string[];
  onColumnToggle: (column: string) => void;
  className?: string;
}

export const ColumnManagement = ({ 
  columns, 
  visibleColumns, 
  onColumnToggle,
  className 
}: ColumnManagementProps) => {
  const [search, setSearch] = useState('');

  const filteredColumns = useMemo(() => {
    return columns.filter(col => 
      col.toLowerCase().includes(search.toLowerCase()) && col !== '#'
    );
  }, [columns, search]);

  const visibleCount = visibleColumns.length;
  const totalCount = columns.length;

  return (
    <Menu shadow="md" width={280} position="bottom-end" offset={10}>
      <Menu.Target>
        <Button 
          variant="transparent" 
          leftSection={<IconColumns size={16} />}
          className={className}
        >
          ניהול עמודות
        </Button>
      </Menu.Target>

      <Menu.Dropdown p={16} className={classes.dropdown}>
        <Box mb={12}>
          <TextInput 
            placeholder="חפש עמודה..." 
            size="xs" 
            radius="md"
            mb={8}
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
            className={classes.searchInput}
          />
          <Text size="10px" c="dimmed" ta="right">
            {visibleCount} מתוך {totalCount} עמודות מוצגות
          </Text>
        </Box>
        <Divider mb={8} />
        <Box className={classes.columnList}>
          {filteredColumns.map((col) => (
            <Group key={col} gap={8} py={4}>
              <Checkbox 
                checked={visibleColumns.includes(col)}
                onChange={() => onColumnToggle(col)}
                color="madagascar" 
                size="xs" 
                label={col} 
                className={classes.checkbox}
              />
            </Group>
          ))}
        </Box>
      </Menu.Dropdown>
    </Menu>
  );
};
