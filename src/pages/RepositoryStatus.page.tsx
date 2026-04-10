import { useEffect, useState } from 'react';
import { Container, Title, Stack, Group, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { Navigation } from '../components/Navigation/Navigation';
import { RepositoryStatusTable } from '../components/RepositoryStatusTable/RepositoryStatusTable';
import classes from './RepositoryStatus.module.css';

const PAGE_TITLE = 'סטטוס מאגרים';

export const RepositoryStatusPage = () => {
  const [search, setSearch] = useState('');

  useEffect(() => {
    document.title = `Madagascar V42 | ${PAGE_TITLE}`;
  }, []);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.currentTarget.value);
  };

  return (
    <div className={classes.page}>
      <Navigation />
      
      <Container size="6xl" py={48} w="100%">
        <Stack gap={32}>
          <Group justify="space-between" align="flex-end">
            <Title order={1} className={classes.title}>
              {PAGE_TITLE}
            </Title>
            <TextInput
              placeholder="חיפוש לפי שם, סוג או סטטוס..."
              size="md"
              leftSection={<IconSearch size={18} stroke={1.5} />}
              value={search}
              onChange={handleSearchChange}
              style={{ width: 400 }}
              styles={{
                input: {
                    backgroundColor: 'var(--mantine-color-white)',
                    borderColor: 'var(--mantine-color-gray-2)',
                }
              }}
            />
          </Group>
          
          <RepositoryStatusTable search={search} handleSearchChange={handleSearchChange} />
        </Stack>
      </Container>
    </div>
  );
}
