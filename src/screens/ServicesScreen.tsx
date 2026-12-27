// Hizmetleri listeler ve ad veya kategoriye göre filtreler.
import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Chip from '../components/Chip';
import EmptyView from '../components/EmptyView';
import SearchBar from '../components/SearchBar';
import ServiceCard from '../components/ServiceCard';
import { COLORS, FONT_SIZES, FONTS, SPACING } from '../constants/theme';
import { MOCK_SERVICES } from '../constants/mockServices';
import { RootStackParamList } from '../navigation/types';
import { ServiceCategory } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Filter = 'Tümü' | ServiceCategory;

const FILTERS: Filter[] = ['Tümü', 'Saç', 'Bakım', 'Makyaj', 'Tırnak'];

export default function ServicesScreen() {
  const navigation = useNavigation<Nav>();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('Tümü');

  const text = search.trim().toLocaleLowerCase('tr');
  const filtered = MOCK_SERVICES.filter(service => {
    const matchesCategory = filter === 'Tümü' || service.category === filter;
    const matchesText = service.name.toLocaleLowerCase('tr').includes(text);
    return matchesCategory && matchesText;
  });

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.title}>Hizmetler</Text>
        <SearchBar value={search} onChangeText={setSearch} placeholder="Hizmet ara" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
          keyboardShouldPersistTaps="handled"
        >
          {FILTERS.map((f) => (
            <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ServiceCard
            service={item}
            onPress={() => navigation.navigate('ServiceDetail', { serviceId: item.id })}
          />
        )}
        ListEmptyComponent={<EmptyView message="Aramanıza uygun hizmet bulunamadı." />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  top: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.md },
  title: {
    fontSize: FONT_SIZES.title,
    fontFamily: FONTS.serif,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  filterRow: { marginTop: SPACING.md },
  list: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.xl },
});
