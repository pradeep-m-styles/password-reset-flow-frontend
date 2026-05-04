import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import "../App.css";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirm) {
      return toast.warning("Passwords do not match ⚠️");
    }

    if (password.length < 6) {
      return toast.warning("Password must be at least 6 characters ⚠️");
    }

    setLoading(true);
    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/reset/${token}`,
        { password }
      );

      toast.success("Password updated successfully 🔐");

      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      toast.error("Invalid or expired link ❌");
    }
    setLoading(false);
  };

  return (
    <Container fluid className="reset-container">
      <Row className="justify-content-center align-items-center vh-100">
        <Col md={5} lg={4}>
          <Card className="reset-card shadow-lg border-0">
            <Card.Body className="p-4">

              <h3 className="text-center mb-4 fw-bold">
                🔐 Reset Password
              </h3>

              <Form onSubmit={handleSubmit}>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">
                    New Password
                  </Form.Label>

                  <Form.Control
                    type="password"
                    required
                    placeholder="Enter new password"
                    className="input-style"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Form.Group>

                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Confirm Password
                  </Form.Label>

                  <Form.Control
                    type="password"
                    required
                    placeholder="Confirm password"
                    className="input-style"
                    onChange={(e) => setConfirm(e.target.value)}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 mt-4 btn-gradient"
                  disabled={loading}
                >
                  {loading ? "Updating..." : "Reset Password"}
                </Button>

              </Form>

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}