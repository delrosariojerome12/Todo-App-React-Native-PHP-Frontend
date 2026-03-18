import React, { useState } from "react";
import { View, FlatList, Text, TouchableOpacity } from "react-native";
import { ActivityIndicator, Button, Provider } from "react-native-paper";
import { useAppHooks } from "../../hooks/appHooks";
import { AddTodoModal } from "../Modals/AddModal";
import { SelectTodoModal } from "../Modals/SelectTodoModal";

export const TodoScreen = () => {
  const { todos, addTodo, toggleTodo, deleteTodo, loading } = useAppHooks();

  const [addVisible, setAddVisible] = useState(false);
  const [selectVisible, setSelectVisible] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<any>(null);

  return (
    <Provider>
      <View style={{ flex: 1, padding: 20 }}>
        <Button onPress={() => setAddVisible(true)}>Add Todo</Button>

        {/* Loading Indicator */}
        {loading && (
          <View style={{ marginVertical: 20, alignItems: "center" }}>
            <ActivityIndicator size="large" />
            <Text style={{ marginTop: 10 }}>Loading Todos...</Text>
          </View>
        )}

        {!loading && todos.length === 0 && (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            No todos yet.
          </Text>
        )}

        <FlatList
          data={todos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                setSelectedTodo(item);
                setSelectVisible(true);
              }}
              style={{
                padding: 15,
                marginVertical: 5,
                backgroundColor: "#eee",
                borderRadius: 8,
              }}
            >
              <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
              {item.notes ? <Text>{item.notes}</Text> : null}
              <Text>{item.completed == 1 ? "✅ Completed" : "❌ Pending"}</Text>
            </TouchableOpacity>
          )}
        />

        <AddTodoModal
          visible={addVisible}
          onDismiss={() => setAddVisible(false)}
          onAdd={addTodo}
        />

        <SelectTodoModal
          visible={selectVisible}
          onDismiss={() => setSelectVisible(false)}
          todo={selectedTodo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </View>
    </Provider>
  );
};
