import { useEffect, useState } from 'react';
import { Container, Stack, TextInput, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconSearch, IconPlus } from '@tabler/icons-react';
import { Navigation } from '../components/Navigation/Navigation';
import { CapsulesList } from '../components/CapsulesList/CapsulesList';
import { CapsuleFormModal } from '../components/CapsuleFormModal/CapsuleFormModal';
import { Capsule } from '../mockData/capsules';
import classes from './Capsules.module.css';

const PAGE_TITLE = 'כמוסות';

export const CapsulesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [opened, { open, close }] = useDisclosure(false);
  const [editingCapsule, setEditingCapsule] = useState<Capsule | null>(null);

  useEffect(() => {
    document.title = `Madagascar V42 | ${PAGE_TITLE}`;
  }, []);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.currentTarget.value);
  };

  return (
    <div className={classes.page} dir="rtl">
      <Navigation />

      <Container size={1600} py={48} w="100%" style={{ maxWidth: '1600px' }}>
        <Stack gap={32}>
          <div className={classes.searchContainer}>
            <TextInput
              placeholder="שם כמוסה"
              size="md"
              rightSection={<IconSearch size={18} stroke={1.5} style={{ opacity: 0.6 }} />}
              value={searchQuery}
              onChange={handleSearchChange}
              style={{ width: 350 }}
              styles={{
                input: {
                  backgroundColor: 'var(--mantine-color-white)',
                  borderColor: 'rgba(199, 197, 209, 0.3)',
                  borderRadius: 'var(--mantine-radius-xl)',
                  paddingRight: 'var(--mantine-spacing-md)',
                  boxShadow: 'var(--mantine-shadow-sm)',
                  borderWidth: '1px',
                },
              }}
            />

            <button type="button" className={classes.addBtn} onClick={() => { setEditingCapsule(null); open(); }}>
              <IconPlus size={20} stroke={2.5} />
              <Text span fw={700}>
                יצירת כמוסה חדשה
              </Text>
            </button>
          </div>

          <CapsulesList searchQuery={searchQuery} onEdit={(capsule) => { setEditingCapsule(capsule); open(); }} />
        </Stack>
      </Container>
      <CapsuleFormModal opened={opened} onClose={close} initialData={editingCapsule} />
    </div>
  );
};
