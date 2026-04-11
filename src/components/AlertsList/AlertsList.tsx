import { useState, useMemo } from 'react';
import { Switch, ActionIcon, Box } from '@mantine/core';
import { IconChevronLeft, IconEdit, IconTrash } from '@tabler/icons-react';
import { MOCK_ALERTS } from '../../mockData/alerts';
import classes from './AlertsList.module.css';

interface AlertsListProps {
  userSearchQuery: string;
  alertSearchQuery: string;
}

export const AlertsList = ({ userSearchQuery, alertSearchQuery }: AlertsListProps) => {
  const [alerts, setAlerts] = useState(MOCK_ALERTS);

  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      const matchesUser = alert.username.toLowerCase().includes(userSearchQuery.toLowerCase());
      const matchesAlert = alert.title.toLowerCase().includes(alertSearchQuery.toLowerCase());
      return matchesUser && matchesAlert;
    });
  }, [alerts, userSearchQuery, alertSearchQuery]);

  const handleToggleEmail = (id: string) => {
    setAlerts(current =>
      current.map(alert =>
        alert.id === id ? { ...alert, emailAlerts: !alert.emailAlerts } : alert
      )
    );
  };

  return (
    <div className={classes.listContainer}>
      <div className={classes.headerGrid}>
        <div className={classes.headerCell}>שם התראה ותיאור</div>
        <div className={classes.headerCell}>שם משתמש</div>
        <div className={classes.headerCell}>תאריך יצירה</div>
        <div className={`${classes.headerCell} ${classes.cellCenter}`}>התראות למייל</div>
        <div className={`${classes.headerCell} ${classes.cellLeft}`}>פעולות</div>
      </div>

      <div className={classes.listScroll}>
        {filteredAlerts.map(alert => (
          <div key={alert.id} className={classes.alertCard}>
            <div className={classes.cardGrid}>
              
              <div className={classes.alertTitleContainer}>
                <div className={classes.alertTitleRow}>
                  <IconChevronLeft size={18} className={classes.alertChevron} />
                  <div className={classes.alertTitle} title={alert.title}>
                    {alert.title}
                  </div>
                </div>
                <div className={classes.alertDesc} title={alert.description}>
                  {alert.description}
                </div>
              </div>

              <div className={classes.username} title={alert.username}>
                {alert.username}
              </div>

              <div className={classes.date}>
                {alert.creationDate}
              </div>

              <Box display="flex" style={{ justifyContent: 'center' }}>
                <Switch 
                  checked={alert.emailAlerts}
                  onChange={() => handleToggleEmail(alert.id)}
                  color="#3e417c"
                  size="md"
                  styles={{
                    thumb: { border: 'none' },
                    track: { cursor: 'pointer' }
                  }}
                  thumbIcon={<></>}
                />
              </Box>

              <div className={classes.actionsContainer}>
                <ActionIcon variant="subtle" color="gray" size="lg" radius="xl" className={classes.editAction}>
                  <IconEdit size={20} />
                </ActionIcon>
                <ActionIcon variant="subtle" color="gray" size="lg" radius="xl" className={classes.deleteAction}>
                  <IconTrash size={20} />
                </ActionIcon>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
