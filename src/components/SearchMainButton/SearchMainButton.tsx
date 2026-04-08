import { ReactNode } from 'react';
import { UnstyledButton, Text } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import classes from './SearchMainButton.module.css';

interface SearchMainButtonProps {
    label: string;
    icon?: ReactNode;
    onClick?: () => void;
}

export const SearchMainButton = ({ label, icon, onClick }: SearchMainButtonProps) => {
    return (
        <UnstyledButton className={classes.searchBtn} onClick={onClick}>
            <Text fw={700} size="lg">{label}</Text>
            {icon || <IconArrowLeft size={24} />}
        </UnstyledButton>
    );
};
