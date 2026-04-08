import { Box, UnstyledButton, Text } from '@mantine/core';
import { motion } from 'framer-motion';
import classes from './HistorySection.module.css';

export type HistoryTab = 'saved' | 'recent';

interface HistoryTabsProps {
    activeTab: HistoryTab;
    onTabChange: (tab: HistoryTab) => void;
}

export const HistoryTabs = ({ activeTab, onTabChange }: HistoryTabsProps) => {
    return (
        <Box className={classes.tabs}>
            <UnstyledButton
                className={`${classes.tab} ${activeTab === 'saved' ? classes.activeTab : ''}`}
                onClick={() => onTabChange('saved')}
            >
                <Text fw={700} size="xl">חיפושים שמורים</Text>
                {activeTab === 'saved' && (
                    <motion.div 
                        layoutId="activeTab" 
                        className={classes.tabIndicator} 
                    />
                )}
            </UnstyledButton>
            <UnstyledButton
                className={`${classes.tab} ${activeTab === 'recent' ? classes.activeTab : ''}`}
                onClick={() => onTabChange('recent')}
            >
                <Text fw={700} size="xl">חיפושים אחרונים</Text>
                {activeTab === 'recent' && (
                    <motion.div 
                        layoutId="activeTab" 
                        className={classes.tabIndicator} 
                    />
                )}
            </UnstyledButton>
        </Box>
    );
};

