import { Table, Paper, ScrollArea, Text, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { useRepositoryStatus } from './useRepositoryStatus';
import { RepositoryStatusHeader } from './RepositoryStatusHeader';
import { RepositoryStatusRow } from './RepositoryStatusRow';
import classes from './RepositoryStatusTable.module.css';

interface RepositoryStatusTableProps {
  search: string;
  handleSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const RepositoryStatusTable = ({ search, handleSearchChange }: RepositoryStatusTableProps) => {
  const {
    sortBy,
    reverseSortDirection,
    setSorting,
    filteredData,
  } = useRepositoryStatus(search);

  const rows = filteredData.map((element) => (
    <RepositoryStatusRow key={element.id} element={element} />
  ));

  return (
    <Paper withBorder shadow="sm" radius="md" className={classes.paper}>
      <ScrollArea>
        <Table verticalSpacing="xs" horizontalSpacing="xl" ta="center">
          <Table.Thead className={classes.thead}>
            <Table.Tr>
              <RepositoryStatusHeader sorted={sortBy === 'name'} reversed={reverseSortDirection} onSort={() => setSorting('name')}>
                שם מקור
              </RepositoryStatusHeader>
              <RepositoryStatusHeader sorted={sortBy === 'type'} reversed={reverseSortDirection} onSort={() => setSorting('type')}>
                סוג
              </RepositoryStatusHeader>
              <RepositoryStatusHeader sorted={sortBy === 'firstEntryDate'} reversed={reverseSortDirection} onSort={() => setSorting('firstEntryDate')}>
                כניסה ראשונה
              </RepositoryStatusHeader>
              <RepositoryStatusHeader sorted={sortBy === 'lastEntryDate'} reversed={reverseSortDirection} onSort={() => setSorting('lastEntryDate')}>
                כניסה אחרונה
              </RepositoryStatusHeader>
              <RepositoryStatusHeader sorted={sortBy === 'status'} reversed={reverseSortDirection} onSort={() => setSorting('status')}>
                סטטוס
              </RepositoryStatusHeader>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {rows.length > 0 ? (
              rows
            ) : (
              <Table.Tr>
                <Table.Td colSpan={5}>
                  <Text fw={500} ta="center" py="xl" c="dimmed">
                    לא נמצאו נתונים תואמים
                  </Text>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </ScrollArea>
    </Paper>
  );
}
