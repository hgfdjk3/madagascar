import { ReactNode } from 'react';
import { UnstyledButton, Text } from '@mantine/core';
import classes from './ActionButton.module.css';

interface ActionButtonProps {
    icon: ReactNode;
    label: string;
    onClick?: () => void;
}

export const ActionButton = ({ icon, label, onClick }: ActionButtonProps) => {
    return (
        <UnstyledButton className={classes.actionBtn} onClick={onClick}>
            {icon}
            <Text size="sm" fw={700}>{label}</Text>
        </UnstyledButton>
    );
};
