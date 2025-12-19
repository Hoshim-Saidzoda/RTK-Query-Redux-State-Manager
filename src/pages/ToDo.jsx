import React, { useState } from "react";
import {
  useGetTodosQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
  useDeleteImageMutation,
  useAddImageMutation,
  useCompletedMutation,
} from "../store/ToDos";
import {
  Button,
  Input,
  Modal,
  Card,
  Space,
  Typography,
  Checkbox,
  Upload,
} from "antd";
import { UploadOutlined, DeleteOutlined, EditOutlined } from "@ant-design/icons";

const { Text } = Typography;

const ToDo = () => {
  const { data, refetch } = useGetTodosQuery({});
  const todos = data?.data || [];

  const [addTodo] = useAddTodoMutation();
  const [editTodo] = useEditTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const [deleteImage] = useDeleteImageMutation();
  const [addImage] = useAddImageMutation();
  const [completed] = useCompletedMutation();

  const [modalopen, setModalopen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);

   const openModal = (todo = null) => {
    if (todo) {
      setEditId(todo.id);
      setName(todo.name);
      setDescription(todo.description);
    } else {
      setEditId(null);
      setName("");
      setDescription("");
      setImages([]);
    }
    setModalopen(true);
  };

   const submitHandler = async () => {
    if (editId) {
      await editTodo({ id: editId, name, description });
      setEditId(null);
    } else {
      await addTodo({ name, description, images });
    }
    setName("");
    setDescription("");
    setImages([]);
    setModalopen(false);
    refetch();
  };

  return (
    <div style={{ padding: 20 }}>
      <Button type="primary" onClick={() => openModal()} style={{ marginBottom: 20 }}>
        Add Todo
      </Button>

      {todos.map((todo) => (
        <Card
          key={todo.id}
          style={{ marginBottom: 15 }}
          title={
            <Space>
              <Text strong>{todo.name}</Text>
              <Checkbox
                checked={todo.iscompleted}
                onChange={() => completed(todo.id)}
              >
                {todo.iscompleted ? "active" : "inactive"}
              </Checkbox>
            </Space>
          }
          extra={
            <Space>
              <Button icon={<EditOutlined />} onClick={() => openModal(todo)} />
              <Button icon={<DeleteOutlined />} danger onClick={() => deleteTodo(todo.id)} />
            </Space>
          }
        >
          <p>{todo.description}</p>

          <Space wrap>
            {todo.images?.map((img) => (
              <div key={img.id} style={{ position: "relative", width: 120 }}>
                <img
                  src={`http://37.27.29.18:8001/images/${img.imageName}`}
                  style={{ width: "100%" }}
                />
                <Button
                  size="small"
                  danger
                  style={{ position: "absolute", top: 5, right: 5 }}
                  onClick={() => deleteImage(img.id)}
                >
                  X
                </Button>
              </div>
            ))}
          </Space>

          <Upload
            beforeUpload={(file) => {
              addImage({ id: todo.id, image: file });
              return false;
            }}
            showUploadList={false}
          >
            <Button icon={<UploadOutlined />}>Add Image</Button>
          </Upload>
        </Card>
      ))}

      <Modal
        title={editId ? "Edit Todo" : "Add Todo"}
        open={modalopen}
        onOk={submitHandler}
        onCancel={() => setModalopen(false)}
        okText={editId ? "Save" : "Add"}
      >
        <Space direction="vertical" style={{ width: "100%" }}>
          <Input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Upload
            multiple
            beforeUpload={(file) => {
              setImages((prev) => [...prev, file]);
              return false;
            }}
            fileList={images}
            onRemove={(file) =>
              setImages(images.filter((img) => img.uid !== file.uid))
            }
          >
            <Button icon={<UploadOutlined />}>Select Images</Button>
          </Upload>
        </Space>
      </Modal>
    </div>
  );
};

export default ToDo;
