import React, { useState } from "react";
import {
  useGetTodosQuery,
  useAddTodoMutation,
  useDeleteTodoMutation,
  useEditCategoryMutation,
} from "../store/categories";
import { useNavigate } from "react-router-dom";
import { Button, Input, Modal, Form, Space, Card, Typography } from "antd";

const { Text } = Typography;

export default function Categories() {
  const { data: todos, isLoading, error } = useGetTodosQuery();
  const [addTodo] = useAddTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const [editCategory] = useEditCategoryMutation();
  const navigate = useNavigate();

   const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [currentTodo, setCurrentTodo] = useState(null);

   const [addForm] = Form.useForm();
  const [editForm] = Form.useForm();

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error</h2>;

   const handleAdd = (values) => {
    addTodo({ name: values.name, completed: false });
    setIsAddModalVisible(false);
    addForm.resetFields();
  };

   const handleEdit = (values) => {
    editCategory({ id: currentTodo.id, name: values.name });
    setIsEditModalVisible(false);
    editForm.resetFields();
    setCurrentTodo(null);
  };

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <Button type="primary" onClick={() => setIsAddModalVisible(true)}>
        Add Todo
      </Button>

       <div style={{ marginTop: 20 }}>
        {todos?.data?.map((t) => (
          <Card key={t.id} style={{ marginBottom: 10 }}>
            <Space style={{ justifyContent: "space-between", width: "100%" }}>
              <Text>{t.name}</Text>
              <Space>
                <Button
                  type="primary"
                  onClick={() => {
                    setCurrentTodo(t);
                    editForm.setFieldsValue({ name: t.name });
                    setIsEditModalVisible(true);
                  }}
                >
                  Edit
                </Button>
                <Button danger onClick={() => deleteTodo(t.id)}>
                  Delete
                </Button>
                <Button onClick={() => navigate(`/info/${t.id}`)}>Info</Button>
              </Space>
            </Space>
          </Card>
        ))}
      </div>

       <Modal
        title="Add Todo"
        open={isAddModalVisible}
        onCancel={() => setIsAddModalVisible(false)}
        footer={null}
      >
        <Form form={addForm} layout="vertical" onFinish={handleAdd}>
          <Form.Item
            name="name"
            label="Todo Name"
            rules={[{ required: true, message: "Please input todo name!" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Add
            </Button>
          </Form.Item>
        </Form>
      </Modal>

       <Modal
        title="Edit Todo"
        open={isEditModalVisible}
        onCancel={() => setIsEditModalVisible(false)}
        footer={null}
      >
        <Form form={editForm} layout="vertical" onFinish={handleEdit}>
          <Form.Item
            name="name"
            label="Todo Name"
            rules={[{ required: true, message: "Please input todo name!" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Save
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
