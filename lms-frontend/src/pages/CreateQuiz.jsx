import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  Form,
  Input,
  Button,
  Select,
  Alert,
  Row,
  Col,
  Typography,
  message,
} from "antd";
import { PlusOutlined, CheckCircleOutlined } from "@ant-design/icons";
import api from "../api/api";

const { Title, Text } = Typography;
const { TextArea } = Input;

export default function CreateQuiz() {
  const { lessonId } = useParams();

  const [quizId, setQuizId] = useState(null);
  const [quizTitle, setQuizTitle] = useState("");
  const [form] = Form.useForm();

  useEffect(() => {
    if (!lessonId) {
      message.error("Lesson ID missing");
    }
  }, [lessonId]);

  const createQuiz = async () => {
    if (!quizTitle.trim()) {
      return message.warning("Enter quiz title");
    }

    try {
      const res = await api.post("/quizzes", {
        title: quizTitle,
        totalMarks: 100,
        lesson: { id: lessonId },
      });

      setQuizId(res.data.id);
      message.success("Quiz created successfully");
    } catch {
      message.error("Failed to create quiz");
    }
  };

  const addQuestion = async (values) => {
    try {
      await api.post(`/quizzes/${quizId}/questions`, values);
      message.success("Question added");
      form.resetFields();
    } catch {
      message.error("Failed to add question");
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto" }}>
      <Card
        title={
          <Title level={4} style={{ margin: 0 }}>
            📝 Create Quiz
          </Title>
        }
      >
        {/* CREATE QUIZ */}
        {!quizId && (
          <>
            <Form layout="vertical">
              <Form.Item
                label="Quiz Title"
                required
              >
                <Input
                  placeholder="Enter quiz title"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                />
              </Form.Item>

              <Button
                type="primary"
                block
                icon={<PlusOutlined />}
                onClick={createQuiz}
              >
                Create Quiz
              </Button>
            </Form>
          </>
        )}

        {/* ADD QUESTIONS */}
        {quizId && (
          <>
            <Alert
              type="success"
              showIcon
              icon={<CheckCircleOutlined />}
              message="Quiz Created Successfully"
              description={
                <Text>
                  Quiz ID: <strong>{quizId}</strong>
                </Text>
              }
              style={{ marginBottom: 24 }}
            />

            <Form
              form={form}
              layout="vertical"
              onFinish={addQuestion}
            >
              <Form.Item
                name="question"
                label="Question"
                rules={[{ required: true, message: "Enter question" }]}
              >
                <TextArea rows={3} placeholder="Enter question" />
              </Form.Item>

              <Row gutter={16}>
                {["A", "B", "C", "D"].map((opt) => (
                  <Col md={12} key={opt}>
                    <Form.Item
                      name={`option${opt}`}
                      label={`Option ${opt}`}
                      rules={[{ required: true, message: `Enter option ${opt}` }]}
                    >
                      <Input placeholder={`Option ${opt}`} />
                    </Form.Item>
                  </Col>
                ))}
              </Row>

              <Form.Item
                name="correctOption"
                label="Correct Option"
                initialValue="A"
                rules={[{ required: true }]}
              >
                <Select>
                  <Select.Option value="A">Option A</Select.Option>
                  <Select.Option value="B">Option B</Select.Option>
                  <Select.Option value="C">Option C</Select.Option>
                  <Select.Option value="D">Option D</Select.Option>
                </Select>
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                block
                icon={<PlusOutlined />}
              >
                Add Question
              </Button>
            </Form>
          </>
        )}
      </Card>
    </div>
  );
}
