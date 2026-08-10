import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const CATEGORIES = [
  { id: '1', name: 'Exercise', taskCount: 4, icon: 'walk-outline', color: '#FDEDEC', iconColor: '#E74C3C' },
  { id: '2', name: 'Study', taskCount: 6, icon: 'book-outline', color: '#EAF2FF', iconColor: '#3B82F6' },
  { id: '3', name: 'Reading', taskCount: 3, icon: 'reader-outline', color: '#FFF7E6', iconColor: '#E8A33D' },
  { id: '4', name: 'Coding', taskCount: 5, icon: 'code-slash-outline', color: '#EEFBF3', iconColor: '#27AE60' },
  { id: '5', name: 'Music', taskCount: 2, icon: 'musical-notes-outline', color: '#F5EEFF', iconColor: '#8E44AD' },
  { id: '6', name: 'Cooking', taskCount: 3, icon: 'restaurant-outline', color: '#FFEFEF', iconColor: '#E15C5C' },
  { id: '7', name: 'Meditation', taskCount: 2, icon: 'leaf-outline', color: '#E9FBF6', iconColor: '#16A085' },
];

const TASKS = [
  {
    id: '1',
    title: 'Mobile App Development',
    subtitle: 'UI design for onboarding flow',
    progress: 0.6,
    color: '#5B67F1',
    icon: 'phone-portrait-outline',
  },
  {
    id: '2',
    title: 'Web Development',
    subtitle: 'Build landing page components',
    progress: 0.4,
    color: '#3EC6E0',
    icon: 'laptop-outline',
  },
  {
    id: '3',
    title: 'Push Ups',
    subtitle: '3 sets of 20 reps',
    progress: 0.8,
    color: '#F4A259',
    icon: 'barbell-outline',
  },
  {
    id: '4',
    title: 'UI/UX Design',
    subtitle: 'Wireframe the settings screen',
    progress: 0.3,
    color: '#9B6BF2',
    icon: 'color-palette-outline',
  },
  {
    id: '5',
    title: 'Data Structures',
    subtitle: 'Practice linked list problems',
    progress: 0.5,
    color: '#E76F9C',
    icon: 'git-network-outline',
  },
  {
    id: '6',
    title: 'Yoga',
    subtitle: 'Morning stretch routine',
    progress: 0.7,
    color: '#4CB58C',
    icon: 'body-outline',
  },
  {
    id: '7',
    title: 'Guitar Practice',
    subtitle: 'Chord transitions, 30 minutes',
    progress: 0.2,
    color: '#E0A93E',
    icon: 'musical-note-outline',
  },
  {
    id: '8',
    title: 'Journal Writing',
    subtitle: 'Reflect on today\u2019s goals',
    progress: 0.9,
    color: '#5FA8D3',
    icon: 'create-outline',
  },
];

// ---------------------------------------------------------------------------
// Components
// ---------------------------------------------------------------------------

function CategoryCard({ item }) {
  return (
    <TouchableOpacity style={styles.categoryCard} activeOpacity={0.75}>
      <View style={[styles.categoryIconWrap, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={22} color={item.iconColor} />
      </View>
      <Text style={styles.categoryName}>{item.name}</Text>
      <Text style={styles.categoryCount}>{item.taskCount} tasks</Text>
    </TouchableOpacity>
  );
}

function TaskCard({ item }) {
  return (
    <TouchableOpacity style={styles.taskCard} activeOpacity={0.8}>
      <View style={[styles.taskIconWrap, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={20} color="#fff" />
      </View>
      <View style={styles.taskTextWrap}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.taskSubtitle}>{item.subtitle}</Text>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${item.progress * 100}%`, backgroundColor: item.color },
            ]}
          />
        </View>
      </View>
      <Text style={styles.taskPercent}>{Math.round(item.progress * 100)}%</Text>
    </TouchableOpacity>
  );
}

// ---------------------------------------------------------------------------
// Main screen
// ---------------------------------------------------------------------------

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning \u2600\ufe0f</Text>
            <Text style={styles.userName}>Kwame Mensah</Text>
          </View>
          <TouchableOpacity>
            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=12' }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Feather name="search" size={18} color="#9AA0A6" />
            <TextInput
              placeholder="Search your tasks"
              placeholderTextColor="#9AA0A6"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Feather name="sliders" size={18} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          {CATEGORIES.map((item) => (
            <CategoryCard key={item.id} item={item} />
          ))}
        </ScrollView>

        {/* Ongoing tasks */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Ongoing Task</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.taskList}>
          {TASKS.map((item) => (
            <TaskCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    color: '#8A8FA3',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1D1E2C',
    marginTop: 2,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 50,
    marginRight: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 14,
    color: '#1D1E2C',
  },
  filterButton: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#5B67F1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1D1E2C',
  },
  seeAll: {
    fontSize: 13,
    color: '#5B67F1',
    fontWeight: '600',
  },
  categoryRow: {
    paddingRight: 8,
    marginBottom: 28,
  },
  categoryCard: {
    width: 96,
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'flex-start',
    marginRight: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  categoryIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1D1E2C',
  },
  categoryCount: {
    fontSize: 11,
    color: '#9AA0A6',
    marginTop: 2,
  },
  taskList: {
    marginBottom: 8,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  taskIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  taskTextWrap: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D1E2C',
  },
  taskSubtitle: {
    fontSize: 12,
    color: '#9AA0A6',
    marginTop: 2,
    marginBottom: 8,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EEF0F6',
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
  taskPercent: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D1E2C',
    marginLeft: 10,
  },
});
