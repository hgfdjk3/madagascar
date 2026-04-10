import { Table } from '@mantine/core';
import { RepositoryStatus } from '../../mockData/repositoryStatus';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import classes from './RepositoryStatusTable.module.css';

interface RepositoryStatusRowProps {
  element: RepositoryStatus;
}

export const RepositoryStatusRow = ({ element }: RepositoryStatusRowProps) => {
  return (
    <Table.Tr className={classes.row}>
      <Table.Td fw={500}>{element.name}</Table.Td>
      <Table.Td c="dimmed">{element.type}</Table.Td>
      <Table.Td c="dimmed" className={classes.tabularNums}>{element.firstEntryDate}</Table.Td>
      <Table.Td c="dimmed" className={classes.tabularNums}>{element.lastEntryDate}</Table.Td>
      <Table.Td>
        <StatusBadge status={element.status} />
      </Table.Td>
    </Table.Tr>
  );
}
