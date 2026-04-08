import { Group, Text, Box, Divider } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import classes from './DatabaseSelection.module.css';

interface DatabaseOption {
    value: string;
    label: string;
    count?: string;
}

interface DatabaseSelectionProps {
    label?: string;
    data: DatabaseOption[];
    value?: string;
    onChange?: (value: string) => void;
}

export const DatabaseSelection = ({ 
    label = 'שם מאגר:', 
    data, 
    value = 'LAHA', 
    onChange 
}: DatabaseSelectionProps) => {
    return (
        <Group gap={12} mb={8}>
            <Text size="xs" fw={700} c="var(--mantine-color-gray-7)">
                {label}
            </Text>
            <Box className={classes.databaseContainer}>
                {data.map((item, index) => (
                    <Group key={item.value} gap={0}>
                        <button 
                            className={`${classes.databasePill} ${value === item.value ? classes.active : ''}`}
                            onClick={() => onChange?.(item.value)}
                        >
                            <Group gap={6}>
                                <Text inherit>{item.label}</Text>
                                {item.count && <Text inherit opacity={0.6}>({item.count})</Text>}
                                <IconChevronDown size={14} opacity={0.8} />
                            </Group>
                        </button>
                        {index < data.length - 1 && (
                            <Box 
                                style={{ 
                                    width: '1px', 
                                    height: '16px', 
                                    margin: '0 4px',
                                    backgroundColor: 'var(--mantine-color-gray-3)' 
                                }} 
                            />
                        )}
                    </Group>
                ))}
            </Box>
        </Group>
    );
};
