import { ReactNode } from 'react';
import { Paper, Box, Text, UnstyledButton } from '@mantine/core';
import classes from './SearchSuggestions.module.css';

interface SuggestionItem {
    label: string;
    icon?: ReactNode;
    onClick?: () => void;
}

interface SearchSuggestionsProps {
    title?: string;
    suggestions: SuggestionItem[];
    opened?: boolean;
}

export const SearchSuggestions = ({ title = 'כמוסות מילים', suggestions, opened = false }: SearchSuggestionsProps) => {
    if (!opened) return null;

    return (
        <Paper className={classes.suggestions} radius="lg" shadow="xl">
            <Box px="md" py={8} className={classes.suggestionHeader}>
                <Text size="sm" fw={700} c="dimmed">{title}</Text>
            </Box>
            {suggestions.map((item, index) => (
                <UnstyledButton key={index} className={classes.suggestionItem} onClick={item.onClick}>
                    {item.icon}
                    <Text fw={500}>{item.label}</Text>
                </UnstyledButton>
            ))}
        </Paper>
    );
};
