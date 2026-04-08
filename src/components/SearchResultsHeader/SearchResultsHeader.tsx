import { Group } from '@mantine/core';
import { SearchInputPill } from '../SearchInputPill/SearchInputPill';
import { SearchActionsGroup } from '../SearchActionsGroup/SearchActionsGroup';

interface Tag {
  id: string;
  label: string;
}

interface SearchResultsHeaderProps {
  value: string;
  onChange: (value: string) => void;
  tags: Tag[];
  onRemoveTag: (id: string) => void;
  onSearchClick?: () => void;
}

export const SearchResultsHeader = ({ 
  value, 
  onChange, 
  tags, 
  onRemoveTag,
  onSearchClick
}: SearchResultsHeaderProps) => {
  return (
    <Group justify="center" w="100%" mt="lg" mb="xl">
      <Group gap={12} style={{ maxWidth: '900px', width: '100%' }} wrap="nowrap">
        <SearchInputPill 
          value={value} 
          onChange={onChange} 
          tags={tags} 
          onRemoveTag={onRemoveTag} 
        />
        <SearchActionsGroup onSearchClick={onSearchClick} />
      </Group>
    </Group>
  );
};
