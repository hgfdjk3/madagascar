import { createTheme, MantineColorsTuple } from '@mantine/core';

const myColor: MantineColorsTuple = [
  '#f5f5fa',
  '#e1e0ff',
  '#c0c1ff',
  '#9e9fff',
  '#7b7cff',
  '#565996', // Primary
  '#3e417d',
  '#2a2c63',
  '#16174a',
  '#11124f',
];

export const theme = createTheme({
  primaryColor: 'madagascar',
  colors: {
    madagascar: myColor,
  },
  fontFamily: 'Inter, sans-serif',
});
