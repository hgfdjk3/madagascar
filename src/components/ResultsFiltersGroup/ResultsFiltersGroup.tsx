import { Box, Flex } from '@mantine/core';
import { DatabaseSelection } from '../DatabaseSelection/DatabaseSelection';
import { LayoutToggle } from '../LayoutToggle/LayoutToggle';
import classes from './ResultsFiltersGroup.module.css';

interface DatabaseOption {
  value: string;
  label: string;
  count?: string;
}

interface ResultsFiltersGroupProps {
  databaseOptions: DatabaseOption[];
  databaseValue: string;
  layout: string;
  onLayoutChange: (value: string) => void;
  onDatabaseChange?: (value: string) => void;
}

export const ResultsFiltersGroup = ({
  databaseOptions,
  databaseValue,
  layout,
  onLayoutChange,
  onDatabaseChange
}: ResultsFiltersGroupProps) => {
  return (
    <Box className={classes.container}>
      <Flex justify="space-between" align="center" w="100%">
        <DatabaseSelection
          data={databaseOptions}
          value={databaseValue}
          onChange={onDatabaseChange}
        />
        <LayoutToggle value={layout} onChange={onLayoutChange} />
      </Flex>
    </Box>
  );
};
