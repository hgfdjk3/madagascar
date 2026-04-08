import { Group, Box, TextInput, UnstyledButton, Text } from '@mantine/core';
import { IconAdjustmentsHorizontal } from '@tabler/icons-react';
import { SearchTags } from '../SearchTags/SearchTags';
import classes from './SearchInputPill.module.css';

interface Tag {
  id: string;
  label: string;
}

interface SearchInputPillProps {
  value: string;
  onChange: (value: string) => void;
  tags: Tag[];
  onRemoveTag: (id: string) => void;
}

export const SearchInputPill = ({ value, onChange, tags, onRemoveTag }: SearchInputPillProps) => {
  return (
    <Box className={classes.searchBar}>
      <Group h="100%" gap={0} wrap="nowrap">
        <SearchTags tags={tags} onRemove={onRemoveTag} />
        
        <TextInput
          variant="unstyled"
          value={value}
          onChange={(e) => onChange(e.currentTarget.value)}
          className={classes.input}
          placeholder=""
        />

        <Box className={classes.divider} mx="md" />

        <UnstyledButton className={classes.advancedBtn}>
          <Text size="xs" fw={700}>חיפוש מתקדם</Text>
          <IconAdjustmentsHorizontal size={16} />
        </UnstyledButton>
      </Group>
    </Box>
  );
};
