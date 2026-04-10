import { Container, Flex, Text, Box } from '@mantine/core';
import { NavLink } from 'react-router-dom';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import classes from './Navigation.module.css';

export const Navigation = () => {
    return (
        <header className={classes.header}>
            <Container size="xl" className={classes.container}>
                <Flex className={classes.navFlex}>
                    <Flex className={classes.linksFlex}>
                        <NavLink to="/" className={({ isActive }) => isActive ? classes.activeLink : classes.link}>
                            דף הבית
                        </NavLink>
                        <NavLink to="/capsules" className={({ isActive }) => isActive ? classes.activeLink : classes.link}>
                            כמוסות
                        </NavLink>
                        <NavLink to="/alerts" className={({ isActive }) => isActive ? classes.activeLink : classes.link}>
                            התראות
                        </NavLink>
                        <NavLink to="/status" className={({ isActive }) => isActive ? classes.activeLink : classes.link}>
                            סטטוס מאגרים
                        </NavLink>
                    </Flex>
                    
                    <BrandLogo title="Madagascar V42" className={classes.brand} />
                </Flex>
            </Container>
        </header>
    );
};
