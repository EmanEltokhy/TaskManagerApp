import React, { useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Animated 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Swipeable, RectButton } from 'react-native-gesture-handler';
import { Task, ToggleTaskFunction, DeleteTaskFunction } from '../types';

interface TaskItemProps {
  task: Task;
  toggleTask: ToggleTaskFunction;
  deleteTask: DeleteTaskFunction;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, toggleTask, deleteTask }) => {
  const swipeableRef = useRef<Swipeable>(null);

  const rightSwipe = (progress: Animated.AnimatedInterpolation<number>, dragX: Animated.AnimatedInterpolation<number>) => {
    const scale = dragX.interpolate({
      inputRange: [-100, 0],
      outputRange: [1, 0],
      extrapolate: 'clamp',
    });

    const handleDelete = () => {
      swipeableRef.current?.close();
      deleteTask(task.id);
    };

    return (
      <RectButton style={styles.deleteButton} onPress={handleDelete}>
        <Animated.View style={[styles.deleteBox, { transform: [{ scale }] }]}>
          <Ionicons name="trash" size={24} color="white" />
        </Animated.View>
      </RectButton>
    );
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <Swipeable
      ref={swipeableRef}
      renderRightActions={rightSwipe}
      friction={2}
      rightThreshold={40}
      containerStyle={styles.swipeableContainer}
    >
      <View style={styles.container}>
        <TouchableOpacity 
          style={styles.taskCheck} 
          onPress={() => toggleTask(task.id)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, task.completed && styles.checkboxCompleted]}>
            {task.completed && <Ionicons name="checkmark" size={18} color="white" />}
          </View>
        </TouchableOpacity>
        
        <View style={styles.taskContent}>
          <Text 
            style={[
              styles.taskTitle, 
              task.completed && styles.taskTextCompleted
            ]}
            numberOfLines={1}
          >
            {task.title}
          </Text>
          
          {task.description ? (
            <Text 
              style={[
                styles.taskDescription,
                task.completed && styles.taskTextCompleted
              ]}
              numberOfLines={2}
            >
              {task.description}
            </Text>
          ) : (
            <Text style={styles.noDescription}>No description</Text>
          )}
          
          <Text style={styles.taskDate}>
            {formatDate(task.createdAt)}
          </Text>
        </View>
      </View>
    </Swipeable>
  );
};

const styles = StyleSheet.create({
  swipeableContainer: {
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
  },
  taskCheck: {
    marginRight: 16,
    marginTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'teal',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: 'teal',
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  taskDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
    lineHeight: 20,
  },
  noDescription: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
    marginBottom: 6,
  },
  taskDate: {
    fontSize: 12,
    color: '#888',
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  deleteButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '100%',
  },
  deleteBox: {
    backgroundColor: '#ff3b30',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '100%',
    borderRadius: 12,
  },
});

export default TaskItem;