import { useState, useMemo, useEffect } from 'react';

export interface UseTableDataProps {
  data: Record<string, any>[];
  allColumns: string[];
  visibleColumns: string[];
  groupBy?: string | null;
}

export const useTableData = ({ data, allColumns, visibleColumns, groupBy }: UseTableDataProps) => {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [filterModes, setFilterModes] = useState<Record<string, 'contains' | 'startsWith' | 'endsWith'>>({});
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setExpandedGroups({});
  }, [groupBy]);

  const handleSort = (col: string, activeResizer?: string | null) => {
    if (col === '#' || activeResizer) return;
    if (sortBy === col) {
      if (sortOrder === 'asc') setSortOrder('desc');
      else { setSortBy(null); setSortOrder(null); }
    } else {
      setSortBy(col);
      setSortOrder('asc');
    }
  };

  const handleFilterChange = (col: string, val: string) => {
    setFilters(prev => val ? { ...prev, [col]: val } : (({ [col]: _, ...rest }) => rest)(prev));
  };

  const handleToggleFilterMode = (col: string) => {
    setFilterModes(prev => ({ 
      ...prev, 
      [col]: (prev[col] === 'contains' ? 'startsWith' : prev[col] === 'startsWith' ? 'endsWith' : 'contains') 
    }));
  };

  const renderingColumns = useMemo(() => {
    const cols = visibleColumns.filter(c => allColumns.includes(c));
    return allColumns.includes('#') && !cols.includes('#') ? ['#', ...cols] : cols;
  }, [visibleColumns, allColumns]);

  const filteredAndSortedData = useMemo(() => {
    let result = (data || []).filter((row) => 
      allColumns.every((col) => {
        if (!filters[col]) return true;
        const cellValue = String(row[col]).toLowerCase();
        const filterVal = filters[col].toLowerCase();
        const mode = filterModes[col] || 'contains';
        return mode === 'startsWith' ? cellValue.startsWith(filterVal) : mode === 'endsWith' ? cellValue.endsWith(filterVal) : cellValue.includes(filterVal);
      })
    );

    if (groupBy) result = [...result].sort((a, b) => String(a[groupBy]).localeCompare(String(b[groupBy])));
    
    if (sortBy && sortOrder) {
      result = [...result].sort((a, b) => {
        if (groupBy) {
          const aG = String(a[groupBy]), bG = String(b[groupBy]);
          if (aG !== bG) return aG.localeCompare(bG);
        }
        const aV = a[sortBy], bV = b[sortBy];
        if (aV === bV) return 0;
        const comp = aV > bV ? 1 : -1;
        return sortOrder === 'asc' ? comp : -comp;
      });
    }
    return result;
  }, [data, allColumns, filters, filterModes, sortBy, sortOrder, groupBy]);

  const virtualRows = useMemo(() => {
    if (!groupBy) return filteredAndSortedData.map(row => ({ type: 'row' as const, data: row }));
    
    const rows: any[] = [];
    const groupsMap = new Map<string, any[]>();
    filteredAndSortedData.forEach(row => {
      const val = String(row[groupBy]);
      if (!groupsMap.has(val)) groupsMap.set(val, []);
      groupsMap.get(val)?.push(row);
    });
    
    groupsMap.forEach((gRows, val) => {
      const isExpanded = !!expandedGroups[val];
      rows.push({ type: 'header', value: val, count: gRows.length, isCollapsed: !isExpanded });
      if (isExpanded) gRows.forEach(row => rows.push({ type: 'row', data: row }));
    });
    return rows;
  }, [filteredAndSortedData, groupBy, expandedGroups]);

  const toggleGroupExpand = (value: string) => {
    setExpandedGroups(prev => ({ ...prev, [value]: !prev[value] }));
  };

  return {
    filters,
    filterModes,
    sortBy,
    sortOrder,
    handleSort,
    handleFilterChange,
    handleToggleFilterMode,
    renderingColumns,
    filteredAndSortedData,
    virtualRows,
    toggleGroupExpand
  };
};
