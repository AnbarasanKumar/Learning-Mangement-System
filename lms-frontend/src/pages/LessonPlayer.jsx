import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  Typography,
  Button,
  Spin,
  Space,
  Radio,
  Alert,
  Divider,
  message,
} from "antd";
import {
  PlayCircleOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import api from "../api/api";

const { Title, Text, Paragraph } = Typography;

export default function LessonPlayer() {
  const { lessonId } = useParams();

  const [lesson, setLesson] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    loadLesson();
  }, [lessonId]);

  const loadLesson = async () => {
    try {
      const res = await api.get(`/lessons/${lessonId}`);
      setLesson(res.data);
    } catch {
      message.error("Unable to load lesson");
    } finally {
      setLoading(false);
    }
  };

  const markComplete = async () => {
    try {
      await api.post(`/lessons/${lessonId}/complete`);
      setCompleted(true);
      loadQuiz();
      message.success("Lesson marked as completed");
    } catch {
      message.error("Failed to mark completion");
    }
  };

  const loadQuiz = async () => {
    try {
      const res = await api.get(`/quizzes/lesson/${lessonId}`);
      setQuiz(res.data);
    } catch {
      // quiz optional
    }
  };

  const handleChange = (qId, option) => {
    setAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const submitQuiz = async () => {
    try {
      const res = await api.post(`/quizzes/${quiz.id}/submit`, { answers });
      setScore(res.data.score);
      message.success("Quiz submitted successfully");
    } catch {
      message.error("Quiz submission failed");
    }
  };

  const getEmbedUrl = (url) => {
    if (!url) return null;
    if (url.includes("youtube.com/watch"))
      return `https://www.youtube.com/embed/${url.split("v=")[1]}`;
    if (url.includes("youtu.be"))
      return `https://www.youtube.com/embed/${url.split("youtu.be/")[1]}`;
    return url;
  };

  /* ================= UI ================= */

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: 80 }}>
        <Spin size="large" />
        <p style={{ marginTop: 16 }}>Loading lesson...</p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <Alert
        type="error"
        message="Lesson not found"
        style={{ maxWidth: 600, margin: "40px auto" }}
      />
    );
  }

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 24 }}>
      {/* LESSON HEADER */}
      <Card bordered={false} style={{ marginBottom: 24 }}>
        <Space direction="vertical" size={4}>
          <Title level={3} style={{ margin: 0 }}>
            <FileTextOutlined /> {lesson.title}
          </Title>
          <Paragraph type="secondary">{lesson.content}</Paragraph>
        </Space>
      </Card>

      {/* VIDEO */}
      {lesson.videoUrl && (
        <Card bordered={false} style={{ marginBottom: 24 }}>
          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
            }}
          >
            <iframe
              src={getEmbedUrl(lesson.videoUrl)}
              title="Lesson Video"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                borderRadius: 8,
              }}
            />
          </div>
        </Card>
      )}

      {/* COMPLETE BUTTON */}
      {!completed && (
        <Button
          type="primary"
          size="large"
          icon={<CheckCircleOutlined />}
          block
          onClick={markComplete}
          style={{ marginBottom: 32 }}
        >
          Mark Lesson as Completed
        </Button>
      )}

      {/* QUIZ */}
      {completed && quiz && (
        <Card bordered={false}>
          <Title level={4}>📝 Lesson Quiz</Title>
          <Divider />

          {quiz.questions.map((q, index) => (
            <div key={q.id} style={{ marginBottom: 24 }}>
              <Text strong>
                {index + 1}. {q.question}
              </Text>

              <Radio.Group
                style={{ display: "block", marginTop: 12 }}
                value={answers[q.id]}
                onChange={(e) =>
                  handleChange(q.id, e.target.value)
                }
              >
                <Space direction="vertical">
                  {q.options.map((opt) => (
                    <Radio key={opt} value={opt}>
                      {opt}
                    </Radio>
                  ))}
                </Space>
              </Radio.Group>
            </div>
          ))}

          {score === null ? (
            <Button
              type="primary"
              size="large"
              block
              icon={<PlayCircleOutlined />}
              onClick={submitQuiz}
            >
              Submit Quiz
            </Button>
          ) : (
            <Alert
              type="success"
              showIcon
              message={`Your Score: ${score}`}
              style={{ marginTop: 24, textAlign: "center" }}
            />
          )}
        </Card>
      )}
    </div>
  );
}
