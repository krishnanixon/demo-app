import React, { memo, useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../Button';
import { EmptyState } from '../EmptyState';
import { Loader } from '../Loader';
import { SearchInput } from '../SearchInput';
import { Table, type TableColumn } from '../Table';
import { Text } from '../Text';

export interface DataTableProps<T extends Record<string, unknown>> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (row: T, index: number) => string;
  searchable?: boolean;
  searchKeys?: (keyof T)[];
  sortable?: boolean;
  pageSize?: number;
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

function DataTableInner<T extends Record<string, unknown>>({
  columns,
  data,
  keyExtractor,
  searchable = true,
  searchKeys,
  sortable = true,
  pageSize = 10,
  loading = false,
  emptyTitle = 'No data',
  emptyDescription = 'There are no records to display.',
}: DataTableProps<T>) {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    let result = [...data];
    if (query && searchKeys) {
      const q = query.toLowerCase();
      result = result.filter(row =>
        searchKeys.some(k => String(row[k] ?? '').toLowerCase().includes(q)),
      );
    }
    if (sortKey && sortable) {
      result.sort((a, b) => {
        const av = String(a[sortKey] ?? '');
        const bv = String(b[sortKey] ?? '');
        const cmp = av.localeCompare(bv);
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }
    return result;
  }, [data, query, searchKeys, sortKey, sortDir, sortable]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageData = filtered.slice(page * pageSize, (page + 1) * pageSize);

  const handleSort = useCallback(
    (key: string) => {
      if (!sortable) return;
      if (sortKey === key) {
        setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortKey(key);
        setSortDir('asc');
      }
    },
    [sortKey, sortable],
  );

  const sortableColumns = useMemo(
    () =>
      columns.map(col => ({
        ...col,
        title: sortable
          ? `${col.title}${sortKey === col.key ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}`
          : col.title,
        render: col.render,
      })),
    [columns, sortKey, sortDir, sortable],
  );

  if (loading) return <Loader label="Loading data..." />;

  return (
    <View style={styles.container}>
      {searchable ? (
        <SearchInput value={query} onChangeText={setQuery} placeholder="Search records..." />
      ) : null}
      {pageData.length === 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        <Table columns={sortableColumns} data={pageData} keyExtractor={keyExtractor} />
      )}
      {totalPages > 1 ? (
        <View style={styles.pagination}>
          <Button
            variant="outline"
            size="sm"
            disabled={page === 0}
            onPress={() => setPage(p => p - 1)}>
            Previous
          </Button>
          <Text variant="caption" muted>
            Page {page + 1} of {totalPages}
          </Text>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages - 1}
            onPress={() => setPage(p => p + 1)}>
            Next
          </Button>
        </View>
      ) : null}
    </View>
  );
}

export const DataTable = memo(DataTableInner) as typeof DataTableInner;

const styles = StyleSheet.create({
  container: { gap: 16 },
  pagination: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16 },
});
