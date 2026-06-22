import React, { memo } from 'react';
import { ScrollView, StyleSheet, View, type DimensionValue } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from '../Text';

export interface TableColumn<T> {
  key: keyof T | string;
  title: string;
  width?: DimensionValue;
  render?: (row: T, index: number) => React.ReactNode;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (row: T, index: number) => string;
}

function TableComponent<T extends Record<string, unknown>>({
  columns,
  data,
  keyExtractor,
}: TableProps<T>) {
  const theme = useTheme();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={[styles.table, { borderColor: theme.colors.border, borderRadius: theme.radius.lg }]}>
        <View style={[styles.headerRow, { backgroundColor: theme.colors.muted, borderBottomColor: theme.colors.border }]}>
          {columns.map(col => (
            <View key={String(col.key)} style={[styles.cell, col.width ? { width: col.width } : styles.flex]}>
              <Text variant="label" muted>
                {col.title}
              </Text>
            </View>
          ))}
        </View>
        {data.map((row, index) => (
          <View
            key={keyExtractor(row, index)}
            style={[styles.row, { borderBottomColor: theme.colors.border }]}>
            {columns.map(col => (
              <View key={String(col.key)} style={[styles.cell, col.width ? { width: col.width } : styles.flex]}>
                {col.render ? (
                  col.render(row, index)
                ) : (
                  <Text variant="body">{String(row[col.key as keyof T] ?? '')}</Text>
                )}
              </View>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

export const Table = memo(TableComponent) as typeof TableComponent;

const styles = StyleSheet.create({
  table: { borderWidth: 1, overflow: 'hidden', minWidth: '100%' },
  headerRow: { flexDirection: 'row', borderBottomWidth: 1 },
  row: { flexDirection: 'row', borderBottomWidth: StyleSheet.hairlineWidth },
  cell: { padding: 12, justifyContent: 'center' },
  flex: { flex: 1, minWidth: 100 },
});
