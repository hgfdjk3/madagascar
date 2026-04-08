import { useState, useMemo } from 'react';
import { Container, Flex, Text, Box } from '@mantine/core';
import classes from './SearchResultsSection.module.css';
import { SearchResultsHeader } from '../SearchResultsHeader/SearchResultsHeader';
import { ResultsFiltersGroup } from '../ResultsFiltersGroup/ResultsFiltersGroup';
import { ResultsTableView } from '../ResultsTableView/ResultsTableView';
import { getDatabaseData, DATABASE_OPTIONS } from '../../mockData/searchResults';

export const SearchResultsSection = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [layout, setLayout] = useState('table');
    const [selectedDatabase, setSelectedDatabase] = useState('LAHA');
    const [tags, setTags] = useState([
        { id: '1', label: 'נתוני טלמטריה' },
        { id: '2', label: 'קידוח' }
    ]);

    const handleRemoveTag = (id: string) => {
        setTags(tags.filter(t => t.id !== id));
    };

    const handleDatabaseChange = (value: string) => {
        setSelectedDatabase(value);
    };

    // Filter or modify data based on selected database to simulate a change
    const displayData = useMemo(() => {
        const option = DATABASE_OPTIONS.find(opt => opt.value === selectedDatabase);
        const count = option ? parseInt(option.count.replace(',', '')) : 123;
        
        // Return a subset or a differently seeded set of data
        // We now generate data specifically for this DB type
        return getDatabaseData(selectedDatabase, count);
    }, [selectedDatabase]);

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
                        databaseValue={selectedDatabase}
                        layout={layout}
                        onLayoutChange={setLayout}
                        onDatabaseChange={handleDatabaseChange}
                    />

                    {layout === 'table' ? (
                        <ResultsTableView data={displayData} />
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
