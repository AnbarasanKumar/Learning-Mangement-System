import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  Badge,
  Button,
  Spin,
  Typography,
  Space,
  Tag,
  Row,
  Col,
  message,
} from "antd";
import {
  PlayCircleOutlined,
  CheckCircleOutlined,
  LockOutlined,
  BarChartOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import api from "../api/api";

const { Title, Text } = Typography;

export default function LessonList() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [lessons, setLessons] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [courseId]);

  const loadData = async () => {
    try {
      const lessonRes = await api.get(`/lessons/course/${courseId}`);
      const progressRes = await api.get(`/lessons/progress/${courseId}`);

      setLessons(lessonRes.data || []);
      setProgress(progressRes.data || []);
    } catch (err) {
      message.error("Unable to load lessons");
    } finally {
      setLoading(false);
    }
  };

  /* ================= SAFE HELPERS ================= */

  const getProgress = (lessonId) =>
    progress.find(
      (p) =>
        p.lesson?.id === lessonId ||
        p.lessonId === lessonId ||
        p.lesson === lessonId
    );

  const isCompleted = (lessonId) => {
    const p = getProgress(lessonId);
    return p?.completed === true;
  };

  // ✅ FIXED: detects quiz attempt safely
  const hasQuizAttempt = (lessonId) => {
    const p = getProgress(lessonId);
    return p?.score !== null && p?.score !== undefined;
  };

  const getScore = (lessonId) => {
    const p = getProgress(lessonId);
    return p?.score ?? 0;
  };

  /* ================= UI ================= */

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: 60 }}>
        <Spin size="large" />
        <p style={{ marginTop: 16 }}>Loading lessons...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: "0 auto" }}>
      {/* HEADER */}
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>
          <FileTextOutlined style={{ color: "#1677ff" }} /> Course Lessons
        </Title>

        <Badge count={lessons.length} showZero>
          <Tag color="blue">Lessons</Tag>
        </Badge>
      </Row>

      {lessons.length === 0 ? (
        <Card>
          <Text type="secondary">No lessons available for this course.</Text>
        </Card>
      ) : (
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          {lessons.map((l, index) => {
            const completed = isCompleted(l.id);
            const attempted = hasQuizAttempt(l.id);
            const score = getScore(l.id);

            return (
              <Card key={l.id} bordered={false} hoverable>
                <Row gutter={[16, 16]} align="middle">
                  {/* LEFT INFO */}
                  <Col xs={24} md={16}>
                    <Space direction="vertical" size={4}>
                      <Space>
                        <Tag>Lesson {index + 1}</Tag>

                        {completed ? (
                          <Tag color="green" icon={<CheckCircleOutlined />}>
                            Video Completed
                          </Tag>
                        ) : (
                          <Tag color="orange" icon={<LockOutlined />}>
                            Watch video to unlock quiz
                          </Tag>
                        )}
                      </Space>

                      <Title level={5} style={{ margin: 0 }}>
                        {l.title}
                      </Title>

                      {attempted && (
                        <Text type="secondary">
                          Quiz Score: <strong>{score}%</strong>
                        </Text>
                      )}
                    </Space>
                  </Col>

                  {/* RIGHT ACTIONS */}
                  <Col xs={24} md={8}>
                    <Space wrap>
                      <Button
                        icon={<PlayCircleOutlined />}
                        onClick={() => navigate(`/lessons/${l.id}`)}
                      >
                        Watch
                      </Button>

                      {completed ? (
                        <Button
                          type="primary"
                          icon={<CheckCircleOutlined />}
                          onClick={() =>
                            navigate(`/student/lessons/${l.id}/quiz`)
                          }
                        >
                          Take Quiz
                        </Button>
                      ) : (
                        <Button icon={<LockOutlined />} disabled>
                          Quiz Locked
                        </Button>
                      )}

                      {/* VIEW SCORE BUTTON FIXED */}
                      {attempted && (
                        <Button
                          type="dashed"
                          icon={<BarChartOutlined />}
                          onClick={() =>
                            navigate(`/student/lessons/${l.id}/score`)
                          }
                        >
                          View Score
                        </Button>
                      )}
                    </Space>
                  </Col>
                </Row>
              </Card>
            );
          })}
        </Space>
      )}
    </div>
  );
}
