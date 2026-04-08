import { useState, useMemo } from 'react';
import { Container, Paper } from '@mantine/core';
import { motion, AnimatePresence } from 'framer-motion';
import classes from './HistorySection.module.css';
import { HistoryTabs, HistoryTab } from './HistoryTabs';
import { HistoryFilters } from './HistoryFilters';
import { HistoryTable, HistoryRow } from './HistoryTable';
import { SAVED_HISTORY_DATA, RECENT_HISTORY_DATA } from './historyData';

export const HistorySection = () => {
    const [activeTab, setActiveTab] = useState<HistoryTab>('saved');
    const [titleFilter, setTitleFilter] = useState('');
    const [userFilter, setUserFilter] = useState('');
    
    // Separate states for each tab's data
    const [savedData, setSavedData] = useState<HistoryRow[]>(SAVED_HISTORY_DATA);
    const [recentData, setRecentData] = useState<HistoryRow[]>(RECENT_HISTORY_DATA);

    const currentData = useMemo(() => 
        activeTab === 'saved' ? savedData : recentData
    , [activeTab, savedData, recentData]);

    const filteredData = useMemo(() => {
        return currentData.filter((item) => {
            const matchesTitle = item.title.toLowerCase().includes(titleFilter.toLowerCase());
            const matchesUser = item.user.toLowerCase().includes(userFilter.toLowerCase());
            return matchesTitle && matchesUser;
        });
    }, [currentData, titleFilter, userFilter]);

    const handleToggleFavorite = (index: number) => {
        const itemToToggle = filteredData[index];
        const toggle = (data: HistoryRow[]) => 
            data.map(item => item === itemToToggle ? { ...item, favorite: !item.favorite } : item);

        if (activeTab === 'saved') {
            setSavedData(toggle);
        } else {
            setRecentData(toggle);
        }
    };


    return (
        <section className={classes.section}>
            <Container size="md" className={classes.container}>
                <Paper className={classes.mainPaper} radius={40} p={24} shadow="xl" withBorder>
                    <HistoryTabs
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                    />

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
                        >

                            <HistoryFilters
                                titleFilter={titleFilter}
                                userFilter={userFilter}
                                onTitleChange={setTitleFilter}
                                onUserChange={setUserFilter}
                            />

                            <HistoryTable
                                rows={filteredData}
                                onToggleFavorite={handleToggleFavorite}
                            />
                        </motion.div>
                    </AnimatePresence>
                </Paper>
            </Container>
        </section>
    );
};
