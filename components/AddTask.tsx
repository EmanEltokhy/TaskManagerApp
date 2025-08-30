import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Keyboard,
  Text,
  ScrollView
} from 'react-native';
import { AddTaskFunction } from '../types';

interface AddTaskProps {
  addTask: AddTaskFunction;
  onCancel: () => void;
}

const AddTask: React.FC<AddTaskProps> = ({ addTask, onCancel }) => {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [isTitleEmpty, setIsTitleEmpty] = useState<boolean>(true);

  const handleTitleChange = (text: string) => {
    setTitle(text);
    setIsTitleEmpty(text.trim().length === 0);
  };

  const handleAddTask = () => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    addTask(trimmedTitle, trimmedDescription);
    setTitle('');
    setDescription('');
    setIsTitleEmpty(true);
    Keyboard.dismiss();
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setIsTitleEmpty(true);
    onCancel();
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.headerText}>Add New Task</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Title *</Text>
          <TextInput
            style={[styles.input, styles.titleInput, isTitleEmpty && styles.inputError]}
            placeholder="Enter task title (required)"
            placeholderTextColor="#888"
            value={title}
            onChangeText={handleTitleChange}
            returnKeyType="next"
            maxLength={100}
            autoFocus={true}
          />
          {title.length > 0 && (
            <Text style={styles.charCounter}>
              {title.length}/100
            </Text>
          )}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.descriptionInput]}
            placeholder="Enter task description (optional)"
            placeholderTextColor="#888"
            value={description}
            onChangeText={setDescription}
            multiline={true}
            numberOfLines={4}
            maxLength={500}
            textAlignVertical="top"
          />
          {description.length > 0 && (
            <Text style={styles.charCounter}>
              {description.length}/500
            </Text>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.cancelButton]} 
            onPress={handleCancel}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.addButton, isTitleEmpty && styles.addButtonDisabled]} 
            onPress={handleAddTask}
            disabled={isTitleEmpty}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>Add Task</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    maxHeight: 500,
  },
  scrollView: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  inputGroup: {
    marginBottom: 20,
    position: 'relative',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  titleInput: {
    height: 50,
    paddingRight: 50,
  },
  descriptionInput: {
    minHeight: 120,
    paddingTop: 16,
    paddingBottom: 16,
    paddingRight: 50,
  },
  inputError: {
    borderColor: 'gold',
  },
  charCounter: {
    position: 'absolute',
    bottom: 12,
    right: 16,
    fontSize: 12,
    color: '#888',
    backgroundColor: 'rgba(248, 249, 250, 0.9)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
    marginTop: 10,
  },
  button: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#93999fff',
  },
  addButton: {
    backgroundColor: 'teal',
  },
  addButtonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddTask;