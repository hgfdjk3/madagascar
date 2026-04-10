import { useState, useMemo } from 'react';
import { repositoryStatusData, RepositoryStatus } from '../../mockData/repositoryStatus';

type SortKey = keyof RepositoryStatus;

export const useRepositoryStatus = (search: string) => {
  const [sortBy, setSortBy] = useState<SortKey | null>(null);
  const [reverseSortDirection, setReverseSortDirection] = useState(false);

  const setSorting = (field: SortKey) => {
    const reversed = field === sortBy ? !reverseSortDirection : false;
    setReverseSortDirection(reversed);
    setSortBy(field);
  };

  const filteredData = useMemo(() => {
    let data = [...repositoryStatusData];

    if (search) {
      const query = search.toLowerCase().trim();
      data = data.filter((item) =>
        item.name.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query) ||
        item.status.toLowerCase().includes(query)
      );
    }

    if (sortBy) {
      data.sort((a, b) => {
        const valA = a[sortBy];
        const valB = b[sortBy];
        if (typeof valA === 'string' && typeof valB === 'string') {
          return reverseSortDirection ? valB.localeCompare(valA) : valA.localeCompare(valB);
        }
        return 0;
      });
    }

    return data;
  }, [search, sortBy, reverseSortDirection]);

  return {
    sortBy,
    reverseSortDirection,
    setSorting,
    filteredData,
  };
}
