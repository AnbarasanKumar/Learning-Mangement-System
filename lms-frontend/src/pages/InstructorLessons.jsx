import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  Row,
  Col,
  Form,
  Input,
  Button,
  Typography,
  Spin,
  Empty,
  Space,
  message,
  Tag,
} from "antd";
import {
  SaveOutlined,
  EditOutlined,
  DeleteOutlined,
  PlayCircleOutlined,
  PlusOutlined,
  FormOutlined,
  CheckSquareOutlined,
} from "@ant-design/icons";
import api from "../api/api";

const { Title, Text } = Typography;
const { TextArea } = Input;

export default function InstructorLessons() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadLessons();
  }, [courseId]);

  const loadLessons = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/lessons/course/${courseId}`);
      setLessons(res.data || []);
    } catch {
      message.error("Failed to load lessons");
    } finally {
      setLoading(false);
    }
  };

  const saveLesson = async (values) => {
    const payload = {
      ...values,
      course: { id: courseId },
    };

    try {
      editingId
        ? await api.put(`/lessons/${editingId}`, payload)
        : await api.post("/lessons", payload);

      message.success(
        editingId ? "Lesson updated successfully" : "Lesson created successfully"
      );

      form.resetFields();
      setEditingId(null);
      loadLessons();
    } catch {
      message.error("Failed to save lesson");
    }
  };

  const editLesson = (lesson) => {
    setEditingId(lesson.id);
    form.setFieldsValue({
      title: lesson.title,
      content: lesson.content,
      videoUrl: lesson.videoUrl,
    });
  };

  const deleteLesson = async (id) => {
    try {
      await api.delete(`/lessons/${id}`);
      message.success("Lesson deleted");
      loadLessons();
    } catch {
      message.error("Failed to delete lesson");
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: 80 }}>
        <Spin size="large" />
        <p style={{ marginTop: 12 }}>Loading lessons...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      {/* HEADER */}
      <Title level={3}>
        <FormOutlined style={{ color: "#1677ff", marginRight: 8 }} />
        Course Lesson Management
      </Title>
      <Text type="secondary">
        Create, edit and manage lessons for your course
      </Text>

      <Row gutter={24} style={{ marginTop: 24 }}>
        {/* FORM */}
        <Col lg={8}>
          <Card
            title={editingId ? "Edit Lesson" : "Add New Lesson"}
            extra={
              editingId && (
                <Button
                  type="link"
                  onClick={() => {
                    form.resetFields();
                    setEditingId(null);
                  }}
                >
                  Cancel
                </Button>
              )
            }
          >
            <Form form={form} layout="vertical" onFinish={saveLesson}>
              <Form.Item
                name="title"
                label="Lesson Title"
                rules={[{ required: true, message: "Enter lesson title" }]}
              >
                <Input placeholder="Lesson Title" />
              </Form.Item>

              <Form.Item
                name="content"
                label="Lesson Content"
                rules={[{ required: true, message: "Enter lesson content" }]}
              >
                <TextArea rows={4} placeholder="Lesson Content" />
              </Form.Item>

              <Form.Item
                name="videoUrl"
                label="Video URL"
                rules={[{ required: true, message: "Enter video URL" }]}
              >
                <Input placeholder="Video URL" />
              </Form.Item>

              <Button
                type={editingId ? "default" : "primary"}
                htmlType="submit"
                block
                icon={<SaveOutlined />}
              >
                {editingId ? "Update Lesson" : "Create Lesson"}
              </Button>
            </Form>
          </Card>
        </Col>

        {/* LESSON LIST */}
        <Col lg={16}>
          {lessons.length === 0 ? (
            <Empty description="No lessons added yet" />
          ) : (
            lessons.map((lesson, index) => (
              <Card
                key={lesson.id}
                style={{ marginBottom: 16 }}
                title={
                  <>
                    <Tag color="blue">Lesson {index + 1}</Tag>
                    {lesson.title}
                  </>
                }
                extra={
                  <Space>
                    <Button
                      icon={<EditOutlined />}
                      onClick={() => editLesson(lesson)}
                    />
                    <Button
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => deleteLesson(lesson.id)}
                    />
                    <Button
                      type="primary"
                      icon={<CheckSquareOutlined />}
                      onClick={() =>
                        navigate(`/instructor/lessons/${lesson.id}/quiz`)
                      }
                    />
                  </Space>
                }
              >
                <Text type="secondary">{lesson.content}</Text>

                <div style={{ marginTop: 12 }}>
                  <PlayCircleOutlined />{" "}
                  <Text type="secondary">{lesson.videoUrl}</Text>
                </div>
              </Card>
            ))
          )}
        </Col>
      </Row>
    </div>
  );
}
