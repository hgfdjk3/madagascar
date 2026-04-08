import { Flex } from '@mantine/core';
import { Navigation } from '../components/Navigation/Navigation';
import { SearchResultsSection } from '../components/SearchResultsSection/SearchResultsSection';
import '../index.css';

export function SearchResultsPage() {
  return (
    <Flex direction="column" mih="100vh" bg="#edfcfc" pos="relative" dir="rtl">
        <Navigation />
        <SearchResultsSection />
    </Flex>
  );
}
