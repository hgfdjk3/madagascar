import { Group, Paper, Flex, TextInput } from '@mantine/core';
import classes from './HistorySection.module.css';

interface HistoryFiltersProps {
    titleFilter: string;
    userFilter: string;
    onTitleChange: (value: string) => void;
    onUserChange: (value: string) => void;
}

export const HistoryFilters = ({
    titleFilter,
    userFilter,
    onTitleChange,
    onUserChange,
}: HistoryFiltersProps) => {
    return (
        <Group gap={16} mb={24}>
            <Paper className={classes.filterBox} radius="lg" p="xs" flex={1}>
                <Flex align="center" gap={8}>
                    <span className="material-symbols-outlined">search</span>
                    <TextInput
                        variant="unstyled"
                        placeholder="שם חיפוש שימור..."
                        size="xs"
                        flex={1}
                        value={titleFilter}
                        onChange={(e) => onTitleChange(e.currentTarget.value)}
                        styles={{ input: { fontSize: '13px', fontWeight: 600 } }}
                    />
                </Flex>
            </Paper>
            <Paper className={classes.filterBox} radius="lg" p="xs" flex={1}>
                <Flex align="center" gap={8}>
                    <span className="material-symbols-outlined">person</span>
                    <TextInput
                        variant="unstyled"
                        placeholder="שם משתמש..."
                        size="xs"
                        flex={1}
                        value={userFilter}
                        onChange={(e) => onUserChange(e.currentTarget.value)}
                        styles={{ input: { fontSize: '13px', fontWeight: 600 } }}
                    />
                </Flex>
            </Paper>
        </Group>
    );
};
