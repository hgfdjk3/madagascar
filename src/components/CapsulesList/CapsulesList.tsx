import { Box, Flex, Group, Text, Collapse } from '@mantine/core';
import { IconChevronLeft, IconEdit, IconTrash } from '@tabler/icons-react';
import { useState } from 'react';
import { capsulesData, Capsule } from '../../mockData/capsules';
import classes from './CapsulesList.module.css';

interface capsulesListProps {
  searchQuery: string;
  onEdit: (capsule: Capsule) => void;
}

export function CapsulesList({ searchQuery, onEdit }: capsulesListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const filteredData = capsulesData.filter(
    (capsule) =>
      capsule.title.includes(searchQuery)
  );

  return (
    <Box>
      <div className={classes.headerGrid}>
        <Text className={classes.headerText}>שם כמוסה ותיאור</Text>
        <Text className={classes.headerText}>שם משתמש</Text>
        <Text className={classes.headerText}>תאריך יצירה</Text>
        <Text className={`${classes.headerText} ${classes.headerRowActions}`}>פעולות</Text>
      </div>

      <div className={classes.container}>
        {filteredData.map((capsule) => (
          <div key={capsule.id} className={classes.bubble} onClick={() => toggleExpand(capsule.id)} style={{ cursor: 'pointer' }}>
            <div className={classes.grid}>
              <Flex direction="column" gap={4} style={{ overflow: 'hidden' }}>
                <Group gap={8} wrap="nowrap">
                  <IconChevronLeft 
                    className={classes.titleIcon} 
                    size={20} 
                    style={{ transform: expandedId === capsule.id ? 'rotate(-90deg)' : 'none', transition: 'transform 0.2s ease' }} 
                  />
                  <Text className={classes.bubbleTitle}>{capsule.title}</Text>
                </Group>
                <Box>
                  <Text className={classes.bubbleDescription}>{capsule.description}</Text>
                </Box>
              </Flex>
              <Box style={{ overflow: 'hidden' }}>
                <Text className={classes.bubbleAuthor}>{capsule.author}</Text>
              </Box>
              <Box>
                <Text className={classes.bubbleDate}>{capsule.date}</Text>
              </Box>
              <Group gap={8} justify="flex-end" wrap="nowrap">
                <button type="button" className={`${classes.iconBtn} ${classes.editBtn}`} aria-label="Edit" onClick={(e) => { e.stopPropagation(); onEdit(capsule); }}>
                  <IconEdit size={20} stroke={2} />
                </button>
                <button type="button" className={`${classes.iconBtn} ${classes.deleteBtn}`} aria-label="Delete" onClick={(e) => e.stopPropagation()}>
                  <IconTrash size={20} stroke={2} />
                </button>
              </Group>
            </div>
            
            <Collapse expanded={expandedId === capsule.id}>
              <div className={classes.badgeGroup}>
                {capsule.values && capsule.values.length > 0 ? (
                  capsule.values.map((val, idx) => (
                    <div
                      key={idx}
                      className={
                        val.state === 'must'
                          ? classes.badgeMust
                          : val.state === 'must_not'
                          ? classes.badgeMustNot
                          : classes.badgeShould
                      }
                    >
                      <span>{val.text}</span>
                    </div>
                  ))
                ) : (
                  <Text size="sm" c="dimmed">לא הוגדרו מונחים לכמוסה זו</Text>
                )}
              </div>
            </Collapse>
          </div>
        ))}
      </div>
    </Box>
  );
}
