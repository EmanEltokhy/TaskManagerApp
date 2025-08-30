import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  StatusBar, 
  KeyboardAvoidingView, 
  Platform,
  SafeAreaView,
  Alert
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import { Task } from './types';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isAddTaskVisible, setIsAddTaskVisible] = useState(false);

  // Add a new task with title and description
  const addTask = (title: string, description: string) => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
      
    if (trimmedTitle.length < 3) {
      Alert.alert(
        "Invalid Title",
        "Task title must be at least 3 characters long.",
        [{ text: "OK" }]
      );
      return;
    }

    // Check for duplicate tasks by title
    const isDuplicate = tasks.some(task => 
      task.title.toLowerCase() === trimmedTitle.toLowerCase()
    );

    if (isDuplicate) {
      Alert.alert(
        "Duplicate Task",
        "A task with this title already exists.",
        [{ text: "OK" }]
      );
      return;
    }

    setTasks([...tasks, { 
      id: Date.now().toString(), 
      title: trimmedTitle,
      description: trimmedDescription,
      completed: false,
      createdAt: new Date()
    }]);
    
    setIsAddTaskVisible(false);
  };

  // Toggle task completion
  const toggleTask = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  // Delete a task
  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    <GestureHandlerRootView style={styles.gestureHandler}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor="teal" />
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerText}>Task Manager</Text>
            <Text style={styles.subtitle}>Manage your tasks with titles and descriptions</Text>
          </View>
          
          <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.keyboardAvoid}
          >
            <View style={styles.taskListContainer}>
              <TaskList 
                tasks={tasks} 
                toggleTask={toggleTask} 
                deleteTask={deleteTask} 
              />
            </View>
            
            {!isAddTaskVisible && (
              <View style={styles.addButtonContainer}>
                <TouchableOpacity 
                  style={styles.floatingAddButton}
                  onPress={() => setIsAddTaskVisible(true)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="add" size={30} color="white" />
                </TouchableOpacity>
              </View>
            )}
            
            {isAddTaskVisible && (
              <AddTask 
                addTask={addTask}
                onCancel={() => setIsAddTaskVisible(false)}
              />
            )}
          </KeyboardAvoidingView>
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}


const styles = StyleSheet.create({
  gestureHandler: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'teal',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'teal',
    paddingTop: Platform.OS === 'ios' ? 0 : 40,
    paddingBottom: 15,
    paddingHorizontal: 15,
  },
  headerText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  keyboardAvoid: {
    flex: 1,
  },
  taskListContainer: {
    flex: 1,
    padding: 20,
  },
  addButtonContainer: {
    padding: 20,
    alignItems: 'center',
  },
  floatingAddButton: {
    width: 60,
    height: 60,
    backgroundColor: 'teal',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
});