import { useEffect, useState } from 'react';
import { Container, Stack, TextInput, Text } from '@mantine/core';
import { IconSearch, IconPlus } from '@tabler/icons-react';
import { Navigation } from '../components/Navigation/Navigation';
import { AlertsList } from '../components/AlertsList/AlertsList';
import classes from './Alerts.module.css';

const PAGE_TITLE = 'התראות';

export const AlertsPage = () => {
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [alertSearchQuery, setAlertSearchQuery] = useState('');

  useEffect(() => {
    document.title = `Madagascar V42 | ${PAGE_TITLE}`;
  }, []);

  return (
    <div className={classes.page} dir="rtl">
      <Navigation />

      <Container size={1600} py={48} w="100%" style={{ maxWidth: '1600px' }}>
        <Stack gap={32}>
          <div className={classes.searchActionsContainer}>
            <div className={classes.searchInputs}>
              <TextInput
                placeholder="שם משתמש"
                size="md"
                rightSection={<IconSearch size={18} stroke={1.5} style={{ opacity: 0.6 }} />}
                value={userSearchQuery}
                onChange={(e) => setUserSearchQuery(e.currentTarget.value)}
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
              <TextInput
                placeholder="שם התראה"
                size="md"
                rightSection={<IconSearch size={18} stroke={1.5} style={{ opacity: 0.6 }} />}
                value={alertSearchQuery}
                onChange={(e) => setAlertSearchQuery(e.currentTarget.value)}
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
            </div>

            <button type="button" className={classes.addBtn} onClick={() => console.log('Create new alert')}>
              <IconPlus size={20} stroke={2.5} />
              <Text span fw={700}>
                יצירת התראה חדשה
              </Text>
            </button>
          </div>

          <AlertsList userSearchQuery={userSearchQuery} alertSearchQuery={alertSearchQuery} />
        </Stack>
      </Container>
    </div>
  );
};
