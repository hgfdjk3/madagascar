import { Group, Box, Text } from '@mantine/core';
import { IconX } from '@tabler/icons-react';
import classes from './SearchTags.module.css';

interface Tag {
  id: string;
  label: string;
}

interface SearchTagsProps {
  tags: Tag[];
  onRemove: (id: string) => void;
}

export const SearchTags = ({ tags, onRemove }: SearchTagsProps) => {
  return (
    <Group gap="xs" px="xs">
      {tags.map((tag) => (
        <Box key={tag.id} className={classes.tag}>
          <Group gap={6}>
            <IconX 
              size={12} 
              className={classes.closeIcon} 
              onClick={(e) => {
                e.stopPropagation();
                onRemove(tag.id);
              }} 
            />
            <Text inherit size="xs" fw={600}>{tag.label}</Text>
          </Group>
        </Box>
      ))}
    </Group>
  );
};
