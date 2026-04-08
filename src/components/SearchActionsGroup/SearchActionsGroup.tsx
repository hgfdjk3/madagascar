import { Group, UnstyledButton, ActionIcon } from '@mantine/core';
import { IconArrowLeft, IconBell, IconBookmark } from '@tabler/icons-react';
import classes from './SearchActionsGroup.module.css';

interface SearchActionsGroupProps {
  onSearchClick?: () => void;
}

export const SearchActionsGroup = ({ onSearchClick }: SearchActionsGroupProps) => {
  return (
    <Group gap={8} h="100%" align="center">
      <UnstyledButton className={classes.mainButton} onClick={onSearchClick}>
        <span>בואו נחפש</span>
        <IconArrowLeft size={16} />
      </UnstyledButton>
      <ActionIcon variant="transparent" c="dimmed">
        <IconBookmark size={20} />
      </ActionIcon>
      <ActionIcon variant="transparent" c="dimmed">
        <IconBell size={20} />
      </ActionIcon>
    </Group>
  );
};
