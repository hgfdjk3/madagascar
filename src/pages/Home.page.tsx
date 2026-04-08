import { Flex } from '@mantine/core';
import { Navigation } from '../components/Navigation/Navigation';
import { SearchSection } from '../components/SearchSection/SearchSection';
import { HistorySection } from '../components/HistorySection/HistorySection';
import { BackgroundDecoration } from '../components/BackgroundDecoration/BackgroundDecoration';
import '../index.css';

export function HomePage() {
  return (
    <Flex direction="column" h="100vh" bg="#edfcfc" pos="relative" dir="rtl">
        <Navigation />
        <SearchSection />
        <HistorySection />
        <BackgroundDecoration />
    </Flex>
  );
}
