import React, { useState } from "react";
import { TextInput } from "react-native";
import { Modal, Button, Portal } from "react-native-paper";

interface AddTodoModalProps {
  visible: boolean;
  onDismiss: () => void;
  onAdd: (title: string, notes?: string) => void;
}

export const AddTodoModal: React.FC<AddTodoModalProps> = ({
  visible,
  onDismiss,
  onAdd,
}) => {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");

  const handleAdd = () => {
    if (!title) return;
    onAdd(title, notes);
    setTitle("");
    setNotes("");
    onDismiss();
  };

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
        <TextInput
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
          style={{ borderBottomWidth: 1, marginBottom: 10 }}
        />
        <TextInput
          placeholder="Notes"
          value={notes}
          onChangeText={setNotes}
          style={{ borderBottomWidth: 1, marginBottom: 10 }}
        />
        <Button mode="contained" onPress={handleAdd}>
          Add Todo
        </Button>
      </Modal>
    </Portal>
  );
};
