import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  Radio,
  Button,
  Typography,
  Spin,
  Space,
  message,
  Modal,
  Progress,
} from "antd";
import {
  CheckCircleOutlined,
  LoadingOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import api from "../api/api";

const { Title, Text } = Typography;

const QUESTION_TIME = 10;

export default function QuizPage() {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  /* ================= LOAD QUIZ ================= */

  useEffect(() => {
    loadQuiz();
  }, []);

  const loadQuiz = async () => {
    try {
      const quizRes = await api.get(`/quizzes/lesson/${lessonId}`);
      setQuiz(quizRes.data);

      const quesRes = await api.get(
        `/quizzes/${quizRes.data.id}/questions`
      );
      setQuestions(quesRes.data);
    } catch {
      message.error("Quiz not available for this lesson");
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  /* ================= TIMER ================= */

  useEffect(() => {
    if (loading) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, loading]);

  const resetTimer = () => setTimeLeft(QUESTION_TIME);

  /* ================= HANDLERS ================= */

  const handleAnswer = (value) => {
    setAnswers({ ...answers, [questions[current].id]: value });
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      resetTimer();
    } else {
      submitQuiz();
    }
  };

  /* ================= SUBMIT ================= */

  const submitQuiz = async () => {
    let score = 0;

    questions.forEach((q) => {
      if (answers[q.id] === q.correctOption) score += 10;
    });

    try {
      setSubmitting(true);
      await api.post(`/quizzes/${quiz.id}/submit?score=${score}`);

      Modal.success({
        title: "Quiz Submitted Successfully 🎉",
        icon: <CheckCircleOutlined />,
        content: (
          <Text>
            Your Score: <strong>{score}</strong>
          </Text>
        ),
        onOk: () => navigate(-1),
      });
    } catch {
      message.error("Quiz submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  /* ================= UI ================= */

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: 100 }}>
        <Spin indicator={<LoadingOutlined style={{ fontSize: 32 }} spin />} />
        <p style={{ marginTop: 12 }}>Loading quiz...</p>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div style={{ maxWidth: 900, margin: "40px auto" }}>
      {/* HEADER */}
      <Card style={{ marginBottom: 24 }}>
        <Title level={3}>📝 {quiz.title}</Title>
        <Text type="secondary">
          Question {current + 1} of {questions.length}
        </Text>

        {/* TIMER */}
        <div style={{ marginTop: 16 }}>
          <Space>
            <ClockCircleOutlined />
            <Text strong>{timeLeft}s remaining</Text>
          </Space>
          <Progress
            percent={(timeLeft / QUESTION_TIME) * 100}
            showInfo={false}
            status={timeLeft <= 3 ? "exception" : "active"}
          />
        </div>
      </Card>

      {/* QUESTION */}
      <Card>
        <Title level={5}>
          {current + 1}. {q.question}
        </Title>

        <Radio.Group
          value={answers[q.id]}
          onChange={(e) => handleAnswer(e.target.value)}
        >
          <Space direction="vertical">
            {["A", "B", "C", "D"].map((opt) => (
              <Radio key={opt} value={opt}>
                <strong>{opt}.</strong> {q[`option${opt}`]}
              </Radio>
            ))}
          </Space>
        </Radio.Group>
      </Card>

      {/* NEXT / SUBMIT */}
      <div style={{ textAlign: "center", marginTop: 32 }}>
        <Button
          type="primary"
          size="large"
          loading={submitting}
          onClick={handleNext}
        >
          {current === questions.length - 1
            ? "Submit Quiz"
            : "Next Question"}
        </Button>
      </div>
    </div>
  );
}
