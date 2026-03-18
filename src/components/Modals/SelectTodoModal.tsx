import React from "react";
import { Text } from "react-native";
import { Modal, Button, Portal } from "react-native-paper";

interface Todo {
  id: number;
  title: string;
  notes?: string;
  completed: number;
}

interface SelectTodoModalProps {
  visible: boolean;
  onDismiss: () => void;
  todo: Todo | null;
  onToggle: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

export const SelectTodoModal: React.FC<SelectTodoModalProps> = ({
  visible,
  onDismiss,
  todo,
  onToggle,
  onDelete,
}) => {
  if (!todo) return null;

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={{
          backgroundColor: "white",
          padding: 20,
          margin: 20,
          borderRadius: 10,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
          {todo.title}
        </Text>
        {todo.notes ? (
          <Text style={{ marginBottom: 10 }}>{todo.notes}</Text>
        ) : null}
        <Button
          onPress={() => {
            onToggle(todo);
            onDismiss();
          }}
          style={{ marginBottom: 5 }}
        >
          {todo.completed == 1 ? "Mark as Pending" : "Mark as Completed"}
        </Button>
        <Button
          onPress={() => {
            onDelete(todo.id);
            onDismiss();
          }}
          color="red"
        >
          Delete
        </Button>
      </Modal>
    </Portal>
  );
};
