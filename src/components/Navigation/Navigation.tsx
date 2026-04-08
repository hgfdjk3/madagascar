import { Container, Flex, UnstyledButton, Text, Box } from '@mantine/core';
import classes from './Navigation.module.css';

export const Navigation = () => {
    return (
        <header className={classes.header}>
            <Container size="xl" h={64}>
                <Flex align="center" h="100%" gap={40} pos="relative">
                    <UnstyledButton className={classes.activeLink}>
                        <Text fw={700} size="lg" c="white">
                            דף הבית
                        </Text>
                    </UnstyledButton>
                    <UnstyledButton className={classes.link}>
                        <Text fw={500} size="lg" c="white" opacity={0.8}>
                            כמוסות
                        </Text>
                    </UnstyledButton>
                    <UnstyledButton className={classes.link}>
                        <Text fw={500} size="lg" c="white" opacity={0.8}>
                            התראות
                        </Text>
                    </UnstyledButton>
                    <UnstyledButton className={classes.link}>
                        <Text fw={500} size="lg" c="white" opacity={0.8}>
                            סטטוס מאגרים
                        </Text>
                    </UnstyledButton>
                    <Box className={classes.line} />
                </Flex>
            </Container>
        </header>
    );
};
