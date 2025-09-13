import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo, updateTodo } from './todoSlice';
import { Container, Row, Col, Form, Button, ListGroup, InputGroup, Card } from 'react-bootstrap';

export function TodoApp() {
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() === '') return;
    dispatch(addTodo(text));
    setText('');
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Row className="justify-content-center w-100">
        <Col md={12} lg={12}>
          <Card className="shadow rounded-4 p-5">
            <Card.Body>
              <h2 className="text-center fw-bold mb-4">📝 Krutang Todo List</h2>

              {/* Input Section */}
              <InputGroup className="mb-4">
                <Form.Control
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Add"
                  style={{ fontSize: '1.5rem', height: '3.5rem' }}
                  className="rounded-start-pill"
                />
                <Button
                  variant="success"
                  className="rounded-end-pill px-4"
                  style={{ fontSize: '1.5rem' }}
                  onClick={handleAdd}
                >
                  ➕ Add
                </Button>
              </InputGroup>

              {/* Todo List */}
              <ListGroup variant="flush">
                {todos.map(todo => (
                  <ListGroup.Item
                    key={todo.id}
                    className={`d-flex justify-content-between align-items-center px-4 py-4 rounded mb-3 shadow-sm ${
                      todo.completed ? 'bg-success-subtle' : 'bg-light'
                    }`}
                    style={{ fontSize: '1.25rem' }}
                  >
                    {editId === todo.id ? (
                      <InputGroup>
                        <Form.Control
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          style={{ fontSize: '1.25rem', height: '3rem' }}
                        />
                        <Button
                          variant="outline-success"
                          onClick={() => {
                            dispatch(updateTodo({ id: todo.id, newText: editText }));
                            setEditId(null);
                            setEditText('');
                          }}
                        >
                          ✅
                        </Button>
                        <Button
                          variant="outline-secondary"
                          onClick={() => setEditId(null)}
                        >
                          ❌
                        </Button>
                      </InputGroup>
                    ) : (
                      <>
                        <span
                          onClick={() => dispatch(toggleTodo(todo.id))}
                          className={`flex-grow-1 ${
                            todo.completed ? 'text-decoration-line-through text-muted' : ''
                          }`}
                          style={{ cursor: 'pointer' }}
                        >
                          {todo.text}
                        </span>
                        <div className="d-flex gap-2 ms-3">
                          <Button
                            variant="outline-warning"
                            size="sm"
                            onClick={() => {
                              setEditId(todo.id);
                              setEditText(todo.text);
                            }}
                          >
                            ✏️
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => dispatch(deleteTodo(todo.id))}
                          >
                            🗑️
                          </Button>
                        </div>
                      </>
                    )}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
