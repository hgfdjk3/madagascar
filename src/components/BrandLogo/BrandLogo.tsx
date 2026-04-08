import { Title } from '@mantine/core';
import classes from './BrandLogo.module.css';

interface BrandLogoProps {
    title?: string;
    className?: string;
}

export const BrandLogo = ({ title = 'MADAGASCAR', className }: BrandLogoProps) => {
    return (
        <Title className={className || classes.brandLogo} lh={1} order={1}>
            {title}
        </Title>
    );
};
