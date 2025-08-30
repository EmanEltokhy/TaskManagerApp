import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import TaskItem from './TaskItem';
import { Task, ToggleTaskFunction, DeleteTaskFunction } from '../types';
import { Ionicons } from '@expo/vector-icons';

interface TaskListProps {
  tasks: Task[];
  toggleTask: ToggleTaskFunction;
  deleteTask: DeleteTaskFunction;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, toggleTask, deleteTask }) => {
  if (tasks.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="document-text-outline" size={64} color="#ddd" />
        <Text style={styles.emptyText}>No tasks yet!</Text>
        <Text style={styles.emptySubText}>Tap the + button to add your first task</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskItem 
          task={item} 
          toggleTask={toggleTask} 
          deleteTask={deleteTask} 
        />
      )}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
};


const styles = StyleSheet.create({
  listContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    padding: 20,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#888',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
  },
});

export default TaskList;