import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useInfoByIdQuery } from "../store/categories";
import { Button, Card, Typography, Spin, Alert } from "antd";

const { Text } = Typography;

const InfoPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, error } = useInfoByIdQuery(id);

  if (isLoading) return <Spin tip="Loading..." style={{ marginTop: 50 }} />;
  if (error) return <Alert type="error" message="Error loading todo" />;
  if (!data) return <Alert type="warning" message="Todo not found" />;

  return (
    <Card
      title="Todo Info"
      style={{ maxWidth: 600, margin: "50px auto", padding: 20 }}
      extra={
        <Button onClick={() => navigate(-1)} type="primary">
          Back
        </Button>
      }
    >
      <p>
        <Text strong>Name:</Text> {data.name}
      </p>
      <p>
        <Text strong>Description:</Text> {data.description || "No description"}
      </p>
    </Card>
  );
};

export default InfoPage;
