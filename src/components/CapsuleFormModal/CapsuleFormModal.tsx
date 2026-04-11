import { Modal, TextInput, TagsInput, Group, Button, Flex, Text, Box } from '@mantine/core';
import { IconChevronDown, IconDeviceFloppy } from '@tabler/icons-react';
import classes from './CapsuleFormModal.module.css';
import { Capsule } from '../../mockData/capsules';
import { useEffect, useState } from 'react';

interface CapsuleFormModalProps {
  opened: boolean;
  onClose: () => void;
  initialData?: Capsule | null;
}

export function CapsuleFormModal({ opened, onClose, initialData }: CapsuleFormModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editors, setEditors] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    if (opened) {
      setTitle(initialData?.title || '');
      setDescription(initialData?.description || '');
      const defaultCreator = initialData ? initialData.author : 'המשתמש הנוכחי';
      setEditors([defaultCreator]);
      const defaultTags = initialData?.tags || initialData?.values?.map(val => val.text) || [];
      setTags(defaultTags);
    }
  }, [opened, initialData]);

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      size="lg"
      radius="xl"
      padding="xl"
      shadow="xl"
      centered
    >
      <Box dir="rtl">
        <div className={classes.modalHeader}>
          <Text className={classes.modalTitle}>{initialData ? 'עריכת כמוסה' : 'יצירת כמוסה חדשה'}</Text>
        </div>

        <Flex direction="column" gap="lg">
          <Group grow align="flex-start" gap="lg">
            <TextInput
              label="שם כמוסה"
              placeholder="הזן שם עבור הכמוסה..."
              value={title}
              onChange={(e) => setTitle(e.currentTarget.value)}
              classNames={{ label: classes.label }}
              radius="md"
              size="md"
            />
            <TextInput
              label="תיאור"
              placeholder="תאר את מטרת הכמוסה..."
              value={description}
              onChange={(e) => setDescription(e.currentTarget.value)}
              classNames={{ label: classes.label }}
              radius="md"
              size="md"
            />
          </Group>

          <TagsInput
            label="מונחים עיקריים"
            placeholder="הוסף מונח..."
            value={tags}
            onChange={setTags}
            classNames={{ label: classes.label }}
            radius="md"
            size="md"
            clearable
          />

          <TagsInput
            label="מורשי עריכה"
            placeholder="הזן שמות מורשי עריכה..."
            value={editors}
            onChange={(val) => {
              const defaultCreator = initialData ? initialData.author : 'המשתמש הנוכחי';
              if (!val.includes(defaultCreator)) {
                setEditors([defaultCreator, ...val.filter(v => v !== defaultCreator)]);
              } else {
                setEditors(val);
              }
            }}
            className={classes.editorsInput}
            classNames={{ label: classes.label }}
            radius="md"
            size="md"
            clearable={false}
          />
        </Flex>

        <div className={classes.footer}>
          <Button
            variant="default"
            size="md"
            className={classes.cancelBtn}
            onClick={onClose}
          >
            ביטול
          </Button>
          <Button
            size="md"
            className={classes.saveBtn}
            onClick={onClose}
            rightSection={<IconDeviceFloppy size={20} />}
          >
            שמור
          </Button>
        </div>
      </Box>
    </Modal>
  );
}
