import { ReactNode } from 'react';
import { Flex, Paper, TextInput, Box, UnstyledButton, Text } from '@mantine/core';
import { IconAdjustmentsHorizontal } from '@tabler/icons-react';
import classes from './SearchInput.module.css';

interface SearchInputProps {
    placeholder?: string;
    defaultValue?: string;
    value?: string;
    onChange?: (value: string) => void;
    onFocus?: () => void;
    onBlur?: () => void;
    onAdvancedSearchClick?: () => void;
    advancedSearchIcon?: ReactNode;
    advancedSearchLabel?: string;
}

export const SearchInput = ({
    placeholder = 'הקלד כאן לחיפוש...',
    defaultValue,
    value,
    onChange,
    onFocus,
    onBlur,
    onAdvancedSearchClick,
    advancedSearchIcon = <IconAdjustmentsHorizontal size={20} />,
    advancedSearchLabel = 'חיפוש מתקדם'
}: SearchInputProps) => {
    return (
        <Paper className={classes.searchBubble} radius="full" flex={1} pos="relative">
            <Flex align="center" px="md" h={64}>
                <TextInput
                    variant="unstyled"
                    placeholder={placeholder}
                    defaultValue={defaultValue}
                    value={value}
                    onChange={(event) => onChange?.(event.currentTarget.value)}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    size="lg"
                    flex={1}
                    styles={{ input: { fontSize: '18px', fontWeight: 500 } }}
                    px={24}
                />
                <Box className={classes.divider} />
                <UnstyledButton className={classes.advancedSearchBtn} onClick={onAdvancedSearchClick}>
                    {advancedSearchIcon}
                    <Text size="sm" fw={700} className={classes.advancedText}>{advancedSearchLabel}</Text>
                </UnstyledButton>
            </Flex>
        </Paper>
    );
};
