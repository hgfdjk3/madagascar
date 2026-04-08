import { Box } from '@mantine/core';
import classes from './BackgroundDecoration.module.css';

export const BackgroundDecoration = () => {
    return (
        <>
            <Box className={classes.grid} />
            <Box className={classes.cubes} />
        </>
    );
};
