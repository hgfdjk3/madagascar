import { useState } from 'react';
import { Container, Flex, Text, Box } from '@mantine/core';
import classes from './SearchResultsSection.module.css';
import { SearchResultsHeader } from '../SearchResultsHeader/SearchResultsHeader';
import { ResultsFiltersGroup } from '../ResultsFiltersGroup/ResultsFiltersGroup';
import { ResultsTableView } from '../ResultsTableView/ResultsTableView';
import { SEARCH_RESULTS_MOCK_DATA, DATABASE_OPTIONS } from '../../mockData/searchResults';

export const SearchResultsSection = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [layout, setLayout] = useState('table');
    const [tags, setTags] = useState([
        { id: '1', label: 'נתוני טלמטריה' },
        { id: '2', label: 'קידוח' }
    ]);

    const handleRemoveTag = (id: string) => {
        setTags(tags.filter(t => t.id !== id));
    };

    return (
        <section className={classes.section}>
            <Container size="1600px" style={{ maxWidth: '100%', width: '100%' }}>
                <Flex direction="column" gap="md">
                    <SearchResultsHeader 
                        value={searchQuery} 
                        onChange={setSearchQuery} 
                        tags={tags}
                        onRemoveTag={handleRemoveTag}
                    />

                    <ResultsFiltersGroup 
                        databaseOptions={DATABASE_OPTIONS}
                        layout={layout}
                        onLayoutChange={setLayout}
                    />

                    {layout === 'table' ? (
                        <ResultsTableView data={SEARCH_RESULTS_MOCK_DATA} />
                    ) : (
                        <Box h={400} bg="gray.0" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Text c="dimmed">תצוגת גרף - בקרוב</Text>
                        </Box>
                    )}
                </Flex>
            </Container>
        </section>
    );
};
