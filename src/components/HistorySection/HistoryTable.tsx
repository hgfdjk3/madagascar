import { Paper, Table, Flex, UnstyledButton, Text, ScrollArea } from '@mantine/core';
import classes from './HistorySection.module.css';

export interface HistoryRow {
    title: string;
    user: string;
    date: string;
    favorite: boolean;
}

interface HistoryTableProps {
    rows: HistoryRow[];
    onToggleFavorite: (index: number) => void;
}

export const HistoryTable = ({ rows, onToggleFavorite }: HistoryTableProps) => {
    return (
        <Paper className={classes.tableWrapper} radius="xl" withBorder flex={1} style={{ minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <ScrollArea scrollbars="y" scrollbarSize={3}>
                <Table verticalSpacing={6} horizontalSpacing="xl" className={classes.table}>
                    <Table.Tbody>


                        {rows.length === 0 ? (
                            <Table.Tr>
                                <Table.Td colSpan={4}>
                                    <Text ta="center" c="dimmed" py="md">
                                        לא נמצאו תוצאות
                                    </Text>
                                </Table.Td>
                            </Table.Tr>
                        ) : (
                            rows.map((row, idx) => (
                                <Table.Tr key={idx} className={classes.tableRow}>
                                    <Table.Td>
                                        <Flex align="center" gap={12}>
                                            <UnstyledButton
                                                className={row.favorite ? classes.starActive : classes.starInactive}
                                                onClick={() => onToggleFavorite(idx)}
                                            >
                                                <span className="material-symbols-outlined">star</span>
                                            </UnstyledButton>
                                            <Text fw={600}>{row.title}</Text>
                                        </Flex>
                                    </Table.Td>
                                    <Table.Td>
                                        <Text size="sm" c="dimmed">{row.user}</Text>
                                    </Table.Td>
                                    <Table.Td>
                                        <Text size="sm" c="dimmed">{row.date}</Text>
                                    </Table.Td>
                                    <Table.Td>
                                        <Flex justify="flex-end" align="center" gap={12}>
                                            <UnstyledButton className={classes.arrowBtn}>
                                                <span className="material-symbols-outlined">arrow_back</span>
                                            </UnstyledButton>
                                        </Flex>
                                    </Table.Td>

                                </Table.Tr>
                            ))
                        )}
                    </Table.Tbody>
                </Table>
            </ScrollArea>
        </Paper>
    );
};

