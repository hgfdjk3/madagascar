import { SegmentedControl, Group } from '@mantine/core';
import { IconTable, IconChartLine } from '@tabler/icons-react';
import classes from './LayoutToggle.module.css';

interface LayoutToggleProps {
  value: string;
  onChange: (value: string) => void;
}

export const LayoutToggle = ({ value, onChange }: LayoutToggleProps) => {
  return (
    <SegmentedControl
      value={value}
      onChange={onChange}
      radius="xl"
      size="lg"
      classNames={{
        root: classes.root,
        indicator: classes.indicator,
        control: classes.control,
        label: classes.label,
      }}
      data={[
        {
          label: (
            <Group gap={6} justify='center' wrap='nowrap'>
              <IconTable size={14} />
              <span>תצוגת טבלה</span>
            </Group>
          ),
          value: 'table',
        },
        {
          label: (
            <Group gap={6} justify='center' wrap='nowrap'>
              <IconChartLine size={14} />
              <span>תצוגת גרף</span>
            </Group>
          ),
          value: 'graph',
        },
      ]}
    />
  );
};
