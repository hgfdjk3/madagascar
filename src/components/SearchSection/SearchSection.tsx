import { useState, useMemo } from 'react';
import { Container, Box, Flex, Group } from '@mantine/core';
import { IconFlask, IconBell } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import classes from './SearchSection.module.css';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { DatabaseSelection } from '../DatabaseSelection/DatabaseSelection';
import { SearchInput } from '../SearchInput/SearchInput';
import { SearchSuggestions } from '../SearchSuggestions/SearchSuggestions';
import { SearchMainButton } from '../SearchMainButton/SearchMainButton';
import { ActionButton } from '../ActionButton/ActionButton';
import { AdvancedSearchModal } from '../AdvancedSearchModal/AdvancedSearchModal';

const DATABASE_OPTIONS = [
    { value: 'LAHA', label: 'LAHA' },
    { value: 'QOIQ', label: 'QOIQ' },
    { value: 'MAMO', label: 'MAMO' },
    { value: 'VANS', label: 'VANS' },
    { value: 'XORI', label: 'XORI' },
];

const SUGGESTIONS = [
    { label: 'כמוסת מונחים רפואיים א\'', icon: <IconFlask size={18} /> },
    { label: 'כמוסת מונחים רפואיים ב\'', icon: <IconFlask size={18} /> },
    { label: 'כמוסת מונחים רפואיים - קרדיולוגיה', icon: <IconFlask size={18} /> },
];

export const SearchSection = () => {
    const [searchQuery, setSearchQuery] = useState('מונחים רפואיים');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [advancedSearchOpened, setAdvancedSearchOpened] = useState(false);
    const navigate = useNavigate();

    const filteredSuggestions = useMemo(() => {
        return SUGGESTIONS.filter(item =>
            item.label.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    return (
        <section className={classes.section}>
            <Container size="1400px">

                <BrandLogo />
                <Flex direction="column" align="center" gap={30}>

                    <Box w="100%" className={classes.searchArea}>
                        {/* Database Selections */}
                        <DatabaseSelection
                            data={DATABASE_OPTIONS}
                            onChange={(val) => console.log('Database changed:', val)}
                        />

                        {/* Search Bar */}
                        <Flex gap={16} align="center">
                            <Box flex={1} pos="relative">
                                <SearchInput
                                    value={searchQuery}
                                    onChange={setSearchQuery}
                                    onFocus={() => setShowSuggestions(true)}
                                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                    onAdvancedSearchClick={() => setAdvancedSearchOpened(true)}
                                />

                                {/* Dropdown Suggestions */}
                                <SearchSuggestions
                                    suggestions={filteredSuggestions}
                                    opened={showSuggestions && filteredSuggestions.length > 0}
                                />
                            </Box>

                            <SearchMainButton
                                label="בואו נחפש"
                                onClick={() => {
                                    setShowSuggestions(false);
                                    navigate('/results');
                                }}
                            />
                        </Flex>
                    </Box>


                    {/* Action Buttons */}
                    <Group gap={16} pb="xl">
                        <ActionButton
                            icon={<IconFlask size={20} />}
                            label="יצירת כמוסה"
                            onClick={() => console.log('Create capsule')}
                        />
                        <ActionButton
                            icon={<IconBell size={20} />}
                            label="יצירת התראה"
                            onClick={() => console.log('Create Notification')}
                        />
                    </Group>
                </Flex>
            </Container>

            <AdvancedSearchModal 
                opened={advancedSearchOpened} 
                onClose={() => setAdvancedSearchOpened(false)} 
            />
        </section>
    );
};
