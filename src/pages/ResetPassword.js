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
    <Container className="d-flex justify-content-center align-items-center center-box">
      <Row>
        <Col>
          <Card className="p-4 card-custom" style={{ width: "400px" }}>
            <Card.Body>
              <h3 className="text-center mb-3">Reset Password</h3>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-2">
                  <Form.Label>New Password</Form.Label>
                  <Form.Control
                    type="password"
                    required
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Form.Group>

                <Form.Group>
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    required
                    onChange={(e) => setConfirm(e.target.value)}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 mt-3 btn-custom"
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